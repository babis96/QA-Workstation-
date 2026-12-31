import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {verifyPremiumPage} from '../dashboard/premium-quality-gate.mjs';
import {assertClientPdfPrivacy} from '../lib/client-artifact-privacy.mjs';

// Offline PNG used only to exercise the approved evidence path.
const pixel='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZcAAAAASUVORK5CYII=';
function editorialFixture(){
 const client='Aster Supply',runKey='b'.repeat(64);
 const coverage=['expected','unexpected','skipped'].map((status,i)=>({
  identity:'case:'+i,name:'case '+i,scope:{id:'scenario '+i},site:client,project:'desktop',status
 }));
 return {client,runKey,synthetic:true,coverage,
  failures:[{identity:'case:1',name:'case 1',project:'desktop',status:'unexpected',error:'CART-SUBTOTAL · expected 64.00'}],
  manual:[{title:'Approved evidence',steps:'Open the test page',context:'Desktop fixture',expected:'Expected',actual:'Actual',impact:'Review required',evidenceApproved:true,image:pixel}],
  history:[{runKey,t:'2026-12-31T12:00:00Z',passed:1,failed:1,skipped:1,flaky:0,warns:0}]};
}
test('editorial cover, approved evidence and bilingual print remain safe',{timeout:120000},async t=>{
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(()=>browser.close());
 const context=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:794,height:1123}});
 await context.route('**/*',r=>r.abort());
 const page=await context.newPage(),data=editorialFixture();
 for(const lang of ['el','en']){
  await page.setContent(renderPremium(data,lang),{waitUntil:'load'});
  await page.evaluate(()=>document.fonts.ready);
  await verifyPremiumPage(page,lang,true);
  assert.equal(await page.locator('#cover .primary-kpis .kpi-value').count(),3);
  assert.equal(await page.locator('#cover .secondary-kpis .kpi-value').count(),5);
  assert.equal(await page.locator('#cover .section-label').count(),3);
  assert.equal(await page.locator('#cover .summary-visual img').count(),0);
  assert.equal(await page.locator('#cover .summary-visual').count(),0);
  assert.equal(await page.locator('#summary .summary-visual img').count(),1);
  assert.equal(assertClientPdfPrivacy(await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true})),true);
  await page.setViewportSize({width:375,height:812});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  await page.setViewportSize({width:794,height:1123});
 }
 const unapproved=editorialFixture();
 unapproved.manual[0].evidenceApproved=false;
 assert.equal(renderPremium(unapproved,'en').includes(pixel),false);
 unapproved.manual[0].evidenceApproved=true;
 unapproved.manual[0].image='https://example.invalid/private.png';
 assert.equal(renderPremium(unapproved,'en').includes('example.invalid'),false);
});
