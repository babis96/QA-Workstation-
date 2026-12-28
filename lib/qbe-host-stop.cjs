'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const {openStore}=require('./qbe-store.cjs');
const owned=st=>typeof process.getuid!=='function'||st.uid===process.getuid();
function openHostStopStore(file,{initialize=false}={}){
 const target=assertPrivatePath(file),parent=fs.lstatSync(path.dirname(target));
 if(!parent.isDirectory()||(parent.mode&0o077)!==0||!owned(parent))throw Error('HOST_STOP_DIRECTORY_INVALID');
 let exists=true,st;
 try{st=fs.lstatSync(target);}catch(error){if(error.code!=='ENOENT')throw error;exists=false;}
 if(initialize?exists:!exists)throw Error(initialize?'HOST_STOP_ALREADY_INITIALIZED':'HOST_STOP_NOT_INITIALIZED');
 if(exists&&(!st.isFile()||st.nlink!==1||(st.mode&0o077)!==0||!owned(st)))throw Error('HOST_STOP_STORE_INVALID');
 // Initialization reserves the path exclusively before SQLite opens it.
 if(initialize){const fd=fs.openSync(target,fs.constants.O_CREAT|fs.constants.O_EXCL|fs.constants.O_WRONLY|(fs.constants.O_NOFOLLOW||0),0o600);fs.closeSync(fd);}
 let store;
 try{
  const initial=fs.lstatSync(target);
  store=openStore(target);
  function checkIdentity(){
   let current,dir;
   try{assertPrivatePath(target);current=fs.lstatSync(target);dir=fs.lstatSync(path.dirname(target));}catch{throw Error('HOST_STOP_STORE_CHANGED');}
   if(!dir.isDirectory()||(dir.mode&0o077)!==0||!owned(dir)||!current.isFile()||current.nlink!==1||
    (current.mode&0o077)!==0||!owned(current)||current.dev!==initial.dev||current.ino!==initial.ino)
    throw Error('HOST_STOP_STORE_CHANGED');
  }
  checkIdentity();
  return Object.freeze({getExecutionStopState(){checkIdentity();return store.getExecutionStopState();},
   setExecutionStop(stopped){checkIdentity();return store.setExecutionStop(stopped);},close(){store.close();}});
 }catch(error){store?.close();if(initialize)try{fs.unlinkSync(target);}catch{}throw error;}
}
module.exports={openHostStopStore};
