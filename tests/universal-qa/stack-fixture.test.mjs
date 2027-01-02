import test from 'node:test';
import assert from 'node:assert/strict';
import { startOwnedFixture,fixturePaths } from '../../lib/universal-qa/owned-fixture.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalStack } from '../../lib/universal-qa/stack-fixture.mjs';
const scenario=()=>({version:1,recordId:'record1',uiPath:'/stack/ui',apiPath:'/stack/api',
  dataPath:'/stack/data',attempts:2,delayMs:0});
function plan(origin,scenario){
  return compilePlan({profile:profileFor('api'),grant:{id:'g',tenant:'t',project:'p',build:'b',origin,
    environment:'fixture',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0,
    paths:fixturePaths,actions:['read']},cases:[{id:'layers',path:scenario.uiPath,capability:'full-stack',
      scenario,steps:[{action:'read',target:'stackMismatches',compare:'equals',expected:0}]}]});
}
test('real loopback HTML, API and SQLite projections reconcile and detect stale layers',async()=>{
  const fixture=await startOwnedFixture();
  try{
    for(const [changes,verdict] of [[{},'PASS'],[{uiPath:'/stack/ui-stale'},'FAIL'],[{apiPath:'/stack/api-stale'},'FAIL']]){
      const p=plan(fixture.origin,{...scenario(),...changes});
      const result=await executeLocalStack({plan:p,grant:p.grant,run:'run',transport:{fetch}});
      assert.equal(result.results[0].verdict,verdict);
      assert.equal(result.evidence[0].attempts.length,verdict==='PASS'?1:2);
    }
    const p=plan(fixture.origin,scenario());
    const missing=await executeLocalStack({plan:p,grant:p.grant,run:'run',transport:{fetch:async()=>{throw Error();}}});
    assert.equal(missing.results[0].verdict,'INCONCLUSIVE');
    assert.throws(()=>plan(fixture.origin,{...scenario(),dataPath:'/outside'}),/STACK_SCENARIO/);
  }finally{await fixture.close();}
});
