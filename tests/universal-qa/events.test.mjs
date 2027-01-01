import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalEvents } from '../../lib/universal-qa/event-fixture.mjs';
import { eventPlanExample } from '../../lib/universal-qa/event-example.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';

test('signed synthetic webhook retries, deduplicates and rejects invalid versions',()=>{
  const ex=eventPlanExample(),grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:12345',
    paths:ex.paths,actions:ex.actions,environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
  const make=()=>compilePlan({profile:profileFor('api'),grant,cases:ex.cases});
  const plan=make(),out=executeLocalEvents({plan,grant,run:'run'});
  assert.equal(out.results[0].verdict,'PASS');assert.equal(out.cleanup.state,'clean');
  assert.equal(buildReport({plan,run:'run',output:out}).clean,true);
  ex.cases[0].scenario.events[2].expected.applied=true;
  assert.equal(executeLocalEvents({plan:make(),grant,run:'run'}).results[0].verdict,'FAIL');
  ex.cases[0].scenario.events[0].attempt=0;
  assert.throws(make,/EVENT_INPUT/);
  assert.throws(()=>executeLocalEvents({plan,grant,run:'run',isStopped:()=>true}),/STOPPED/);
});
