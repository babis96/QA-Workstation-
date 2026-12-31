import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import sandbox from '../lib/fixture-commerce-sandbox.cjs';
import {localPaymentCaseIds,runLocalPaymentCoverage} from '../lib/ecja-local-payment-runner.mjs';
import {runLocalEcjaCoverage,planLocalEcjaCoverage} from '../lib/ecja-local-coverage.mjs';

test('all six synthetic payment cases observe distinct contracts and no release authority',async()=>{
 const report=await runLocalPaymentCoverage();
 assert.equal(report.complete,true);
 assert.deepEqual(report.rows.map(r=>r.id),localPaymentCaseIds());
 assert.ok(report.rows.every(r=>r.status==='observed-local'&&r.evidence.cleanupVerified));
 assert.equal(report.independentlyCertified,false);assert.equal(report.releaseAuthorized,false);
 assert.equal(planLocalEcjaCoverage().cases.filter(r=>r.runner==='owned-payment').length,6);
 const combined=await runLocalEcjaCoverage({ids:['ECJA-T111']});
 assert.equal(combined.rows[0].status,'observed-local');
});

test('payment coverage rejects external targets and unknown cases',async()=>{
 await assert.rejects(runLocalPaymentCoverage({url:'https://example.invalid'}),/PAYMENT_PLAN_INVALID/);
 await assert.rejects(runLocalPaymentCoverage({ids:['ECJA-T112']}),/PAYMENT_PLAN_INVALID/);
});

test('failed CRM write rolls back order and stock; committed payment survives reopen and replay',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-pay-test-'));
 fs.chmodSync(dir,0o700);
 const file=path.join(dir,'sandbox.sqlite'),scope={tenantId:'tenant',orderId:'order',runId:'run'};
 let store,db;
 try{
  store=sandbox.openCommerceSandbox(file,scope);
  const state=store.line('SKU-OPEN',1,0);
  const payment={key:'pay_case',revision:state.revision,amountMinor:2073,currency:'EUR',outcome:'success'};
  db=new DatabaseSync(file);
  db.exec("CREATE TRIGGER reject_crm BEFORE INSERT ON sandbox_crm_receipts BEGIN SELECT RAISE(ABORT,'CRM unavailable'); END");
  assert.throws(()=>store.sandboxPayment(payment),/CRM unavailable/);
  assert.equal(store.read().orderCount,0);assert.equal(store.read().stock['SKU-OPEN'],5);
  assert.equal(store.read().revision,state.revision);
  db.exec('DROP TRIGGER reject_crm');db.close();db=null;
  const first=store.sandboxPayment(payment);
  store.close();store=null;
  store=sandbox.openCommerceSandbox(file,scope);
  const replay=store.sandboxPayment(payment);
  assert.equal(replay.orderId,first.orderId);assert.equal(replay.replayed,true);
  assert.deepEqual(store.sandboxCrmReceipt(first.orderId),first.crmReceipt);
  assert.equal(store.read().orderCount,1);assert.equal(store.read().stock['SKU-OPEN'],4);
  assert.throws(()=>store.sandboxPayment({...payment,outcome:'decline'}),/IDEMPOTENCY_CONFLICT/);
 }finally{if(db)db.close();if(store)store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
