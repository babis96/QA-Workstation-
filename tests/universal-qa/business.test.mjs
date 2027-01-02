import test from 'node:test';
import assert from 'node:assert/strict';
import { businessExample } from '../../lib/universal-qa/business-example.mjs';
import { validateBusinessScenario } from '../../lib/universal-qa/business-spec.mjs';
import { runBusinessScenario,executeLocalBusiness } from '../../lib/universal-qa/business-fixture.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';

test('custom rules enforce ownership, guards, revisions and idempotency',()=>{
  const s=businessExample(),r=runBusinessScenario(s);
  assert.ok(r.trace.every(t=>t.matched));assert.equal(r.cleanup.state,'clean');
  const bad=structuredClone(s);bad.events[0].data.complete=false;
  bad.events.splice(1);const invalid=runBusinessScenario(bad).trace[0];
  assert.equal(invalid.observed.status,'invalid');assert.equal(invalid.observed.revision,0);
  const conflict=businessExample();conflict.events[1].data.complete=false;
  assert.equal(runBusinessScenario(conflict).trace[1].observed.status,'conflict');
  assert.throws(()=>runBusinessScenario(s,()=>true),/STOPPED/);
});
test('custom rules reject ambiguous definitions and unknown roles',()=>{
  const a=businessExample();a.definition.transitions.push(a.definition.transitions[0]);
  assert.throws(()=>validateBusinessScenario(a),/AMBIGUOUS/);
  const b=businessExample();b.events[0].role='admin';assert.throws(()=>validateBusinessScenario(b),/EVENT/);
});
test('custom SaaS rules bind to a fixture plan and produce a reconciled report',()=>{
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:1234',
    environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,
    paths:['/workflow'],actions:['validate']};
  const item={id:'rules',path:'/workflow',capability:'business-rules',scenario:businessExample(),
    steps:[{action:'validate',target:'businessMismatches',compare:'equals',expected:0}]};
  const plan=compilePlan({profile:profileFor('saas'),grant,cases:[item]});
  const output=executeLocalBusiness({plan,grant,run:'r'});
  assert.equal(output.results[0].verdict,'PASS');
  assert.equal(buildReport({plan,run:'r',output}).clean,true);
  const bad=structuredClone(item);bad.scenario.events[0].expected.status='denied';
  const p=compilePlan({profile:profileFor('saas'),grant,cases:[bad]});
  assert.equal(executeLocalBusiness({plan:p,grant,run:'r'}).results[0].verdict,'FAIL');
  assert.throws(()=>executeLocalBusiness({plan,grant:{...grant,revision:2},run:'r'}),/GRANT_CHANGED/);
  assert.throws(()=>compilePlan({profile:profileFor('website'),grant,cases:[item]}),/CAPABILITY/);
});
