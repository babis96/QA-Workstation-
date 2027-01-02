import test from 'node:test';
import assert from 'node:assert/strict';
import { startOwnedFixture } from '../../lib/universal-qa/owned-fixture.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalPlan } from '../../lib/universal-qa/execute.mjs';
import { executeBrowserMatrix } from '../../lib/universal-qa/browser-matrix.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
test('real browser matrix runs each requested engine independently',async()=>{
  const fixture=await startOwnedFixture(),browsers={};
  try{
    for(const engine of ['chromium','firefox','webkit'])
      browsers[engine]=await pw[engine].launch(engine==='chromium'?
        {executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']}:{});
    const grant={id:'g',tenant:'t',project:'p',build:'b',origin:fixture.origin,environment:'fixture',
      revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,paths:['/'],actions:['read']};
    const plan=compilePlan({profile:profileFor('website'),grant,matrix:Object.keys(browsers),
      cases:[{id:'home',path:'/',capability:'navigation',steps:[{action:'read',target:'page',compare:'equals',expected:200}]}]});
    const result=await executeBrowserMatrix({plan,grant,run:'run',browsers,
      execute:({engine,browser})=>executeLocalPlan({engine,browser,plan,grant,run:'run',startPath:'/'})});
    assert.equal(result.results[0].verdict,'PASS');
    assert.equal(result.evidence.at(-1).engines.length,3);
  }finally{for(const b of Object.values(browsers))await b.close();await fixture.close();}
});
