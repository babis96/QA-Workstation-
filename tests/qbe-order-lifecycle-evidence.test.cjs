'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {createHmac,randomBytes}=require('node:crypto');
const {advanceOrder,fixturePayment,verifyFixtureEvent}=require('../lib/qbe-order-fixture.cjs');
const {openStore}=require('../lib/qbe-store.cjs');

test('QBE-036 fixture order transitions reject skipped and terminal states',()=>{
 assert.equal(advanceOrder('draft','reviewed').state,'reviewed');
 assert.equal(advanceOrder('reviewed','fixture-paid').realPayment,false);
 assert.equal(advanceOrder('fixture-paid','fixture-completed').state,'fixture-completed');
 assert.equal(advanceOrder('reviewed','cancelled').state,'cancelled');
 for(const [from,to] of [['draft','fixture-completed'],['cancelled','fixture-paid'],
  ['fixture-completed','cancelled'],['unknown','reviewed']])
  assert.throws(()=>advanceOrder(from,to),/QBE_ORDER_TRANSITION/);
});
test('QBE-037 fixture payment cannot issue a real hosted link',()=>{
 const payment=fixturePayment('order');
 assert.equal(payment.orderId,'order');assert.equal(payment.mode,'fixture');
 assert.equal(payment.paymentUrl,null);assert.equal(payment.realPayment,false);
 assert.throws(()=>fixturePayment('../other'),/QBE_INVALID_ORDER/);
});
test('QBE-038 signed payment events reject tampering and replay after reopening',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-order-evidence-'));
 const file=path.join(dir,'store.sqlite'),scope={tenantId:'fixture',orderId:'order',runId:'payment'};
 const key=randomBytes(32).toString('hex'),now=Date.now();
 const event={mode:'fixture',type:'fixture.payment',eventId:'event',orderId:'order',
  timestamp:now,amountCents:9900,currency:'EUR'};
 const encode=value=>JSON.stringify(value),sign=raw=>createHmac('sha256',key).update(raw).digest('hex');
 const raw=encode(event),signature=sign(raw);
 let store;
 try{
  assert.equal(verifyFixtureEvent(raw,signature,key,now).orderId,'order');
  assert.throws(()=>verifyFixtureEvent(raw,'0'.repeat(64),key,now),/QBE_INVALID_SIGNATURE/);
  const stale=encode({...event,timestamp:now-300001});
  assert.throws(()=>verifyFixtureEvent(stale,sign(stale),key,now),/QBE_INVALID_EVENT/);
  store=openStore(file);store.createFixtureOrder(scope);store.advanceFixtureOrder(scope,'reviewed');
  assert.throws(()=>store.advanceFixtureOrder(scope,'fixture-paid'),/signed_event_required/);
  assert.equal(store.applyFixturePayment(scope,raw,signature,key),true);
  store.close();store=null;store=openStore(file);
  assert.equal(store.applyFixturePayment(scope,raw,signature,key),false);
  const foreign=encode({...event,eventId:'foreign',orderId:'other'});
  assert.throws(()=>store.applyFixturePayment(scope,foreign,sign(foreign),key),/order_mismatch/);
  assert.deepEqual(store.getFixturePaymentStatus(scope),{state:'fixture-paid',orders:1,realPayment:false});
 }finally{if(store)store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
