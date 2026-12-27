import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import privatePath from './qbe-private-path.cjs';
import {readPrivateBytes} from './private-record-store.mjs';
import {requirePrivateOutputDirectory} from './legacy-private-output.mjs';

const active=new Set();
export function privateArtifactDirectory(dir,{create=false}={}){
 dir=privatePath.assertPrivatePath(path.resolve(dir));
 if(create)try{fs.mkdirSync(dir,{mode:0o700});}catch(error){if(error.code!=='EEXIST')throw error;}
 return requirePrivateOutputDirectory(dir,{root:dir});
}
function regular(file){
 privatePath.assertPrivatePath(file);
 let stat;
 try{stat=fs.lstatSync(file);}catch(error){if(error.code==='ENOENT')return null;throw error;}
 if(!stat.isFile()||stat.nlink!==1||(stat.mode&0o077)!==0||
  (typeof process.getuid==='function'&&stat.uid!==process.getuid()))throw Error('PRIVATE_ARTIFACT_INVALID');
 return stat;
}
export function readPrivateArtifact(file,limit){
 privateArtifactDirectory(path.dirname(file));
 return regular(file)?readPrivateBytes(file,limit):null;
}
export function writePrivateArtifact(file,bytes){
 const dir=privateArtifactDirectory(path.dirname(file));
 if(!Buffer.isBuffer(bytes)||bytes.length>16000000)throw Error('PRIVATE_ARTIFACT_INVALID');
 regular(file);
 const temp=path.join(dir,'.artifact-'+randomUUID()+'.tmp'),fd=fs.openSync(temp,'wx',0o600);
 try{
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  regular(file);fs.renameSync(temp,file);
  const parent=fs.openSync(dir,fs.constants.O_RDONLY);
  try{fs.fsyncSync(parent);}finally{fs.closeSync(parent);}
 }finally{fs.rmSync(temp,{force:true});}
}
// Linux flock locks the open file description. The parent keeps the
// descriptor open after the short-lived flock process exits. The kernel
// releases it on process termination, including SIGKILL.
export function acquirePrivateArtifactLock(file){
 privateArtifactDirectory(path.dirname(file));
 file=privatePath.assertPrivatePath(file);
 if(process.platform!=='linux')throw Error('PRIVATE_LOCK_UNAVAILABLE');
 if(active.has(file))throw Error('PRIVATE_ARTIFACT_BUSY');
 active.add(file);
 let fd,closed=false;
 function release(){
  if(closed)return;
  closed=true;
  try{if(fd!==undefined)fs.closeSync(fd);}finally{active.delete(file);}
 }
 try{
  regular(file);
  fd=fs.openSync(file,fs.constants.O_RDWR|fs.constants.O_CREAT|(fs.constants.O_NOFOLLOW||0),0o600);
  const actual=fs.fstatSync(fd),named=regular(file);
  if(!named||!actual.isFile()||actual.nlink!==1||actual.dev!==named.dev||actual.ino!==named.ino||
   (actual.mode&0o077)!==0||(typeof process.getuid==='function'&&actual.uid!==process.getuid()))
   throw Error('PRIVATE_ARTIFACT_INVALID');
  const result=spawnSync('flock',['--exclusive','--nonblock','3'],{stdio:['ignore','pipe','pipe',fd],timeout:5000});
  if(result.error||result.signal||result.status===null)throw Error('PRIVATE_LOCK_UNAVAILABLE');
  if(result.status===1)throw Error('PRIVATE_ARTIFACT_BUSY');
  if(result.status!==0)throw Error('PRIVATE_LOCK_UNAVAILABLE');
  return {release};
 }catch(error){release();throw error;}
}
