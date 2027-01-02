import test from 'node:test';
import assert from 'node:assert/strict';
import { startOwnedFixture } from '../../lib/universal-qa/owned-fixture.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalStudio } from '../../lib/universal-qa/studio-browser.mjs';
import { installStudioRecorder } from '../../lib/universal-qa/studio-scenario.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

test('studio runs scoped browser steps and detects incorrect expectations',async()=>{
  const fixture=await startOwnedFixture();let browser;
  try{
    browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
    const grant={id:'g',tenant:'t',project:'p',build:'b',origin:fixture.origin,environment:'fixture',
      revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,paths:['/studio'],actions:['validate']};
    const scenario={version:1,variables:{name:'Synthetic',team:'support'},steps:[
      {op:'goto',path:'/studio'},{op:'fill',target:'name',variable:'name'},
      {op:'select',target:'team',variable:'team'},{op:'check',target:'terms',value:true},
      {op:'click',target:'submit'},{op:'expectText',target:'result',value:'Request accepted'},
      {op:'expectValue',target:'name',variable:'name'}]};
    const bad=structuredClone(scenario);bad.steps[5].value='Incorrect';
    const cases=[scenario,bad].map((s,i)=>({id:'c'+i,path:'/studio',capability:'studio',
      steps:[{action:'validate',target:'studioMismatches',compare:'equals',expected:0}],scenario:s}));
    const plan=compilePlan({profile:profileFor('website'),grant,cases});
    const output=await executeLocalStudio({browser,plan,grant,run:'r'});
    assert.deepEqual(output.results.map(x=>x.verdict),['PASS','FAIL']);
    assert.equal(output.evidence[0].complete,true);assert.equal(output.evidence[1].complete,false);
    assert.equal(JSON.stringify(output.evidence).includes('Synthetic'),false);
    const page=await browser.newPage();
    try{
      await page.addInitScript(installStudioRecorder);await page.goto(fixture.origin+'/studio');
      await page.getByTestId('name').fill('Sensitive value');await page.getByTestId('team').selectOption('support');
      await page.getByTestId('terms').check();await page.getByTestId('submit').click();
      const events=await page.evaluate(()=>window.__uqaStudioEvents);
      assert.ok(events.some(e=>e.op==='fill'&&e.variable==='name'));
      assert.ok(events.some(e=>e.op==='click'&&e.target==='submit'));
      assert.equal(JSON.stringify(events).includes('Sensitive value'),false);
    }finally{await page.close();}
  }finally{await browser?.close();await fixture.close();}
});
