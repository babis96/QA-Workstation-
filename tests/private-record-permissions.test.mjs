import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {readPrivateBytes,readProtectedPrivateBytes,writePrivateBytes} from '../lib/private-record-store.mjs';

function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-record-permissions-'));
 t.after(()=>{fs.chmodSync(root,0o700);fs.rmSync(root,{recursive:true,force:true});});
 const file=path.join(root,'record.json');
 fs.writeFileSync(file,'original',{mode:0o600});
 return {root,file};
}

test('private records reject public file and directory permissions',t=>{
 const {root,file}=fixture(t);
 assert.equal(readProtectedPrivateBytes(file,100).toString(),'original');
 fs.chmodSync(file,0o644);
 assert.throws(()=>readProtectedPrivateBytes(file,100),/PRIVATE_RECORD_INVALID/);
 fs.chmodSync(file,0o600);fs.chmodSync(root,0o755);
 assert.throws(()=>readProtectedPrivateBytes(file,100),/PRIVATE_RECORD_INVALID/);
 assert.throws(()=>writePrivateBytes(path.join(root,'new.json'),Buffer.from('x'),100),/PRIVATE_RECORD_INVALID/);
 assert.equal(fs.existsSync(path.join(root,'new.json')),false);
});

test('private records reject hard links and oversized data',t=>{
 const {root,file}=fixture(t);
 fs.linkSync(file,path.join(root,'alias'));
 assert.throws(()=>readProtectedPrivateBytes(file,100),/PRIVATE_RECORD_INVALID/);
 fs.unlinkSync(path.join(root,'alias'));
 assert.throws(()=>readPrivateBytes(file,2),/PRIVATE_RECORD_INVALID/);
 assert.throws(()=>readPrivateBytes(file,-1),/PRIVATE_RECORD_INVALID/);
});

test('private record changed while reading is rejected',t=>{
 const {file}=fixture(t);
 const original=fs.readSync;
 let changed=false;
 fs.readSync=(...args)=>{
  const result=original(...args);
  if(!changed){changed=true;fs.writeFileSync(file,'modified',{mode:0o600});}
  return result;
 };
 try{
  assert.throws(()=>readPrivateBytes(file,100),/PRIVATE_RECORD_CHANGED/);
  assert.equal(changed,true);
 }finally{fs.readSync=original;}
});

test('bounded reader accepts public templates without admitting them as protected records',t=>{
 const {root,file}=fixture(t);
 fs.chmodSync(file,0o644);fs.chmodSync(root,0o755);
 assert.equal(readPrivateBytes(file,100).toString(),'original');
 assert.throws(()=>readProtectedPrivateBytes(file,100),/PRIVATE_RECORD_INVALID/);
});
