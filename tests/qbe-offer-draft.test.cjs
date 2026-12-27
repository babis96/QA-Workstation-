const test=require('node:test');
const assert=require('node:assert/strict');
const {prepareOffer}=require('../lib/qbe-offer-draft.cjs');
const {contract}=require('../lib/qbe-product-contract.cjs');
test('localized offers reuse immutable quote contract and cannot send or charge',()=>{
 const input={language:'el',origin:'inbound',requestId:'fixture',scope:contract.limits};
 const offers=['el','en','it'].map(language=>prepareOffer({...input,language}));
 assert.equal(new Set(offers.map(o=>o.title)).size,3);
 assert.equal(new Set(offers.map(o=>o.quote.digest)).size,1);
 assert.ok(offers.every(o=>!o.sendAllowed&&!o.paymentAllowed&&!o.quote.saleEnabled));
 assert.equal(prepareOffer({...input,origin:'referral'}).state,'draft');
 assert.throws(()=>prepareOffer({...input,language:'__proto__'}));
 assert.throws(()=>prepareOffer({...input,origin:'bulk'}));
 assert.throws(()=>prepareOffer({...input,scope:{...contract.limits,urls:31}}));
});
