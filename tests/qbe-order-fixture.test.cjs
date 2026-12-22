const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {createHmac}=require('node:crypto');
const {openStore}=require('../lib/qbe-store.cjs');
const {fixturePayment,taxFixture,domainAuthority}=require('../lib/qbe-order-fixture.cjs');
test('signed offline events advance only reviewed fixture orders once',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-order-'));
 const file=path.join(dir,'store.sqlite');let s=openStore(file);
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 const key='fixture-only-key-'.repeat(3);
 const event={mode:'fixture',type:'fixture.payment',eventId:'event',orderId:'order',timestamp:Date.now(),amountCents:9900,currency:'EUR'};
 const raw=JSON.stringify(event),sign=r=>createHmac('sha256',key).update(r).digest('hex');
 try{
 assert.equal(s.createFixtureOrder(scope),true);
 assert.throws(()=>s.applyFixturePayment(scope,raw,sign(raw),key));
 s.advanceFixtureOrder(scope,'reviewed');
 assert.throws(()=>s.advanceFixtureOrder(scope,'fixture-paid'));
 assert.throws(()=>s.applyFixturePayment(scope,raw,'0'.repeat(64),key));
 const bad=JSON.stringify({...event,amountCents:1});
 assert.throws(()=>s.applyFixturePayment(scope,bad,sign(bad),key));
 assert.equal(s.applyFixturePayment(scope,raw,sign(raw),key),true);
 s.close();s=openStore(file);
 assert.equal(s.applyFixturePayment(scope,raw,sign(raw),key),false);
 assert.equal(s.advanceFixtureOrder(scope,'fixture-completed').state,'fixture-completed');
 assert.throws(()=>s.applyFixturePayment({...scope,tenantId:'other'},raw,sign(raw),key));
 assert.equal(fixturePayment('order').paymentUrl,null);
 assert.equal(taxFixture('order').invoiceIssued,false);
 assert.equal(domainAuthority().liveAuthorized,false);
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
