const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
const {runReservedClient}=require('../lib/client-scheduler.cjs');
test('scheduler denies paid work, holds capacity during execution and releases on failure',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qbe-scheduler-'));const store=openStore(path.join(dir,'db'));
 const scope={tenantId:'a',orderId:'b',runId:'c'},request={requests:1,bytes:1,costCents:0,freeVerified:true},limits={requests:3,bytes:3,active:1};
 let calls=0;const args={store,scope,request,limits,token:'one',execute:async()=>++calls};
 try{
 a.equal((await runReservedClient({...args,request:{...request,costCents:1}})).status,'BLOCKED');
 a.equal(calls,0);
 await a.rejects(runReservedClient({...args,execute:async()=>{a.equal((await runReservedClient({...args,token:'two'})).status,'BLOCKED');throw Error('fixture_failure')}}),/fixture_failure/);
 a.equal((await runReservedClient({...args,token:'three'})).status,'EXECUTED');
 a.equal(calls,1);
 a.equal((await runReservedClient({...args,token:'three'})).status,'BLOCKED');
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true})}
});
