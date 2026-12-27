import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';

export const uuid=s=>typeof s==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(s);
export function readPrivateBytes(file,limit){
 privatePath.assertPrivatePath(file);
 const before=fs.lstatSync(file);
 if(!before.isFile()||before.isSymbolicLink()||before.nlink!==1||before.size>limit)throw Error('PRIVATE_RECORD_INVALID');
 const fd=fs.openSync(file,fs.constants.O_RDONLY|(fs.constants.O_NOFOLLOW||0));
 try{
  const after=fs.fstatSync(fd);
  if(!after.isFile()||after.nlink!==1||after.dev!==before.dev||after.ino!==before.ino||after.size>limit)
   throw Error('PRIVATE_RECORD_INVALID');
  const bytes=fs.readFileSync(fd);
  if(bytes.length>limit)throw Error('PRIVATE_RECORD_INVALID');
  return bytes;
 }finally{fs.closeSync(fd);}
}
export function readPrivateJson(file,limit){
 try{return JSON.parse(readPrivateBytes(file,limit).toString('utf8'));}
 catch(error){if(error.code==='ENOENT')throw error;throw Error('PRIVATE_RECORD_INVALID');}
}
export function writePrivateBytes(file,bytes,limit){
 if(!Buffer.isBuffer(bytes)||bytes.length>limit)throw Error('PRIVATE_RECORD_INVALID');
 privatePath.assertPrivatePath(file);
 const temp=privatePath.assertPrivatePath(path.join(path.dirname(file),'.private-'+randomUUID()+'.tmp'));
 let created=false;
 try{
  const fd=fs.openSync(temp,'wx',0o600);created=true;
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  // An exclusive link makes admission atomic even with concurrent writers.
  try{fs.linkSync(temp,file);}catch(error){
   if(error.code==='EEXIST')throw Error('PRIVATE_RECORD_EXISTS');
   throw error;
  }
  const parent=fs.openSync(path.dirname(file),fs.constants.O_RDONLY);
  try{fs.fsyncSync(parent);}finally{fs.closeSync(parent);}
 }finally{if(created)fs.rmSync(temp,{force:true});}
}
export function writePrivateJson(file,value,limit=2000000){
 writePrivateBytes(file,Buffer.from(JSON.stringify(value)),limit);
}
