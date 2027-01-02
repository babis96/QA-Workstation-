import test from 'node:test';
import assert from 'node:assert/strict';
import { startOwnedFixture } from '../../lib/universal-qa/owned-fixture.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalResponsive } from '../../lib/universal-qa/responsive-fixture.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
test('responsive checks measure real fixture viewports',async()=>{
  const fixture=await startOwnedFixture();let browser;
  try{
    browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
    const grant={id:'g',tenant:'t',project:'p',build:'b',origin:fixture.origin,environment:'fixture',
      revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,paths:['/'],actions:['validate']};
    const plan=compilePlan({profile:profileFor('website'),grant,cases:[{id:'layout',path:'/',capability:'responsive',
      steps:[{action:'validate',target:'responsiveMismatches',compare:'equals',expected:0}],
      scenario:{version:1,viewports:[375,1440].map(width=>({width,height:900,maxHorizontalOverflow:1000,maxClippedControls:1000}))}}]});
    const output=await executeLocalResponsive({browser,plan,grant,run:'run'});
    assert.equal(output.results[0].verdict,'PASS');assert.equal(output.evidence[0].measurements.length,2);
  }finally{await browser?.close();await fixture.close();}
});
