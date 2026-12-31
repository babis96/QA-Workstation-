import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from '@playwright/test';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {verifyPremiumPage} from '../dashboard/premium-quality-gate.mjs';
import {assertClientPdfPrivacy} from '../lib/client-artifact-privacy.mjs';
import {clientDeliverySource,assertClientDeliveryLayout} from '../lib/client-delivery-layout.mjs';

test('localized primary reports render and pass the existing PDF privacy gate',{timeout:120000},async t=>{
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(()=>browser.close());
 const context=await browser.newContext({offline:true,serviceWorkers:'block'});
 await context.route('**/*',r=>r.abort());
 const page=await context.newPage(),client='Controlled shop',runKey='a'.repeat(64);
 const coverage=[{identity:'cart:chromium',name:'cart',scope:{id:'cart',subtotal:'64.00'},site:client,project:'chromium',status:'unexpected'}];
 const data={client,synthetic:true,runKey,coverage,manual:[],
  failures:[{identity:'cart:chromium',name:'cart',project:'chromium',status:'unexpected',error:'CART-SUBTOTAL · expected 64.00'}],
  history:[{runKey,t:'2026-12-31T12:00:00Z',passed:0,failed:1,skipped:0,flaky:0}]};
 for(const lang of ['el','en']){
  const html=renderPremium(data,lang);
  await page.setContent(html,{waitUntil:'load'});
  await page.evaluate(()=>document.fonts.ready);
  await verifyPremiumPage(page,lang,true);
  const pdf=await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true});
  assert.equal(assertClientPdfPrivacy(pdf),true);
  const hash=v=>createHash('sha256').update(v).digest('hex');
  const files={};
  for(const name of ['index.html','report.pdf']){
   assert.equal(clientDeliverySource(name,lang),'premium-'+lang+(name.endsWith('.html')?'.html':'.pdf'));
   files[name]=hash(name.endsWith('.html')?html:pdf);
  }
  files['premium-'+lang+'.html']=files['index.html'];files['premium-'+lang+'.pdf']=files['report.pdf'];
  assert.equal(assertClientDeliveryLayout({premiumLanguage:lang,files}),true);
 }
});
