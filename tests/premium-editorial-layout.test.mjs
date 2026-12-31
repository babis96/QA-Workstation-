import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {verifyPremiumPage} from '../dashboard/premium-quality-gate.mjs';
import {assertClientPdfPrivacy} from '../lib/client-artifact-privacy.mjs';
import {checkoutDesignFixture} from './fixtures/premium-v4-checkout.mjs';

// Tiny offline image exercises approved evidence handling only.
const pixel='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZcAAAAASUVORK5CYII=';
test('Canva V4 layout, evidence policy and bilingual print remain safe',{timeout:120000},async t=>{
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(()=>browser.close());
 const context=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:794,height:1123}});
 await context.route('**/*',r=>r.abort());
 const page=await context.newPage(),data=checkoutDesignFixture();
 data.manual[0].evidenceApproved=true;
 data.manual[0].image=pixel;
 for(const lang of ['el','en']){
  const html=renderPremium(data,lang);
  assert.doesNotMatch(html,/EVIDENCE IMAGE SLOT/);
  await page.setContent(html,{waitUntil:'load'});
  await page.evaluate(()=>document.fonts.ready);
  await verifyPremiumPage(page,lang,true);
  assert.equal(await page.locator('#cover .kpi-value').count(),8);
  assert.equal(await page.locator('#cover .gauge line').count(),140);
  assert.equal(await page.locator('.section-number').count(),16);
  assert.equal(await page.locator('#detail .evidence img').count(),1);
  const design=await page.locator('#cover .hero').evaluate(e=>{
   const s=getComputedStyle(e);
   return {background:s.backgroundColor,minimum:s.minHeight,font:s.fontFamily};
  });
  assert.equal(design.background,'rgb(11, 31, 58)');
  assert.equal(design.minimum,'440px');
  assert.match(design.font,/Noto Sans/);
  assert.equal(assertClientPdfPrivacy(await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true})),true);
  await page.setViewportSize({width:375,height:812});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  await page.setViewportSize({width:794,height:1123});
 }
 const unapproved=checkoutDesignFixture();
 unapproved.manual[0].image=pixel;
 assert.equal(renderPremium(unapproved,'en').includes(pixel),false);
 unapproved.manual[0].evidenceApproved=true;
 unapproved.manual[0].image='https://example.invalid/private.png';
 assert.equal(renderPremium(unapproved,'en').includes('example.invalid'),false);
});
