const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {createHash}=require('node:crypto');
const {openStore}=require('../lib/qbe-store.cjs');
const {inspectPackage,requireApproval}=require('../lib/qbe-delivery.cjs');
test('private delivery requires persistent scoped approval and intact files',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-delivery-'));
 const file=path.join(dir,'store.sqlite');
 const pkg=path.join(dir,'package');fs.mkdirSync(pkg);
 const files={};for(const name of ['index.html','report.pdf']){fs.writeFileSync(path.join(pkg,name),name);files[name]=createHash('sha256').update(name).digest('hex');}
 fs.writeFileSync(path.join(pkg,'receipt.json'),JSON.stringify({version:1,files}));
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 let store=openStore(file);
 try{
 const digest=inspectPackage(pkg);
 assert.throws(()=>requireApproval(store,scope,pkg),/approval_required/);
 assert.equal(store.approveDelivery(scope,digest,'operator'),true);
 assert.equal(store.approveDelivery(scope,digest,'operator'),false);
 store.close();store=openStore(file);
 assert.equal(requireApproval(store,scope,pkg),digest);
 assert.throws(()=>requireApproval(store,{...scope,tenantId:'other'},pkg),/approval_required/);
 fs.writeFileSync(path.join(pkg,'report.pdf'),'tampered');
 assert.throws(()=>requireApproval(store,scope,pkg),/checksum_mismatch/);
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});

test('delivery receipt gates a single scope-bound retest across reopen',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-retest-'));
 let store=openStore(path.join(dir,'store.sqlite'));
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 const digest='a'.repeat(64);
 const {canonicalScopeDigest}=require('../lib/qbe-delivery.cjs');
 const original=canonicalScopeDigest({urls:['/cart'],currency:'EUR'});
 assert.equal(original,canonicalScopeDigest({currency:'EUR',urls:['/cart']}));
 try{
 assert.throws(()=>store.recordDelivery(scope,digest,original),/approval_required/);
 store.approveDelivery(scope,digest,'operator');
 assert.throws(()=>store.claimRetest(scope,digest,'retry',original),/retest_not_eligible/);
 assert.equal(store.recordDelivery(scope,digest,original),true);
 assert.equal(store.recordDelivery(scope,digest,original),false);
 assert.throws(()=>store.claimRetest(scope,digest,'retry','b'.repeat(64)),/retest_not_eligible/);
 assert.equal(store.claimRetest(scope,digest,'retry',original),true);
 store.close();store=openStore(path.join(dir,'store.sqlite'));
 assert.equal(store.claimRetest(scope,digest,'retry2',original),false);
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
