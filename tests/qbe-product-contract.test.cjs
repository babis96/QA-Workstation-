const test=require('node:test');
const assert=require('node:assert/strict');
const {contract,draftQuote,assertSaleAllowed}=require('../lib/qbe-product-contract.cjs');
const input={sku:'ECJA-099',version:1,scope:{...contract.limits}};
test('ECJA-099 maximum scope quote and deterministic replay',()=>{
 const a=draftQuote(input);
 assert.equal(a.priceCents,9900);
 assert.equal(a.deliveryTargetHours,72);
 assert.equal(a.saleEnabled,false);
 assert.equal(a.digest.length,64);
 assert.deepEqual(a,draftQuote({...input,scope:Object.fromEntries(Object.entries(input.scope).reverse())}));
 assert.notEqual(a.digest,draftQuote({...input,scope:{...input.scope,urls:29}}).digest);
});
test('unknown versions and invalid scope fail closed',()=>{
 for(const bad of [{...input,version:2},{...input,sku:'other'},...Object.keys(contract.limits).map(k=>({...input,scope:{...input.scope,[k]:contract.limits[k]+1}})),...[-1,1.5,'1',NaN].map(urls=>({...input,scope:{...input.scope,urls}})),{...input,scope:{...input.scope,domains:0}},{...input,scope:{...input.scope,extra:true}}]) assert.throws(()=>draftQuote(bad));
 assert.throws(assertSaleAllowed,/QBE_SALE_BLOCKED/);
});
