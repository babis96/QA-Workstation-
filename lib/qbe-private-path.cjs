'use strict';
const fs=require('node:fs');
const path=require('node:path');
function assertPrivatePath(value){
 if(typeof value!=='string'||!path.isAbsolute(value)) throw Error('QBE_PRIVATE_ABSOLUTE_PATH_REQUIRED');
 const target=path.resolve(value);
 let cursor=target;
 while(true){
  let stat;
  try{stat=fs.lstatSync(cursor)}catch(e){if(e.code!=='ENOENT')throw e;}
  if(stat?.isSymbolicLink())throw Error('QBE_PRIVATE_SYMLINK_BLOCKED');
  if(stat?.isDirectory()&&fs.existsSync(path.join(cursor,'.git')))throw Error('QBE_PRIVATE_GIT_WORKTREE_BLOCKED');
  const parent=path.dirname(cursor);
  if(parent===cursor)break;
  cursor=parent;
 }
 return target;
}
// Trust registries must be owned and protected independently of the signed input.
function readPrivateTrustJson(file){
 let fd;
 try{
  const target=assertPrivatePath(file),parent=fs.lstatSync(path.dirname(target));
  const owned=st=>typeof process.getuid!=='function'||st.uid===process.getuid();
  if(!parent.isDirectory()||(parent.mode&0o077)!==0||!owned(parent))throw Error();
  const before=fs.lstatSync(target);
  if(!before.isFile()||before.nlink!==1||(before.mode&0o077)!==0||!owned(before)||before.size>65536)throw Error();
  fd=fs.openSync(target,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
  const opened=fs.fstatSync(fd);
  if(!opened.isFile()||opened.dev!==before.dev||opened.ino!==before.ino||opened.nlink!==1||
   (opened.mode&0o077)!==0||!owned(opened)||opened.size>65536)throw Error();
  const bytes=Buffer.alloc(65537);let offset=0;
  while(offset<bytes.length){const count=fs.readSync(fd,bytes,offset,bytes.length-offset,null);if(!count)break;offset+=count;}
  const after=fs.fstatSync(fd),named=fs.lstatSync(target);
  if(offset>65536||offset!==opened.size||after.size!==opened.size||after.mtimeMs!==opened.mtimeMs||
   after.ctimeMs!==opened.ctimeMs||named.dev!==opened.dev||named.ino!==opened.ino||named.nlink!==1)throw Error();
  const parsed=JSON.parse(bytes.subarray(0,offset).toString('utf8'));
  if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error();
  return parsed;
 }catch{throw Error('PRIVATE_TRUST_INVALID');}
 finally{if(fd!==undefined)fs.closeSync(fd);}
}
module.exports={assertPrivatePath,readPrivateTrustJson};
