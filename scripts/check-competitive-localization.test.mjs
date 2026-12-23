import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {auditLocalization} from '../lib/competitive-localization.mjs';
for(const [locale,direction,currency] of [['el-GR','ltr','EUR'],['en-US','ltr','USD'],['it-IT','ltr','EUR'],['ar-SA','rtl','SAR']])test('localization '+locale,async()=>{
 const browser=await chromium.launch();
 try{const context=await browser.newContext({offline:true,serviceWorkers:'block'});const page=await context.newPage();const price=new Intl.NumberFormat(locale,{style:'currency',currency}).format(12.34);
 await page.setContent('<html lang="'+locale+'" dir="'+direction+'"><body><div id="price">'+price+'</div><div id="label" style="width:200px;height:30px">Test</div></body></html>');
 const oracle={locale,direction,prices:[{selector:'#price',minor:1234,currency}],textSelectors:['#label']};
 const clean=await auditLocalization(page,oracle);assert.deepEqual(clean.findings,[]);assert.equal(clean.translationQuality,'manual-review-required');
 await page.evaluate(()=>{document.documentElement.lang='fr-FR';document.documentElement.dir=document.documentElement.dir==='rtl'?'ltr':'rtl';document.querySelector('#price').textContent='XYZ 999';const e=document.querySelector('#label');e.style.width='10px';e.style.whiteSpace='nowrap';e.textContent='LongUnbreakableText';});
 const bad=await auditLocalization(page,oracle);assert.deepEqual(bad.findings.map(f=>f.kind),['locale-mismatch','direction-mismatch','currency-format-mismatch','text-overflow']);
 }finally{await browser.close();}
});
