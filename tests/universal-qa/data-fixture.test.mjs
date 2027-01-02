import test from 'node:test';
import assert from 'node:assert/strict';
import { dataExample } from '../../lib/universal-qa/data-example.mjs';
import { runDataScenario,executeLocalData } from '../../lib/universal-qa/data-fixture.mjs';
import { validateDataScenario } from '../../lib/universal-qa/data-scenario.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
const planFor=scenario=>compilePlan({profile:profileFor('api'),grant:{id:'g1',tenant:'tenant',project:'project',
  build:'b1',origin:'http://127.0.0.1:8123',environment:'fixture',revision:1,expiresAt:Date.now()+600000,
  revoked:false,costCents:0,paths:['/api/items'],actions:['validate']},
  cases:[{id:'layers',path:'/api/items',capability:'data-integrity',scenario,
    steps:[{action:'validate',target:'dataMismatches',compare:'equals',expected:0}]}]});
test('layer reconciliation detects missing, changed and duplicate records',()=>{
  const s=dataExample();assert.deepEqual(runDataScenario(s).issues,[]);
  s.api[0].amountCents=1200;s.ui.push({...s.ui[0]});
  const kinds=runDataScenario(s).issues.map(x=>x.kind);
  assert.ok(kinds.includes('field_changed'));assert.ok(kinds.includes('duplicate_key'));
  const p=planFor(s),output=executeLocalData({plan:p,grant:p.grant,run:'run1'});
  assert.equal(output.results[0].verdict,'FAIL');assert.equal(output.cleanup.state,'clean');
});
test('migration and rollback reconcile baseline and catch integrity failures',()=>{
  const s=dataExample();s.mode='migration';s.api=[];s.ui=[];
  s.changes=[{op:'update',id:'record1',field:'owner',value:'unknown'}];
  const changed=runDataScenario(s);
  assert.ok(changed.issues.some(x=>x.kind==='missing_reference'));
  assert.ok(changed.issues.some(x=>x.kind==='field_changed'));
  s.simulateRollback=true;const rollback=runDataScenario(s);
  assert.equal(rollback.rolledBack,true);assert.equal(rollback.beforeDigest,rollback.afterDigest);
  assert.deepEqual(rollback.issues,[]);
  s.simulateRollback=false;s.mode='integrity';
  s.changes=[{op:'insert',row:{...s.seed[0]}},{op:'update',id:'record1',field:'status',value:'invalid'}];
  assert.throws(()=>runDataScenario(s),/CHANGE_TARGET/);
  s.changes.pop();assert.ok(runDataScenario(s).issues.some(x=>x.kind==='duplicate_key'));
});
test('data contracts reject arbitrary SQL, unsupported changes and stopped work',()=>{
  const s=dataExample();s.sql='DELETE FROM records';assert.throws(()=>validateDataScenario(s),/SCENARIO/);
  const x=dataExample();x.mode='integrity';x.ui=[];x.api=[];
  x.changes=[{op:'update',id:'record1',field:'status; DROP TABLE baseline',value:'x'}];
  assert.throws(()=>validateDataScenario(x),/CHANGE/);
  assert.throws(()=>runDataScenario(dataExample(),()=>true),/STOPPED/);
});
