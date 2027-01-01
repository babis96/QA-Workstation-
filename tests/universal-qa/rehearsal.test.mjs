import test from 'node:test';
import assert from 'node:assert/strict';
import { runLocalRehearsal } from '../../lib/universal-qa/rehearsal.mjs';
import { evaluateLocalReadiness } from '../../lib/universal-qa/local-readiness.mjs';
import { requiredChecks,scenarioIds } from '../../lib/universal-qa/rehearsal-contract.mjs';

test('actual isolated workers, negative outcomes and private delivery pass core rehearsal',{timeout:120000},async()=>{
  const seen=[];
  const r=await runLocalRehearsal({mode:'core',onProgress:x=>seen.push(x.id)});
  assert.equal(r.status,'PASS',JSON.stringify({problem:r.problem,checks:r.checks,results:r.results}));
  assert.deepEqual(seen,scenarioIds('core'));
  assert.ok(requiredChecks.every(k=>r.checks[k]===true));
  assert.equal(r.results.find(x=>x.id==='api-negative').actual,'FAIL');
  assert.equal(r.results.find(x=>x.id==='ai-missing').actual,'INCONCLUSIVE');
  assert.equal(evaluateLocalReadiness(r,{scope:'core'}).status,'READY');
  assert.equal(evaluateLocalReadiness(r,{scope:'full'}).status,'BLOCKED');
  assert.ok(!JSON.stringify(r).includes('alice@example.test'));
});

test('unsupported rehearsal modes are rejected',async()=>{
  await assert.rejects(runLocalRehearsal({mode:'production'}),/REHEARSAL_MODE/);
});
