import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from '@playwright/test';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {checkPremiumPdf} from '../scripts/check-premium-pdf.mjs';
import {checkoutDesignFixture} from './fixtures/premium-v4-checkout.mjs';

test('physical Canva V4 PDFs have embedded fonts, page numbers and safe text bounds',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-v4-physical-'));
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(async()=>{await browser.close();fs.rmSync(dir,{recursive:true,force:true});});
 const context=await browser.newContext({offline:true,serviceWorkers:'block'});
 await context.route('**/*',r=>r.abort());
 const page=await context.newPage();
 for(const lang of ['en','el']){
  await page.setContent(renderPremium(checkoutDesignFixture(),lang),{waitUntil:'load'});
  await page.evaluate(()=>document.fonts.ready);
  const bytes=await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true});
  const pdf=path.join(dir,lang+'.pdf');
  fs.writeFileSync(pdf,bytes,{mode:0o600});
  const result=checkPremiumPdf(pdf,lang,{checkoutFixture:true});
  assert.ok(result.pages>=8);
 }
});
