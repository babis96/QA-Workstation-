import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalWorkflow } from '../../lib/universal-qa/workflow-fixture.mjs';
import { workflowExample } from '../../lib/universal-qa/workflow-examples.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';

function build(name){
  const ex=workflowExample(name),grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:12345',
    paths:ex.paths,actions:ex.actions,environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
  return {grant,plan:compilePlan({profile:profileFor(ex.profile),grant,cases:ex.cases})};
}
for(const name of ['ticket','booking','cms','lms','lms-failed','subscription'])test(name+' synthetic workflow and cleanup',()=>{
  const {plan,grant}=build(name),output=executeLocalWorkflow({plan,grant,run:'run'});
  assert.equal(output.results[0].verdict,'PASS');
  assert.equal(output.cleanup.state,'clean');
  assert.ok(output.evidence[0].trace.every(e=>e.matched));
  const report=buildReport({plan,run:'run',output});
  assert.equal(report.clean,true);assert.equal(report.artifacts.length,1);
});
test('workflow detects mismatched state, duplicate operation conflict and invalid scope',()=>{
  const ex=structuredClone(workflowExample('booking'));
  ex.cases[0].scenario.events[2].expected.replayed=false;
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:12345',paths:ex.paths,
    actions:ex.actions,environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
  let plan=compilePlan({profile:profileFor(ex.profile),grant,cases:ex.cases});
  assert.equal(executeLocalWorkflow({plan,grant,run:'run'}).results[0].verdict,'FAIL');
  ex.cases[0].scenario.events[2].atMs=0;
  assert.throws(()=>compilePlan({profile:profileFor(ex.profile),grant,cases:ex.cases}),/WORKFLOW_EVENT/);
  assert.throws(()=>executeLocalWorkflow({plan,grant,run:'run',isStopped:()=>true}),/STOPPED/);
});
