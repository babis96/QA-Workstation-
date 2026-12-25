import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const modulePath=require.resolve('../lib/qbe-store.cjs');
const {openStore}=require(modulePath);
const config={target:'http://127.0.0.1:8080'};
const child=(db,scope,op)=>new Promise((resolve,reject)=>{
 const code="const {openStore}=require(process.argv[1]);const s=openStore(process.argv[2]);try{const c=JSON.parse(process.argv[3]);console.log(JSON.stringify(process.argv[4]==='cancel'?s.cancelRecurring(c):s.claimRecurring(c,JSON.parse(process.argv[5]))))}finally{s.close()}";
 const p=spawn(process.execPath,['-e',code,modulePath,db,JSON.stringify(scope),op,JSON.stringify(config)]);
 let out='',err='';p.stdout.on('data',d=>out+=d);p.stderr.on('data',d=>err+=d);p.on('error',reject);p.on('close',c=>{if(c!==0)return reject(Error(err));try{resolve(JSON.parse(out))}catch(e){reject(e)}});
});
test('ECJA-T121 durable cancellation and concurrent claim exclusion',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ecja121-')),db=path.join(dir,'store.sqlite');
 let s=openStore(db);
 try{
 const c={tenantId:'a',orderId:'cancel',runId:'r'};
 assert.equal(s.createRecurring(c,config,0),true);
 assert.equal(s.cancelRecurring({...c,tenantId:'b'}),false);
 assert.equal(s.cancelRecurring(c),true);
 s.close();s=openStore(db);
 assert.equal(s.recurringState(c),'cancelled');
 assert.equal(s.claimRecurring(c,config),false);
 assert.equal(s.suspendRecurring(c),false);
 assert.equal(s.dueRecurring('a').length,0);
 for(let i=0;i<8;i++){
 const scope={...c,orderId:'race-'+i};
 assert.equal(s.createRecurring(scope,config,0),true);
 const [cancelled,claimed]=await Promise.all([child(db,scope,'cancel'),child(db,scope,'claim')]);
 assert.notEqual(cancelled,claimed);
 assert.equal(s.recurringState(scope),cancelled?'cancelled':'fixture-active');
 assert.equal(s.claimRecurring(scope,config),false);
 }
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true})}
});
