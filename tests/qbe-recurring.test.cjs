const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
const {retentionDecision}=require('../lib/qbe-recurring.cjs');
test('recurring claims persist and fail closed',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-recurring-'));
 const file=path.join(dir,'store.sqlite'),a=openStore(file),b=openStore(file);
 const c={tenantId:'fixture',orderId:'order',runId:'first'},config={urls:['/cart']};
 try{
 assert.equal(a.createRecurring(c,config,Date.now()-1000),true);
 assert.equal(b.claimRecurring(c,{urls:['/other']}),false);
 assert.equal(b.claimRecurring({...c,tenantId:'other'},config),false);
 a.setExecutionStop(true);assert.equal(b.claimRecurring(c,config),false);a.setExecutionStop(false);
 assert.equal(a.claimRecurring(c,config),true);
 assert.equal(b.claimRecurring({...c,runId:'second'},config),false);
 const d={...c,orderId:'second'};
 a.createRecurring(d,config,Date.now()-1000);a.suspendRecurring(d);
 assert.equal(b.claimRecurring(d,config),false);
 const future={...c,orderId:'future'};
 a.createRecurring(future,config,Date.now()+86400000);
 assert.equal(b.claimRecurring(future,config),false);
 }finally{a.close();b.close();fs.rmSync(dir,{recursive:true,force:true});}
});
test('retention respects legal hold and exact expiry',()=>{
 const now=86400000*10;
 assert.equal(retentionDecision({createdAt:0,now,days:10}).deleteEligible,true);
 assert.equal(retentionDecision({createdAt:0,now,days:10,legalHold:true}).deleteEligible,false);
 assert.equal(retentionDecision({createdAt:1,now,days:10}).deleteEligible,false);
});
