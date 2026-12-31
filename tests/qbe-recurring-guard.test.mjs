import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import stores from '../lib/qbe-store.cjs';
import guards from '../lib/qbe-recurring-guard.cjs';

const scope={tenantId:'tenant',orderId:'order',runId:'run'};
const config={target:'http://127.0.0.1:8123/'};
function fixture(work){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-rec-guard-'));
 const file=path.join(root,'store.sqlite'),a=stores.openStore(file),b=stores.openStore(file);
 const admission={configDigest:'a'.repeat(64),firstDue:1,expiresAt:Date.now()+60000,actorId:'rep'};
 let current=admission;
 a.createRecurring(scope,config,Date.now()-1000);
 assert.equal(a.claimRecurring(scope,config),true);
 const guard=guards.createRecurringExecutionGuard({store:a,scope,admission,readConsent:()=>current,intervalMs:10});
 return Promise.resolve().then(()=>work({a,b,guard,admission,set:v=>{current=v;}}))
  .finally(()=>{guard.close();a.close();b.close();fs.rmSync(root,{recursive:true,force:true});});
}
test('recurring cancellation interrupts a claimed run across connections',()=>fixture(async({a,b,guard})=>{
 const child=promisify(execFile)(process.execPath,['-e','setTimeout(()=>{},10000)'],{signal:guard.signal});
 assert.equal(b.cancelRecurring(scope),true);
 await assert.rejects(child,e=>e.name==='AbortError');
 assert.throws(()=>guard.check(),/RECURRING_ADMISSION_REVOKED/);
 assert.equal(a.completeRecurring(scope,'STOPPED'),true);
 assert.equal(b.recurringState(scope),'cancelled');
 assert.equal(a.claimRecurring({...scope,runId:'other'},config),false);
}));
test('payment suspension stops work and cannot advance the schedule',()=>fixture(({a,b,guard})=>{
 assert.equal(b.suspendRecurring(scope),true);
 assert.throws(()=>guard.check(),/RECURRING_ADMISSION_REVOKED/);
 assert.equal(a.completeRecurring(scope,'STOPPED'),true);
 assert.equal(a.recurringState(scope),'payment-failed');
 assert.equal(b.cancelRecurring(scope),true);
 assert.equal(a.recurringState(scope),'cancelled');
}));
test('consent replacement and expiry fail closed during execution',async()=>{
 for(const change of [null,{configDigest:'b'.repeat(64)}, {expiresAt:1}]){
  await fixture(({guard,admission,set})=>{
   set(change===null?null:{...admission,...change});
   assert.throws(()=>guard.check(),/RECURRING_ADMISSION_REVOKED/);
   set(admission);assert.throws(()=>guard.check(),/RECURRING_ADMISSION_REVOKED/);
  });
 }
});
test('global stop generation cannot revive a recurring run',()=>fixture(({b,guard})=>{
 b.setExecutionStop(true);b.setExecutionStop(false);
 assert.throws(()=>guard.check(),/RECURRING_ADMISSION_REVOKED/);
}));

test('completion cannot record a pass after a concurrent cancellation or stop',async()=>{
 await fixture(({a,b,guard})=>{
  b.cancelRecurring(scope);
  assert.throws(()=>a.completeRecurring(scope,'PASS',guard.stopGeneration),/RECURRING_ADMISSION_REVOKED/);
  assert.equal(a.completeRecurring(scope,'STOPPED'),true);
 });
 await fixture(({a,b,guard})=>{
  b.setExecutionStop(true);b.setExecutionStop(false);
  assert.throws(()=>a.completeRecurring(scope,'PASS',guard.stopGeneration),/RECURRING_ADMISSION_REVOKED/);
  assert.equal(a.completeRecurring(scope,'STOPPED'),true);
 });
});
