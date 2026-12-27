const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
const {contract}=require('../lib/qbe-product-contract.cjs');
test('lead and offer drafts survive reopen without cross-tenant access',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-offer-'));
 const file=path.join(dir,'store.sqlite');let s=openStore(file);
 const scope={tenantId:'tenant',orderId:'order',runId:'run'},other={...scope,tenantId:'other'};
 const input={language:'it',origin:'inbound',requestId:'fixture',scope:contract.limits};
 try{
 assert.equal(s.createLead(scope,'lead'),true);
 assert.equal(s.advanceLead(scope,'lead','reviewed').state,'reviewed');
 assert.equal(s.saveOfferDraft(scope,input),true);
 assert.equal(s.saveOfferDraft(scope,input),false);
 assert.throws(()=>s.saveOfferDraft(scope,{...input,language:'el'}));
 s.close();s=openStore(file);
 assert.equal(s.advanceLead(scope,'lead','drafted').state,'drafted');
 assert.throws(()=>s.advanceLead(other,'lead','drafted'));
 assert.equal(s.getOfferDraft(other,'fixture'),null);
 const draft=s.getOfferDraft(scope,'fixture');
 assert.ok(draft.body.includes('72'));assert.equal(draft.paymentAllowed,false);
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
