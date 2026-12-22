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
