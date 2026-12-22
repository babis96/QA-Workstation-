import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHmac,randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {planFixtureExecution} from '../lib/qbe-execution-plan.mjs';
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
test('planned payment fixture completes exactly once without real payment',()=>{
 const scope={tenantId:'fixture',orderId:'order',runId:'payment'};
 const plan=planFixtureExecution({orderId:scope.orderId});
 assert.ok(plan.plan.scheduled.some(s=>s.id==='payment-fixture'));
 assert.equal(plan.payment.realPayment,false);
 assert.equal(plan.payment.paymentUrl,null);
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-payment-plan-'));
 const store=openStore(path.join(dir,'store.sqlite'));
 const key=randomBytes(32).toString('hex');
 const raw=JSON.stringify({mode:'fixture',type:'fixture.payment',eventId:'event',orderId:scope.orderId,timestamp:Date.now(),amountCents:plan.payment.amountCents,currency:plan.payment.currency});
 const sig=createHmac('sha256',key).update(raw).digest('hex');
 try{
 store.createFixtureOrder(scope);store.advanceFixtureOrder(scope,'reviewed');
 assert.equal(store.applyFixturePayment(scope,raw,sig,key),true);
 assert.equal(store.applyFixturePayment(scope,raw,sig,key),false);
 assert.equal(store.advanceFixtureOrder(scope,'fixture-completed').state,'fixture-completed');
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
