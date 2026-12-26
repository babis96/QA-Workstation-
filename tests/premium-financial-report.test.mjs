import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {chromium} from 'playwright';
import {formatMinor,resolveMonetaryContext} from '../dashboard/monetary-value.mjs';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {verifyPremiumPage} from '../dashboard/premium-quality-gate.mjs';
import {verifyA4Dimensions} from '../scripts/check-premium-pdf.mjs';
import {createT013Shop} from '../fixtures/ecja-t013-shop.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {t013Cases} from '../lib/ecja-t013-runner.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';
import storeModule from '../lib/qbe-store.cjs';

test('minor units use observed currency precision without guessing missing currency',()=>{
 assert.equal(formatMinor(2398,{currency:'EUR'}),'EUR 23.98');
 assert.equal(formatMinor(2400,{currency:'JPY'}),'JPY 2400');
 assert.equal(formatMinor(1234,{currency:'KWD'}),'KWD 1.234');
 assert.equal(formatMinor(-5,{currency:'EUR'},'el'),'EUR -0,05');
 assert.equal(formatMinor(1234,{currency:'EUR',precision:3}),'EUR 1.234');
 assert.equal(formatMinor(Number.MAX_SAFE_INTEGER,{currency:'EUR'}),'EUR 90071992547409.91');
 assert.equal(formatMinor(2400,{},'el'),'2400 μονάδες υποδιαίρεσης');
 assert.equal(formatMinor(2400,{currency:'BAD',precision:2}),'2400 minor units');
 assert.equal(resolveMonetaryContext({currency:'EUR',precision:99}),null);
 assert.equal(formatMinor(null,{currency:'EUR'}),null);
});

test('fixture observations retain separate expected and observed monetary contexts',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-monetary-')),file=path.join(dir,'state.sqlite');
 const prior=process.env.QBE_LOCAL_POLICY,shop=await createT013Shop(),store=storeModule.openStore(file);
 t.after(async()=>{store.close();await shop.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},policy=path.join(dir,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:file,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('t013'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
 const args={store,scope,target:shop.url,permission,cases:t013Cases(),
  executablePaths:{...(process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}),
   firefox:path.join(dir,'missing-firefox'),webkit:path.join(dir,'missing-webkit')}};
 const review=await prepareFixtureOrder(args);confirmTestFixtureReview(store,scope,review);
 store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer');
 const {audit}=await executeFixtureOrder(args),row=audit.results.find(r=>r.engine==='chromium');
 assert.equal(row.status,'expected');
 assert.deepEqual(row.monetary,{expected:{currency:'EUR',precision:null},ui:{currency:'EUR',precision:null},api:{currency:'EUR',precision:null}});
 const price=row.financial.find(f=>f.field==='price');
 assert.equal(formatMinor(price.expected,price.expectedContext),'EUR 24.00');
 assert.equal(formatMinor(price.api,price.apiContext),'EUR 24.00');
});

test('bilingual printed reports preserve monetary units and the matching evidence image',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-financial-pdf-'));
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(async()=>{await browser.close();fs.rmSync(dir,{recursive:true,force:true});});
 const context=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:640,height:320},deviceScaleFactor:1});await context.route('**/*',r=>r.abort());
 const page=await context.newPage();
 await page.setContent('<html><body style="background:#e8f2ff;color:#12233b"><h1>Controlled cart</h1><p>Total EUR 23.98</p></body></html>');
 const image='data:image/png;base64,'+(await page.screenshot()).toString('base64');
 const runKey='a'.repeat(64),site='Controlled shop';
 const data={client:site,synthetic:true,runKey,coverage:[{identity:'cart:chromium',name:'cart',scope:{id:'cart'},site,project:'chromium',status:'expected'}],
  failures:[],manual:[],history:[{runKey,t:'2026-12-26T12:00:00Z',passed:1,failed:0,skipped:0,flaky:0}],
  observedFindings:[{kind:'automated',title:'Incorrect total',steps:'Open cart and reload',context:'cart · chromium',
   expected:'EUR 24.00',actual:'EUR 23.98',impact:'Displayed total differs',evidenceApproved:true,image,
   translations:{el:{title:'Λανθασμένο σύνολο',steps:'Ανοίξτε το καλάθι και ανανεώστε',context:'cart · chromium',
    expected:'EUR 24,00',actual:'EUR 23,98',impact:'Διαφορά στο εμφανιζόμενο σύνολο'}}}],
  pricing:[{site,id:'cart',project:'chromium',rows:[
   {field:'total',expected:2400,ui:2398,api:2400,expectedContext:{currency:'EUR'},uiContext:{currency:'EUR'},apiContext:{currency:'EUR'}},
   {field:'vat',expected:1234,ui:1234,api:1234,expectedContext:{currency:'KWD'},uiContext:{currency:'KWD'},apiContext:{currency:'USD'}},
   {field:'subtotal',expected:2400,ui:2400,api:2400,expectedContext:{currency:'EUR'},uiContext:{currency:'EUR'},apiContext:{currency:'EUR'}},
   {field:'shipping',expected:2400,ui:2400,api:2400}]}]};
 for(const lang of ['el','en']){
  const html=renderPremium(data,lang);
  assert.match(html,lang==='el'?/EUR 23,98/:/EUR 23.98/);
  assert.match(html,lang==='el'?/KWD 1,234/:/KWD 1.234/);
  assert.match(html,lang==='el'?/2400 μονάδες υποδιαίρεσης/:/2400 minor units/);
  await page.setContent(html,{waitUntil:'load'});
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
  await verifyPremiumPage(page,lang,true);
  assert.equal(await page.locator('#detail figure img').count(),1);
  const vat=await page.locator('#financial tr').filter({hasText:lang==='el'?'cart · ΦΠΑ':'cart · VAT'}).innerText();
  assert.ok(vat.includes(lang==='el'?'ΑΠΟΤΥΧΙΑ':'FAIL'),vat);
  const subtotal=await page.locator('#financial tr').filter({hasText:lang==='el'?'cart · Υποσύνολο':'cart · Subtotal'}).innerText();
  assert.ok(subtotal.includes(lang==='el'?'Ακρίβεια ανεπιβεβαίωτη':'Precision unverified'),subtotal);
  const pdf=path.join(dir,lang+'.pdf');
  await page.pdf({path:pdf,format:'A4',printBackground:true,preferCSSPageSize:true});
  verifyA4Dimensions(execFileSync('pdfinfo',[pdf],{encoding:'utf8'}));
  const text=execFileSync('pdftotext',['-layout',pdf,'-'],{encoding:'utf8'});
  assert.ok(text.includes(lang==='el'?'Λανθασμένο σύνολο':'Incorrect total'));
  assert.ok(text.includes(lang==='el'?'EUR 23,98':'EUR 23.98'));
  assert.ok(text.includes(lang==='el'?'KWD 1,234':'KWD 1.234'));
  assert.match(execFileSync('pdfimages',['-list',pdf],{encoding:'utf8'}),/image\s+640\s+320\b/);
 }
});
