import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import windowsPrivate from './windows-private-path.cjs';

export const uuid=s=>typeof s==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(s);
const invalid=()=>{throw Error('PRIVATE_RECORD_INVALID');};
const owned=stat=>process.platform==='win32'||(typeof process.getuid==='function'&&stat.uid===process.getuid());
const privateMode=stat=>process.platform==='win32'||((stat.mode&0o077)===0&&owned(stat));
const same=(a,b)=>a.dev===b.dev&&a.ino===b.ino;
function directoryFor(file,protectedOnly=false){
 const target=privatePath.assertPrivatePath(file),dir=path.dirname(target),stat=fs.lstatSync(dir);
 if(!stat.isDirectory()||(protectedOnly&&!privateMode(stat))||fs.realpathSync(dir)!==dir)invalid();
 if(protectedOnly&&process.platform==='win32')windowsPrivate.assertWindowsPrivatePath(dir,'directory');
 return {target,dir,stat,protectedOnly};
}
function validFile(stat,limit,protectedOnly){
 return stat.isFile()&&!stat.isSymbolicLink()&&stat.nlink===1&&
  (!protectedOnly||privateMode(stat))&&stat.size<=limit;
}
function unchanged(a,b){
 return same(a,b)&&a.size===b.size&&a.mtimeMs===b.mtimeMs&&a.ctimeMs===b.ctimeMs;
}
function checkDirectory(previous){
 const current=directoryFor(previous.target,previous.protectedOnly);
 if(!same(previous.stat,current.stat))throw Error('PRIVATE_RECORD_CHANGED');
 return current;
}
function readBoundedBytes(file,limit,protectedOnly){
 if(!Number.isSafeInteger(limit)||limit<0)invalid();
 const parent=directoryFor(file,protectedOnly),target=parent.target,before=fs.lstatSync(target);
 if(!validFile(before,limit,protectedOnly))invalid();
 if(protectedOnly&&process.platform==='win32')windowsPrivate.assertWindowsPrivatePath(target,'file');
 const fd=fs.openSync(target,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
 try{
  const opened=fs.fstatSync(fd);
  if(!validFile(opened,limit,protectedOnly)||!unchanged(before,opened))throw Error('PRIVATE_RECORD_CHANGED');
  // Read at most the observed size plus one byte, even if the file grows.
  const buffer=Buffer.allocUnsafe(opened.size+1);
  let length=0;
  while(length<buffer.length){
   const count=fs.readSync(fd,buffer,length,buffer.length-length,null);
   if(!count)break;
   length+=count;
  }
  const after=fs.fstatSync(fd),named=fs.lstatSync(target);
  checkDirectory(parent);
  if(protectedOnly&&process.platform==='win32')windowsPrivate.assertWindowsPrivatePath(target,'file');
  if(length!==opened.size||!validFile(after,limit,protectedOnly)||!validFile(named,limit,protectedOnly)||
   !unchanged(opened,after)||!unchanged(after,named))throw Error('PRIVATE_RECORD_CHANGED');
  return buffer.subarray(0,length);
 }finally{fs.closeSync(fd);}
}
// Some existing callers read public templates through the bounded reader.
export function readPrivateBytes(file,limit){return readBoundedBytes(file,limit,false);}
export function readProtectedPrivateBytes(file,limit){return readBoundedBytes(file,limit,true);}
export function readPrivateJson(file,limit){
 try{return JSON.parse(readProtectedPrivateBytes(file,limit).toString('utf8'));}
 catch(error){if(error.code==='ENOENT')throw error;throw Error('PRIVATE_RECORD_INVALID');}
}
export function writePrivateBytes(file,bytes,limit){
 if(!Number.isSafeInteger(limit)||limit<0||!Buffer.isBuffer(bytes)||bytes.length>limit)invalid();
 const parent=directoryFor(file,true),target=parent.target;
 const temp=privatePath.assertPrivatePath(path.join(parent.dir,'.private-'+randomUUID()+'.tmp'));
 let created=false;
 try{
  const fd=fs.openSync(temp,'wx',0o600);created=true;
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  checkDirectory(parent);
  // An exclusive link makes admission atomic even with concurrent writers.
  try{fs.linkSync(temp,target);}catch(error){
   if(error.code==='EEXIST')throw Error('PRIVATE_RECORD_EXISTS');
   throw error;
  }
  checkDirectory(parent);
  if(process.platform==='win32')windowsPrivate.assertWindowsPrivatePath(target,'file');
  else{
   const fdDir=fs.openSync(parent.dir,fs.constants.O_RDONLY|fs.constants.O_DIRECTORY|(fs.constants.O_NOFOLLOW||0));
   try{
    if(!same(parent.stat,fs.fstatSync(fdDir)))throw Error('PRIVATE_RECORD_CHANGED');
    fs.fsyncSync(fdDir);
   }finally{fs.closeSync(fdDir);}
  }
 }finally{if(created)fs.rmSync(temp,{force:true});}
}
export function writePrivateJson(file,value,limit=2000000){
 writePrivateBytes(file,Buffer.from(JSON.stringify(value)),limit);
}
