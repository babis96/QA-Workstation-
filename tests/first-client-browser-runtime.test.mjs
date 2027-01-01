import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium,firefox,webkit} from 'playwright';
import browserEvidence from '../lib/browser-evidence.cjs';
import {auditAccessibility} from '../lib/competitive-accessibility.mjs';

for(const [engine,launcher] of Object.entries({chromium,firefox,webkit})){
 test('runtime '+engine+' records actual version viewport and emulation',{timeout:120000},async()=>{
  const browser=await launcher.launch();
  try{
   const context=await browser.newContext({viewport:{width:1024,height:768}});
   const page=await context.newPage();await page.setContent('<title>Fixture</title>');
   const observed=browserEvidence.captureBrowserEvidence(browser,page,{isMobile:false});
   assert.equal(observed.engine,engine);assert.equal(observed.version,browser.version());
   assert.deepEqual(observed.viewport,{width:1024,height:768});assert.equal(observed.context,'desktop-context');
   await context.close();
   if(engine==='chromium'){
    const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const p=await mobile.newPage();const evidence=browserEvidence.captureBrowserEvidence(browser,p,{isMobile:true});
    assert.equal(evidence.context,'mobile-emulation');assert.equal(evidence.viewport.width,390);
    await mobile.close();
   }
  }finally{await browser.close();}
 });
}
test('axe records affected elements without exposing private labels or claiming compliance',{timeout:120000},async()=>{
 const browser=await chromium.launch();
 try{
  const context=await browser.newContext();const page=await context.newPage();
  await page.setContent('<html lang="en"><title>Fixture</title><main><h1>Checkout</h1><input id="private-account-name" value="private-value"><button>Next</button></main></html>');
  const audit=await auditAccessibility(page);
  const label=audit.violations.find(v=>v.id==='label');
  assert.ok(label);assert.equal(label.count,1);assert.equal(label.elementsComplete,true);
  assert.match(label.elements[0].path,/input:nth-of-type\(1\)$/);
  assert.match(label.elements[0].targetSha256,/^[a-f0-9]{64}$/);
  assert.doesNotMatch(JSON.stringify(audit),/private-account-name|private-value/);
  assert.equal(audit.complianceCertified,false);assert.ok(audit.manualReview.includes('screen-reader'));
 }finally{await browser.close();}
});
