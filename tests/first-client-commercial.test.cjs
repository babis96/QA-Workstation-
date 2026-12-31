'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {firstClientOffer,invoiceMetadataDraft,assessFixturePayment}=require('../lib/first-client-commercial.cjs');
const details=()=>({domain:'https://staging.example.org',urls:['/product/a'],skus:['A-1'],journeys:['checkout'],
 language:'el',currency:'EUR',environment:'staging',retests:1});
const offer=()=>firstClientOffer({details:details(),requestId:'synthetic',mobile:true});
test('first-client proposal binds exact scope and remains unapproved',()=>{
 const o=offer();assert.equal(o.quote.priceCents,9900);assert.equal(o.scope.journeys.length,1);
 assert.deepEqual(o.scope.viewports,['1440x900','390x844']);assert.equal(o.saleEnabled,false);
 assert.equal(o.paymentAllowed,false);assert.equal(o.publicationAllowed,false);
 assert.equal(o.terms.status,'PENDING_OWNER_AND_ACCOUNTANT_REVIEW');
 assert.notEqual(o.digest,firstClientOffer({details:details(),requestId:'synthetic',mobile:false}).digest);
});
test('proposal rejects unapproved scope, excessive limits and unknown terms',()=>{
 for(const patch of [{environment:'production'},{journeys:['a','b']},{retests:0},
  {urls:Array.from({length:31},(_,i)=>'/p'+i)},{skus:Array.from({length:6},(_,i)=>'S'+i)},{currency:'USD'}])
  assert.throws(()=>firstClientOffer({details:{...details(),...patch},requestId:'synthetic'}));
 assert.throws(()=>firstClientOffer({details:details(),requestId:'synthetic',termsVersion:2}));
});
test('invoice stays a draft and detects changed offer bytes',()=>{
 const o=offer(),i=invoiceMetadataDraft(o);
 assert.equal(i.status,'DRAFT_NOT_ISSUED');assert.equal(i.totalPayableMinor,null);
 assert.equal(i.accountantApproval,'REQUIRED');
 assert.throws(()=>invoiceMetadataDraft({...o,saleEnabled:true}));
 assert.throws(()=>invoiceMetadataDraft({...o,targetHours:1}));
});
test('fixture payment display rejects mismatch and cannot verify real funds',()=>{
 const o=offer(),a={intakeDigest:o.intakeDigest,quoteDigest:o.quote.digest,amountCents:9900,
  currency:'EUR',state:'paid',refundedCents:0,realPayment:false};
 assert.equal(assessFixturePayment(o,a).realPaymentVerified,false);
 for(const patch of [{amountCents:9800},{currency:'USD'},{realPayment:true},
  {state:'refunded',refundedCents:100},{quoteDigest:'0'.repeat(64)}])
  assert.throws(()=>assessFixturePayment(o,{...a,...patch}));
});
test('private offer endpoint rejects stale revisions and never changes intake',async()=>{
 const {createIntakeServer}=require('../lib/qbe-intake-server.cjs');
 const token='a'.repeat(64),scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 let writes=0;
 const server=createIntakeServer({scope,token,expiresAt:Date.now()+60000,
  store:{getIntakeStatus:()=>({draft:{revision:2}}),saveIntakeDraft:()=>{writes++;}}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 const call=(body,authorization='Bearer '+token)=>fetch(origin+'/api/offers/first-client',{
  method:'POST',headers:{origin,authorization,'Content-Type':'application/json'},body:JSON.stringify(body)});
 try{
  const body={details:details(),expectedRevision:2,mobile:false};
  assert.equal((await call(body,'Bearer invalid')).status,401);
  assert.equal((await call({...body,expectedRevision:1})).status,409);
  const response=await call(body);assert.equal(response.status,200);
  const result=await response.json();assert.equal(result.offer.revision,3);
  assert.equal(result.invoice.status,'DRAFT_NOT_ISSUED');assert.equal(writes,0);
 }finally{await new Promise(r=>server.close(r));}
});
