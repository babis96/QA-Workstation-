const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
const {runReservedClient}=require('../lib/client-scheduler.cjs');
test('persistent global stop blocks scheduler before execution',async()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-stop-'));
 const file=path.join(dir,'store.sqlite');let s=openStore(file);
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 let calls=0;
 const run=token=>runReservedClient({store:s,scope,token,request:{requests:1,bytes:1,costCents:0,freeVerified:true},limits:{requests:2,bytes:2,active:1},execute:async()=>++calls});
 try{
 s.setExecutionStop(true);s.close();s=openStore(file);
 assert.equal(s.isExecutionStopped(),true);
 assert.equal((await run('first')).status,'BLOCKED');assert.equal(calls,0);
 s.setExecutionStop(false);
 assert.equal((await run('second')).status,'EXECUTED');assert.equal(calls,1);
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
