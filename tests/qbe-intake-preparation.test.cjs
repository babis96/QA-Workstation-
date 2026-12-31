'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {prepareIntake}=require('../lib/qbe-intake-preparation.cjs');
const base=()=>({domain:'https://shop.example/',urls:['/product','https://shop.example/cart'],
 skus:['A-1'],journeys:['checkout'],language:'el',currency:'EUR',environment:'staging',retests:1});
test('preparation normalizes scoped paths and creates an unapproved versioned quote',()=>{
 const r=prepareIntake(base(),3);
 assert.equal(r.ready,true);assert.equal(r.draft.revision,3);
 assert.deepEqual(r.details.urls,['https://shop.example/product','https://shop.example/cart']);
 assert.equal(r.draft.quote.priceCents,9900);assert.equal(r.executionAuthorized,false);
 assert.equal(r.draft.saleEnabled,false);
});
test('preparation collects missing fields without inventing scope',()=>{
 const r=prepareIntake({domain:'https://shop.example/'});
 assert.equal(r.ready,false);assert.equal(r.draft,undefined);
 assert.ok(r.issues.some(x=>x.field==='skus'&&x.code==='REQUIRED'));
 assert.ok(r.issues.some(x=>x.field==='journeys'&&x.code==='REQUIRED'));
});
test('preparation rejects cross-origin, credential, query, duplicate and excessive scope',()=>{
 for(const urls of [['//evil.example/'],['https://evil.example/'],['https://a:b@shop.example/'],
  ['/p?token=x'],['/p','https://shop.example/p'],Array.from({length:31},(_,i)=>'/p'+i)]){
  const r=prepareIntake({...base(),urls});assert.equal(r.ready,false);assert.ok(r.issues.some(x=>x.field==='urls'));
 }
 assert.throws(()=>prepareIntake({...base(),approved:true}));
 assert.throws(()=>prepareIntake(base(),0));
});
