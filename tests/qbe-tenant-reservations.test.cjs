'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {openStore}=require('../lib/qbe-store.cjs');
const a={tenantId:'tenant_a',orderId:'order',runId:'run'};
const b={...a,tenantId:'tenant_b'};
const request={requests:1,bytes:10,costCents:0,freeVerified:true};
const limits={requests:20,bytes:200,active:3,tenantActive:1};
function fixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-tenant-slots-'));
 const file=path.join(dir,'store.sqlite');
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 return file;
}
test('tenant concurrency limits coexist with global capacity and scoped release',t=>{
 const file=fixture(t),store=openStore(file);
 try{
  assert.equal(store.reserve(a,'first',request,limits),true);
  assert.equal(store.reserve({...a,runId:'other'},'second',request,limits),false);
  assert.equal(store.reserve(b,'first',request,limits),true);
  assert.equal(store.release(b,'second'),false);
  assert.equal(store.release({...a,runId:'other'},'first'),false);
  assert.equal(store.release(a,'first'),true);
  assert.equal(store.reserve(a,'second',request,limits),true);
  assert.equal(store.reserve(a,'third',request,{...limits,tenantActive:0}),false);
  assert.equal(store.reserve(a,'third',request,{...limits,tenantActive:null}),false);
  assert.equal(store.reserve(a,'third',request,{...limits,tenantActive:4}),false);
 }finally{store.close();}
});
test('stopped and abandoned reservations remain blocked after reopening',t=>{
 const file=fixture(t);
 const code=`const {openStore}=require('./lib/qbe-store.cjs');
 const s=openStore(process.argv[1]);
 if(!s.reserve({tenantId:'tenant_a',orderId:'order',runId:'run'},'crashed',
 {requests:1,bytes:10,costCents:0,freeVerified:true},{requests:20,bytes:200,active:3,tenantActive:1}))process.exit(2);
 process.exit(0);`;
 const child=spawnSync(process.execPath,['-e',code,file],{cwd:process.cwd(),encoding:'utf8'});
 assert.equal(child.status,0,child.stderr);
 const store=openStore(file);
 try{
  assert.equal(store.reserve(a,'another',request,limits),false);
  assert.equal(store.reserve(b,'other',request,limits),true);
  store.setExecutionStop(true);
  assert.equal(store.reserve({...b,tenantId:'tenant_c'},'stopped',request,limits),false);
  assert.equal(store.release(a,'crashed'),true);
  assert.equal(store.reserve(a,'after_stop',request,limits),false);
 }finally{store.close();}
});
test('parallel processes admit only one active reservation per tenant',async t=>{
 const file=fixture(t),initial=openStore(file);initial.close();
 const {spawn}=require('node:child_process');
 const code=`const {openStore}=require('./lib/qbe-store.cjs');
 const s=openStore(process.argv[1]);
 try{console.log(Number(s.reserve({tenantId:'tenant_a',orderId:'order',runId:'run'},
 process.argv[2],{requests:1,bytes:10,costCents:0,freeVerified:true},
 {requests:20,bytes:200,active:3,tenantActive:1})));}finally{s.close();}`;
 const run=id=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,['-e',code,file,id]);let out='',err='';
  child.stdout.on('data',v=>out+=v);child.stderr.on('data',v=>err+=v);
  child.once('error',reject);child.once('close',status=>status===0?resolve(Number(out.trim())):reject(Error(err)));
 });
 const result=await Promise.all(Array.from({length:6},(_,i)=>run('worker_'+i)));
 assert.equal(result.reduce((a,b)=>a+b,0),1);
});
