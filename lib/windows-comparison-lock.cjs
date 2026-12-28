'use strict';
// SQLite's OS locks release on process termination, including forced termination.
const fs=require('node:fs');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const privatePath=require('./qbe-private-path.cjs');
const windowsPrivate=require('./windows-private-path.cjs');
function acquireWindowsComparisonLock(file){
 if(process.platform!=='win32')throw Error('PRIVATE_LOCK_UNAVAILABLE');
 file=privatePath.assertPrivatePath(file);
 windowsPrivate.assertWindowsPrivatePath(path.dirname(file),'directory');
 let fd,db;
 try{
  try{fd=fs.openSync(file,'wx',0o600);fs.closeSync(fd);fd=undefined;}
  catch(error){if(error.code!=='EEXIST')throw error;}
  const before=fs.lstatSync(file);
  if(!before.isFile()||before.nlink!==1)throw Error('PRIVATE_ARTIFACT_INVALID');
  windowsPrivate.assertWindowsPrivatePath(file,'file');
  db=new DatabaseSync(file);
  db.exec('PRAGMA busy_timeout=0; BEGIN IMMEDIATE;');
  const after=fs.lstatSync(file);
  if(after.dev!==before.dev||after.ino!==before.ino||after.nlink!==1)
   throw Error('PRIVATE_ARTIFACT_INVALID');
  windowsPrivate.assertWindowsPrivatePath(file,'file');
  let closed=false;
  return {release(){if(closed)return;closed=true;try{db.exec('ROLLBACK;');}finally{db.close();}}};
 }catch(error){
  if(fd!==undefined)fs.closeSync(fd);
  if(db)db.close();
  if(error.errcode===5||error.errcode===6)throw Error('PRIVATE_ARTIFACT_BUSY');
  throw error;
 }
}
module.exports={acquireWindowsComparisonLock};
