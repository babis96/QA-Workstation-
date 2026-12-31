import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {renderLocalizedPremium as renderPremium} from '../dashboard/render-localized-premium.mjs';
import {buildReportIntelligence} from '../dashboard/report-intelligence.mjs';
import {verifyA4Dimensions} from './check-premium-pdf.mjs';
import {preparePrivateFixtureExport,publishPrivateFixtureExport} from '../lib/private-fixture-export.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const scenarios=['healthy','variant','subtotal','entry','empty','blocked','excluded','fx-currency'];
const profiles=['desktop','Firefox','WebKit','mobile'];
const failureMap={variant:['CART-VARIANT','S'],subtotal:['CART-SUBTOTAL','23.98'],entry:['CHECKOUT-ENTRY',null],empty:['CART-SKU',''],'fx-currency':['CART-CURRENCY','USD']};
const pixel='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jf5sAAAAASUVORK5CYII=';
// Synthetic input, not a real customer and not claimed to be a browser capture.
function fixture(){
 const site='Checkout Demo';
 const stats={startTime:'2026-12-25T21:27:00Z',expected:0,unexpected:0,skipped:0,flaky:0};
 const specs=scenarios.map(id=>({title:id,tests:profiles.map(projectName=>{
   const scope={client:'synthetic-demo',environment:'fixture',origin:'http://127.0.0.1',id,revision:'v2',sku:'T42',variant:'M',quantity:2,subtotal:'24.00',currency:'EUR'};
   const skipped=['blocked','excluded'].includes(id);
   const failing=Boolean(failureMap[id])&&(id!=='fx-currency'||projectName==='Firefox');
   const status=skipped?'skipped':failing?'unexpected':'expected';
   ++stats[status];
   const error=failing?{message:'Error: '+failureMap[id][0]+' assertion\n'+(failureMap[id][1]===null?'Locator not visible':'Received string: '+JSON.stringify(failureMap[id][1]))+'\nCall log: PRIVATE_LOG_MARKER\nAuthorization: Bearer CANARY_119'}:undefined;
   const annotations=[{type:'checkout-scope',description:JSON.stringify(scope)}];
   if(skipped)annotations.push({type:'skip',description:id==='blocked'?'BLOCKED':'OUT-OF-SCOPE'});
   return {projectName,status,annotations,results:[{status:skipped?'skipped':failing?'failed':'passed',error}]};
 })}));
 const raw={stats,suites:[{title:site,specs}]};
 const bytes=JSON.stringify(raw);
 const runKey=sha(bytes);
 const coverage=specs.flatMap(sp=>sp.tests.map(t=>{
   const scope=JSON.parse(t.annotations[0].description);
   return {scope,identity:JSON.stringify([scope.client,scope.environment,scope.origin,scope.id,scope.variant,t.projectName]),site,project:t.projectName,name:site+' › '+sp.title+' ('+t.projectName+')',status:t.status,reason:t.annotations[1]?.description,attempts:1};
 }));
 const failures=coverage.filter(c=>c.status==='unexpected').map(c=>({name:c.name,identity:c.identity,status:c.status,error:'Error: '+failureMap[c.scope.id][0]+' assertion\n'+(failureMap[c.scope.id][1]===null?'Locator not visible':'Received string: '+JSON.stringify(failureMap[c.scope.id][1]))+'\nCall log: PRIVATE_LOG_MARKER\nAuthorization: Bearer CANARY_119'}));
 const manual=[{title:'Wrong size in cart',context:'Cart page on Chromium',steps:'Search T42, select M, add to cart',expected:'Cart shows size M',actual:'Cart shows size S',impact:'Buyer receives the wrong size',source:coverage.find(c=>c.scope.id==='variant'&&c.project==='desktop').identity,decision:'confirmed',sourceLanguage:'en',translations:{el:{title:'Λανθασμένο μέγεθος στο καλάθι',context:'Σελίδα καλαθιού στο Chromium',steps:'Αναζήτηση του T42, επιλογή M και προσθήκη στο καλάθι',expected:'Το καλάθι εμφανίζει μέγεθος M',actual:'Το καλάθι εμφανίζει μέγεθος S',impact:'Ο αγοραστής μπορεί να παραλάβει λάθος μέγεθος'}},image:pixel,evidenceApproved:true}];
 return {raw,bytes,data:{client:site,synthetic:true,runKey,coverage,failures,manual,pricing:[],history:[{runKey,t:stats.startTime,passed:stats.expected,failed:stats.unexpected,skipped:stats.skipped,flaky:stats.flaky,warns:0}]}};
}
test('V4 matches fixture counts, linked finding and exact amounts in EL/EN',()=>{
 const {data}=fixture();
 assert.deepEqual([data.history[0].passed,data.history[0].failed,data.history[0].skipped],[7,17,8]);
 for(const lang of ['en','el']){
  const html=renderPremium(data,lang);
  assert.match(html,new RegExp('<html lang="'+lang+'"'));
  assert.equal((html.match(/class="premium-page(?: premium-cover)?"/g)||[]).length,17);
  assert.equal((html.match(/class="page-group"/g)||[]).length,8);
  assert.equal((html.match(/<img /g)||[]).length,1);
  for(const s of ['29%','75%','CART-VARIANT','M-001','E-001','-0.02','23.98','24.00','USD','EUR','SYNTHETIC DEMO'])assert.ok(html.includes(s),s);
  assert.doesNotMatch(html,/PRIVATE_LOG_MARKER|Call log:|EVIDENCE IMAGE SLOT|DESIGN SPECIFICATION/);
  assert.match(html,lang==='el'?/Εκτελεστική σύνοψη/:/Executive summary/);
  assert.match(html,lang==='el'?/Λανθασμένο μέγεθος στο καλάθι/:/Wrong size in cart/);
  assert.match(html,lang==='el'?/25 Δεκεμβρίου 2026 · 21:27 UTC/:/25 December 2026 · 21:27 UTC/);
  assert.match(html,/Immediate next actions|Άμεσες επόμενες ενέργειες/);
  assert.match(html,/Severity not assessed|Σοβαρότητα χωρίς αξιολόγηση/);
  assert.match(html,/Groups combine failing cases with the same check|Οι ομάδες συνδυάζουν αποτυχίες του ίδιου ελέγχου/);
  assert.ok(html.includes(lang==='en'?'Chromium desktop, Firefox, WebKit, Chromium Pixel 7 (emulated)':'Chromium desktop, Firefox, WebKit, Chromium Pixel 7 (εξομοίωση)'));
  if(lang==='el')for(const phrase of ['Wrong size in cart','Cart shows size M','Cart shows size S','Buyer receives the wrong size'])assert.doesNotMatch(html,new RegExp(phrase));
  const intelligence=buildReportIntelligence(data,lang);
  assert.equal(intelligence.groups.length,5);
  assert.equal(intelligence.groups.find(g=>g.code==='CART-CURRENCY').profiles.length,1);
  assert.equal(intelligence.groups.find(g=>g.code==='CHECKOUT-ENTRY').cases.length,4);
 }
});
test('real dashboard entrypoint renders both languages and keeps technical evidence separate',()=>{
 const {bytes,data}=fixture();
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-premium-v4-'));
 try{
  fs.writeFileSync(path.join(dir,'results.json'),bytes);
  fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(dir,'dashboard.template.html'));
  const notes=path.join(dir,'notes.json');
  fs.writeFileSync(notes,JSON.stringify({version:1,site:data.client,run:data.runKey,bugs:data.manual}));
  execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:dir,env:{...process.env,QA_PREMIUM_REPORT:'1',QA_SYNTHETIC_DEMO:'1',QA_REPORT_SITE:data.client,QA_MANUAL_FILE:notes,GITHUB_OUTPUT:''}});
  for(const lang of ['en','el']){
   const html=fs.readFileSync(path.join(dir,'docs','premium-'+lang+'.html'),'utf8');
   assert.doesNotMatch(html,/CANARY_119/);assert.match(html,/29%/);assert.match(html,/-0\.02/);assert.doesNotMatch(html,/PRIVATE_LOG_MARKER/);
   assert.match(html,lang==='el'?/Λανθασμένο μέγεθος στο καλάθι/:/Wrong size in cart/);
   assert.match(html,lang==='el'?/25 Δεκεμβρίου 2026 · 21:27 UTC/:/25 December 2026 · 21:27 UTC/);
  }
  const raw=JSON.parse(fs.readFileSync(path.join(dir,'docs','premium-technical-evidence.json')));
  assert.ok(bytes.includes('CANARY_119'));
  assert.doesNotMatch(JSON.stringify(raw),/CANARY_119/);
  assert.doesNotMatch(fs.readFileSync(path.join(dir,'docs/index.html'),'utf8'),/CANARY_119/);
  assert.equal(raw.runKey,data.runKey);assert.equal(raw.failures.length,17);assert.equal(raw.coverage.length,32);assert.match(raw.failures[0].error,/PRIVATE_LOG_MARKER/);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
test('larger manual finding sets render completely without fixed-page assumptions',()=>{
 const {data}=fixture(),base=data.manual[0];
 data.manual=Array.from({length:12},(_,i)=>({...base,title:'Synthetic audit finding '+String(i+1).padStart(2,'0'),source:undefined,image:undefined,evidenceApproved:false,translations:undefined}));
 for(const lang of ['en','el']){
  const html=renderPremium(data,lang);
  assert.equal((html.match(/class="finding"/g)||[]).length,12+buildReportIntelligence(data,lang).groups.length);
  for(let i=1;i<=12;i++)assert.ok(html.includes('Synthetic audit finding '+String(i).padStart(2,'0')));
 }
});
test('foreign client, wrong run, duplicate coverage and inconsistent counts fail closed',()=>{
 for(const patch of [
  d=>d.coverage[0].site='Foreign',
  d=>d.history[0].runKey='wrong',
  d=>d.coverage.push(d.coverage[0]),
  d=>d.history[0].passed++,
  d=>d.manual[0].source='foreign-evidence',
  d=>d.failures.push(d.failures[0]),
  d=>d.pricing=[{site:'Foreign',rows:[]}],
 ]){
  const {data}=fixture();patch(data);assert.throws(()=>renderPremium(data,'en'));
 }
});
test('user content is escaped, original language preserved and unapproved evidence omitted',()=>{
 const {data}=fixture();
 data.manual[0].title='Δικό μου <script>alert(1)</script>';
 data.manual[0].evidenceApproved=false;
 const html=renderPremium(data,'en');
 assert.match(html,/Δικό μου &lt;script&gt;alert\(1\)&lt;\/script&gt;/);
 assert.doesNotMatch(html,/<script>|<img /);
});
test('empty scope has no invented GO recommendation, score or failure group',()=>{
 const {data}=fixture();data.coverage=[];data.failures=[];data.manual=[];
 Object.assign(data.history[0],{passed:0,failed:0,skipped:0,flaky:0});
 for(const lang of ['en','el']){
  const html=renderPremium(data,lang);
  assert.doesNotMatch(html,/29%|75%|Wrong size in cart|<strong>NO-GO<\/strong>/);
  assert.match(html,lang==='en'?/REVIEW REQUIRED/:/ΑΠΑΙΤΕΙΤΑΙ ΕΛΕΓΧΟΣ/);
 }
});
test('actual pricing evidence remains reflected; no false NOT TESTED for a measured field',()=>{
 const {data}=fixture();
 data.pricing=[{site:data.client,id:'tax-case',project:'desktop',rows:[{field:'vat',expected:200,ui:200,api:199,currency:'EUR',precision:2}]}];
 const html=renderPremium(data,'en');
 assert.match(html,/tax-case · VAT/);
 assert.match(html,/EUR 2\.00<\/td><td class="num ">EUR 2\.00<\/td><td class="num ">EUR 1\.99/);
 assert.doesNotMatch(html,/<td class="">VAT<\/td>/);
});

test('A4 gate accepts Chromium actual 594.96 × 841.92 points, rejects Letter and landscape',()=>{
 verifyA4Dimensions('Page size:       594.96 x 841.92 pts (A4)');
 verifyA4Dimensions('Page size:       595.28 x 841.89 pts (A4)');
 assert.throws(()=>verifyA4Dimensions('Page size:       612 x 792 pts (letter)'));
 assert.throws(()=>verifyA4Dimensions('Page size:       841.89 x 595.28 pts (A4)'));
 assert.throws(()=>verifyA4Dimensions('Pages:           9'));
});
test('actual Playwright visibility failure is rendered as recorded, not invented',()=>{
 const {data}=fixture();
 const failure=data.failures.find(f=>f.error.includes('CHECKOUT-ENTRY'));
 failure.error='Error: CHECKOUT-ENTRY · λείπει η είσοδος checkout\nExpected: visible\nReceived: hidden\nCall log: PRIVATE_LOG_MARKER';
 const group=buildReportIntelligence(data,'en').groups.find(g=>g.code==='CHECKOUT-ENTRY');
 assert.ok(group.cases.some(c=>c.actual==='Hidden'));
 assert.ok(group.cases.some(c=>c.actual==='Visibility not confirmed'));
 assert.doesNotMatch(renderPremium(data,'en'),/PRIVATE_LOG_MARKER/);
});

if(process.env.PHASE_PDF_DIR)test('isolated EL/EN premium PDFs pass physical and visual checks',async t=>{
 const {chromium}=await import('playwright');
 const output=preparePrivateFixtureExport(process.env.PHASE_PDF_DIR,['premium-el.pdf','premium-en.pdf','el','en']);
 const {checkPremiumPdf}=await import('./check-premium-pdf.mjs');
 const {data,bytes}=fixture(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-premium-v4-pdf-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const docs=path.join(dir,'docs');
 fs.mkdirSync(docs,{recursive:true,mode:0o700});
 fs.writeFileSync(path.join(dir,'results.json'),bytes,{mode:0o600});
 fs.writeFileSync(path.join(docs,'index.html'),'<!doctype html><html><body><main id="app" data-ready="true">Synthetic report ready</main></body></html>');
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:640,height:320},offline:true});
  await page.setContent('<!doctype html><html><head><style>*{box-sizing:border-box}body{margin:0;width:640px;height:320px;font:14px Arial,sans-serif;background:#f3f5f8;color:#182538}.shopbar{height:42px;background:#0b1f3a;color:white;padding:13px 22px;font-weight:bold;letter-spacing:1px}.content{display:grid;grid-template-columns:220px 1fr;gap:18px;padding:18px}.product{height:170px;background:linear-gradient(145deg,#d9e3ed,#fbfdff);border-radius:8px;display:grid;place-items:center;color:#0b1f3a}.shirt{width:80px;height:105px;background:#54718f;clip-path:polygon(25% 0,40% 8%,60% 8%,75% 0,100% 20%,85% 40%,76% 32%,76% 100%,24% 100%,24% 32%,15% 40%,0 20%)}.panel{background:white;border:1px solid #d9dde3;border-radius:8px;padding:14px}.row{display:flex;justify-content:space-between;margin:9px 0}.bad{color:#b42318;background:#fbeceb;padding:4px 8px;border-radius:4px;font-weight:bold}.ok{color:#1e7b4f}.btn{background:#0b1f3a;color:white;padding:8px;text-align:center;border-radius:4px;margin-top:12px}</style></head><body><header class="shopbar">NORTHSTAR · CHECKOUT DEMO</header><main class="content"><section class="product"><div class="shirt"></div></section><section class="panel"><b>Everyday T-shirt · T42</b><div class="row"><span>Selected size</span><strong class="ok">M</strong></div><div class="row"><span>Cart size</span><strong class="bad">S · mismatch</strong></div><hr><div class="row"><span>Quantity</span><strong>2</strong></div><div class="row"><span>Subtotal</span><strong>€48.00</strong></div><div class="btn">Continue to checkout</div></section></main></body></html>');
  Object.assign(data.manual[0],{image:'data:image/png;base64,'+(await page.screenshot()).toString('base64')});
 }finally{await browser.close()}
 for(const lang of ['el','en'])fs.writeFileSync(path.join(docs,'premium-'+lang+'.html'),renderPremium(data,lang));
 execFileSync(process.execPath,[path.join(root,'report-pdf.mjs')],{cwd:dir,env:{...process.env,QA_REPORT_SITE:data.client,QA_PREMIUM_REPORT:'1',QA_SYNTHETIC_DEMO:'1'}});
 const pdfs={},visuals={};
 for(const lang of ['el','en']){
  const pdf=path.join(docs,'premium-'+lang+'.pdf');
  visuals[lang]=path.join(dir,lang);
  checkPremiumPdf(pdf,lang,{visualDirectory:visuals[lang],maxPages:8+Math.ceil(data.coverage.length/10)+data.manual.length});
  assert.doesNotMatch(execFileSync('pdftotext',[pdf,'-'],{encoding:'utf8'}),/CANARY_119/);
  pdfs['premium-'+lang+'.pdf']=fs.readFileSync(pdf);
 }
 publishPrivateFixtureExport(output,pdfs,visuals);
});
