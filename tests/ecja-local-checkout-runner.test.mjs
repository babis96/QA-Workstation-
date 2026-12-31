import test from 'node:test';
import assert from 'node:assert/strict';
import {localCheckoutCaseIds,runLocalCheckoutCoverage} from '../lib/ecja-local-checkout-runner.mjs';

test('checkout plan rejects foreign targets and unknown or duplicate cases',async()=>{
 for(const input of [{ids:['ECJA-T024'],url:'https://example.invalid'},{ids:['ECJA-T001']},
  {ids:['ECJA-T024','ECJA-T024']},{ids:['ECJA-T024'],engines:['unknown']}])
  await assert.rejects(runLocalCheckoutCoverage(input),/CHECKOUT_PLAN_INVALID/);
});

test('owned checkout cases mutate and clean isolated carts in Chromium',{timeout:300000},async t=>{
 const result=await runLocalCheckoutCoverage({ids:localCheckoutCaseIds(),engines:['chromium']});
 assert.equal(result.complete,false);
 assert.equal(result.independentlyCertified,false);
 assert.equal(result.releaseAuthorized,false);
 for(const row of result.rows)await t.test(row.id+' owned checkout contract',()=>{
  const project=row.projects[0];
  assert.equal(project.status,'observed',JSON.stringify(project));
  assert.equal(project.evidence.cleanupVerified,true);
  assert.equal(project.evidence.submissionDenied,row.id==='ECJA-T046');
 });
});
