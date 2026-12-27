const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {openStore}=require('../lib/qbe-store.cjs');
test('publication intent survives reopen and delayed recovery cannot extend retest',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-intent-'));
 const file=path.join(dir,'store.sqlite'),c={tenantId:'fixture',orderId:'order',runId:'run'},digest='a'.repeat(64),scope='b'.repeat(64);
 let store=openStore(file);
 try{
 store.approveDelivery(c,digest,'operator');
 assert.throws(()=>store.recordDelivery(c,digest,scope,{requireIntent:true}),/publication_intent_required/);
 const started=store.beginPublication(c,digest,scope);
 assert.equal(store.beginPublication(c,digest,scope),started);
 assert.throws(()=>store.beginPublication(c,digest,'c'.repeat(64)),/publication_collision/);
 store.close();store=null;
 const raw=new DatabaseSync(file);
 const old=new Date(Date.now()-31*86400000).toISOString();
 raw.prepare('UPDATE publication_intents SET started_at=?').run(old);raw.close();
 store=openStore(file);
 assert.equal(store.beginPublication(c,digest,scope),old);
 assert.equal(store.recordDelivery(c,digest,scope,{requireIntent:true}),true);
 assert.equal(store.recordDelivery(c,digest,scope,{requireIntent:true}),false);
 assert.throws(()=>store.claimRetest(c,digest,'retry',scope),/retest_not_eligible/);
 const legacy={...c,orderId:'legacy'};
 store.approveDelivery(legacy,digest,'operator');
 assert.equal(store.recordDelivery(legacy,digest,scope),true);
 assert.equal(store.recordDelivery(legacy,digest,scope,{requireIntent:true}),false);
 assert.equal(store.claimRetest(legacy,digest,'retry',scope),true);
 }finally{store?.close();fs.rmSync(dir,{recursive:true,force:true});}
});
