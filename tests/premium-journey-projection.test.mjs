import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import {renderLocalizedPremium} from '../dashboard/render-localized-premium.mjs';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {projectPremiumJourney} from '../dashboard/premium-journey-projection.mjs';
import {checkPremiumPdf} from '../scripts/check-premium-pdf.mjs';
import {checkoutDesignFixture} from './fixtures/premium-v4-checkout.mjs';

const journey=html=>html.match(/<section id="journey"[\s\S]*?<\/section>/)?.[0];
test('V4 journey shows the blocked form separately from observed form access',()=>{
 const data=checkoutDesignFixture(),original=structuredClone(data);
 for(const lang of ['en','el']){
  const html=renderLocalizedPremium(data,lang),section=journey(html);
  assert.ok(section.includes(lang==='en'?'BLOCKED':'ΜΠΛΟΚΑΡΙΣΜΕΝΟ'));
  assert.ok(section.includes(lang==='en'?'Entry failed in the recorded scenario':'Η είσοδος απέτυχε στο καταγεγραμμένο σενάριο'));
  assert.ok(section.includes(lang==='en'?'PASS':'ΕΠΙΤΥΧΙΑ'));
  assert.ok(section.includes('4/4'));
  assert.doesNotMatch(section,/failed on every tested profile|PRIVATE_LOG_MARKER/);
  const locked=renderPremium(data,lang);
  const projected=projectPremiumJourney(locked,data,lang);
  assert.equal(section,journey(projected));
  assert.equal(projected.replace(journey(projected),'JOURNEY'),locked.replace(journey(locked),'JOURNEY'));
 }
 assert.deepEqual(data,original);
});
test('V4 journey does not block a form reached in the same scenario and profile',()=>{
 const data=checkoutDesignFixture();
 data.coverage.push({identity:'entry-form',name:'entry-form',site:data.client,project:'desktop',
  status:'expected',scope:{id:'entry',journeyStage:'checkout-form'}});
 data.history[0].passed++;
 const section=journey(renderLocalizedPremium(data,'en'));
 assert.match(section,/3\/4/);
 assert.match(section,/4\/4/);
 assert.throws(()=>projectPremiumJourney('<section></section>',data,'en'),/PREMIUM_JOURNEY_SECTION_INVALID/);
});
test('projected V4 journey prints in both languages with safe physical page bounds',{timeout:120000},async t=>{
 const directory=fs.mkdtempSync(path.join(os.tmpdir(),'qa-journey-v4-'));
 const browser=await chromium.launch();
 t.after(async()=>{await browser.close();fs.rmSync(directory,{recursive:true,force:true});});
 const context=await browser.newContext({offline:true,serviceWorkers:'block'});
 await context.route('**/*',r=>r.abort());
 const page=await context.newPage();
 for(const lang of ['en','el']){
  await page.setContent(renderLocalizedPremium(checkoutDesignFixture(),lang),{waitUntil:'load'});
  await page.evaluate(()=>document.fonts.ready);
  const file=path.join(directory,lang+'.pdf');
  fs.writeFileSync(file,await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true}),{mode:0o600});
  assert.ok(checkPremiumPdf(file,lang,{checkoutFixture:true}).pages>=8);
 }
});
