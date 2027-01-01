import fs from 'node:fs';
import path from 'node:path';

const owned=s=>typeof process.getuid!=='function'||s.uid===process.getuid();
export function privateFile(file,{createParent=false,createFile=false}={}){
  if(typeof file!=='string'||!path.isAbsolute(file)||file!==path.resolve(file))throw Error('UQA_PRIVATE_PATH');
  const parent=path.dirname(file);
  // Refuse symlinks, including dangling links, before creating anything.
  let p=parent;
  for(;;){
    let s;try{s=fs.lstatSync(p);}catch(e){if(e.code!=='ENOENT')throw e;}
    if(s&&(!s.isDirectory()||s.isSymbolicLink()))throw Error('UQA_PRIVATE_PATH');
    if(s&&fs.existsSync(path.join(p,'.git')))throw Error('UQA_PRIVATE_GIT');
    const next=path.dirname(p);if(next===p)break;p=next;
  }
  if(createParent)fs.mkdirSync(parent,{recursive:true,mode:0o700});
  const dir=fs.lstatSync(parent);
  if(!dir.isDirectory()||dir.isSymbolicLink()||!owned(dir)||(dir.mode&0o077)!==0)throw Error('UQA_PRIVATE_DIRECTORY');
  let s;try{s=fs.lstatSync(file);}catch(e){if(e.code!=='ENOENT')throw e;}
  if(!s&&createFile){
    const fd=fs.openSync(file,fs.constants.O_WRONLY|fs.constants.O_CREAT|fs.constants.O_EXCL|
      (fs.constants.O_NOFOLLOW||0),0o600);fs.closeSync(fd);s=fs.lstatSync(file);
  }
  if(s&&(!s.isFile()||s.isSymbolicLink()||s.nlink!==1||!owned(s)||(s.mode&0o077)!==0))
    throw Error('UQA_PRIVATE_FILE');
  return file;
}
export function readPrivateBytes(file,max=4096){
  privateFile(file);
  const fd=fs.openSync(file,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
  try{
    const before=fs.fstatSync(fd),named=fs.lstatSync(file);
    if(!before.isFile()||before.nlink!==1||!owned(before)||(before.mode&0o077)!==0||
      before.dev!==named.dev||before.ino!==named.ino||before.size>max)throw Error('UQA_PRIVATE_FILE');
    const bytes=fs.readFileSync(fd),after=fs.fstatSync(fd);
    if(bytes.length!==before.size||after.size!==before.size||after.mtimeMs!==before.mtimeMs||
      after.ctimeMs!==before.ctimeMs)throw Error('UQA_PRIVATE_FILE');
    return bytes;
  }finally{fs.closeSync(fd);}
}
export function writeNewPrivateFile(file,bytes){
  privateFile(file,{createParent:true});
  const fd=fs.openSync(file,fs.constants.O_WRONLY|fs.constants.O_CREAT|fs.constants.O_EXCL|
    (fs.constants.O_NOFOLLOW||0),0o600);
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
}
