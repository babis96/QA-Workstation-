import {createHash} from 'node:crypto';
import {verifyPrintedCaptures} from './helpers/pdf-capture-check.mjs';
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
 const captureBytes=await page.screenshot();
 const captureHash=createHash('sha256').update(captureBytes).digest('hex');
 fs.writeFileSync(path.join(dir,'evidence-'+captureHash+'.png'),captureBytes);
 const provenance=[{sha256:captureHash,size:captureBytes.length}];
 const image='data:image/png;base64,'+captureBytes.toString('base64');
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
  const options={pdf,directory:dir,provenance,executablePath:process.env.QA_EH_CHROMIUM};
  assert.equal((await verifyPrintedCaptures(options)).length,1);
  const tampered=Buffer.from(captureBytes);tampered[tampered.length-1]^=1;
  fs.writeFileSync(path.join(dir,'evidence-'+captureHash+'.png'),tampered);
  await assert.rejects(verifyPrintedCaptures(options),/CAPTURE_HASH_MISMATCH/);
  fs.writeFileSync(path.join(dir,'evidence-'+captureHash+'.png'),captureBytes);
  await page.setContent('<html><body style="background:#000;color:#fff"><h1>Different image</h1></body></html>');
  const other=await page.screenshot(),otherHash=createHash('sha256').update(other).digest('hex');
  fs.writeFileSync(path.join(dir,'evidence-'+otherHash+'.png'),other);
  await assert.rejects(verifyPrintedCaptures({...options,provenance:[{sha256:otherHash,size:other.length}]}),/PRINTED_CAPTURE_MISMATCH/);
 }
});

test('bilingual report variants retain evidence and monetary states in physical PDFs',{timeout:180000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-report-variants-'));
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(async()=>{await browser.close();fs.rmSync(dir,{recursive:true,force:true});});
 const context=await browser.newContext({offline:true,serviceWorkers:'block',viewport:{width:640,height:320},deviceScaleFactor:1});
 await context.route('**/*',route=>route.abort());
 const page=await context.newPage();
 await page.setContent('<html><body style="background:#e8f2ff;color:#12233b"><h1>Controlled cart</h1><p>Total EUR 23.98</p></body></html>');
 const image='data:image/png;base64,'+(await page.screenshot()).toString('base64');
 const site='Controlled shop',runKey='b'.repeat(64);
 for(const [variant,size] of [['empty',0],['large',36],['mixed',4],['incomplete',2]]){
  const coverage=Array.from({length:size},(_,i)=>{
   const id='CASE-'+String(i+1).padStart(3,'0');
   const status=variant==='incomplete'?'skipped':i%4===0?'unexpected':i%4===1?'flaky':i%4===2?'expected':'skipped';
   return {identity:id,name:id,scope:{id,subtotal:'24.00',currency:'EUR'},site,project:i%2?'firefox':'chromium',status,attempts:status==='skipped'?0:status==='flaky'?2:1};
  });
  const failures=coverage.filter(c=>['unexpected','flaky'].includes(c.status)).map(c=>({
   identity:c.identity,status:c.status,error:'CART-SUBTOTAL\nReceived: "23.98"'
  }));
  const observedFindings=variant==='large'||variant==='mixed'?[{
   kind:'automated',title:'EVIDENCE-MARKER',steps:'Open cart',context:'Controlled cart',
   expected:'EUR 24.00',actual:'EUR 23.98',impact:'Displayed total differs',evidenceApproved:true,image
  }]:[];
  const pricing=variant==='empty'?[]:[{site,id:'cart',project:'chromium',rows:[
   {field:'total',expected:2400,ui:variant==='incomplete'?null:2398,api:2400,
    expectedContext:{currency:'EUR',precision:2},uiContext:{currency:'EUR',precision:2},apiContext:{currency:'EUR',precision:2}},
   {field:'vat',expected:null,ui:null,api:null,currency:'EUR',precision:2}
  ]}];
  const history=[{runKey,t:'2026-12-26T12:00:00Z',
   passed:coverage.filter(c=>c.status==='expected').length,failed:coverage.filter(c=>c.status==='unexpected').length,
   skipped:coverage.filter(c=>c.status==='skipped').length,flaky:coverage.filter(c=>c.status==='flaky').length}];
  const data={client:site,synthetic:true,runKey,coverage,failures,manual:[],observedFindings,pricing,history};
  for(const lang of ['el','en']){
   const html=renderPremium(data,lang);
   await page.setContent(html,{waitUntil:'load'});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
   await verifyPremiumPage(page,lang,true);
   assert.equal(await page.locator('#detail figure img').count(),observedFindings.length);
   if(size){
    const total=await page.locator('#financial tr').filter({hasText:lang==='el'?'cart · Σύνολο παραγγελίας':'cart · Order total'}).locator('td').allTextContents();
    const expected=lang==='el'?'EUR 24,00':'EUR 24.00';
    const ui=variant==='incomplete'?'—':lang==='el'?'EUR 23,98':'EUR 23.98';
    const status=variant==='incomplete'?(lang==='el'?'ΔΕΝ ΕΛΕΓΧΘΗΚΕ':'NOT TESTED'):(lang==='el'?'ΑΠΟΤΥΧΙΑ':'FAIL');
    assert.deepEqual(total.slice(2),[expected,ui,expected,status],variant+' '+lang+' monetary row');
   }
   const pdf=path.join(dir,variant+'-'+lang+'.pdf');
   await page.pdf({path:pdf,format:'A4',printBackground:true,preferCSSPageSize:true});
   const info=execFileSync('pdfinfo',[pdf],{encoding:'utf8'});
   verifyA4Dimensions(info);
   const pages=Number(/^Pages:\s+(\d+)/m.exec(info)?.[1]);
   
   const text=execFileSync('pdftotext',['-layout',pdf,'-'],{encoding:'utf8'});
   assert.ok(pages>=8,variant+' missing pages '+pages+' '+lang+' '+text.slice(0,200));
   const physical=text.split('\f').filter(p=>p.trim());
   assert.equal(physical.length,pages,variant+' page count');
   assert.ok(physical.every(p=>p.trim().length>=100),variant+' '+lang+' sparse page '+JSON.stringify(physical.map((p,i)=>[i+1,p.trim().length,p.trim().slice(0,120)]).filter(x=>x[1]<100)));
   assert.ok(text.includes('SYNTHETIC DEMO'),variant+' '+lang);
   for(const c of coverage)assert.ok(text.includes(c.name),variant+' missing '+c.name);
   if(observedFindings.length){
    assert.ok(text.includes('EVIDENCE-MARKER'),variant+' missing finding');
    assert.match(execFileSync('pdfimages',['-list',pdf],{encoding:'utf8'}),/image\s+640\s+320\b/);
    assert.ok(text.includes(lang==='el'?'EUR 23,98':'EUR 23.98'),variant+' missing UI amount');
    const amount=lang==='el'?'EUR 24,00':'EUR 24.00';
    assert.ok(text.split(amount).length>=3,variant+' expected and API amounts missing');
   }
   if(variant==='incomplete'){
    const row=await page.locator('#financial tr').filter({hasText:lang==='el'?'cart · Σύνολο παραγγελίας':'cart · Order total'}).innerText();
    assert.ok(row.includes(lang==='el'?'ΔΕΝ ΕΛΕΓΧΘΗΚΕ':'NOT TESTED'),row);
   }
  }
 }
});
