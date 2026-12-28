import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {verifyPremiumPage} from '../dashboard/premium-quality-gate.mjs';
import {renderPremium} from '../dashboard/premium-report.mjs';
import {checkPrintedResults} from './helpers/printed-result-check.mjs';
import resultModule from '../lib/qa-result-model.cjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const sha=value=>createHash('sha256').update(value).digest('hex');
test('legacy dashboard and bilingual PDF retain the same result model and manual scope',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-result-render-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(dir,'dashboard.template.html'));
 const scope={client:'shop',environment:'local',origin:'http://127.0.0.1',id:'cart',variant:'default'};
 const identity=JSON.stringify([scope.client,scope.environment,scope.origin,scope.id,scope.variant,'chromium']);
 const annotation={type:'checkout-scope',description:JSON.stringify(scope)};
 const results={stats:{startTime:'2026-12-26T12:00:00Z',expected:0,unexpected:1,flaky:1,skipped:0},
  suites:[{title:'Shop · cart',specs:[
   {id:'one',title:'Cart',tests:[{projectName:'chromium',status:'unexpected',annotations:[annotation],
    results:[{status:'failed',error:{message:'CART-SUBTOTAL\nReceived: "23.98"'}}]}]},
   {id:'two',title:'Checkout',tests:[{projectName:'chromium',status:'flaky',annotations:[
    {type:'fixture-render-scope',description:JSON.stringify({client:'shop',environment:'fixture',origin:'http://127.0.0.1',id:'checkout',variant:'default'})}],
    results:[{status:'failed',error:{message:'CART-QUANTITY\nReceived: 2'}},{status:'passed'}]}]}
  ]}]};
 const bytes=Buffer.from(JSON.stringify(results)),runKey=sha(bytes);
 fs.writeFileSync(path.join(dir,'results.json'),bytes);
 const notes=path.join(dir,'notes.json');
 fs.writeFileSync(notes,JSON.stringify({version:1,site:'Shop',run:runKey,bugs:[
  {title:'Cart issue',steps:'Open cart',expected:'Correct total',actual:'Wrong total',impact:'Review',
   decision:'confirmed',source:identity}]}));
 const env={...process.env,QA_REPORT_SITE:'Shop',QA_MANUAL_FILE:notes,QA_PREMIUM_REPORT:'1',QA_SYNTHETIC_DEMO:'1'};
 for(const k of Object.keys(env))if((k.startsWith('QA_')&&!['QA_REPORT_SITE','QA_MANUAL_FILE','QA_PREMIUM_REPORT','QA_SYNTHETIC_DEMO','QA_EH_CHROMIUM'].includes(k))||
  k.startsWith('GITHUB_'))delete env[k];
 execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:dir,env,stdio:'pipe'});
 const dashboard=fs.readFileSync(path.join(dir,'docs/index.html'),'utf8');
 const data=JSON.parse(/^const D = (.*);$/m.exec(dashboard)[1]);
 const model=data.resultModel;
 assert.equal(resultModule.assertResultView(model,data.coverage),true);
 assert.equal(model.counts.failed,2);assert.equal(model.counts.passed,1);
 assert.ok(model.entries.some(r=>r.reason==='REPORTED_CART_SUBTOTAL'));
 assert.ok(model.entries.some(r=>r.reason==='REPORTED_CART_QUANTITY'));
 assert.equal(model.findings[0].origin,'manual');assert.ok(model.findings[0].target);
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 try{
  const page=await browser.newPage({javaScriptEnabled:false,serviceWorkers:'block'});
  await page.route('**/*',r=>r.abort());
  for(const lang of ['el','en']){
   const html=fs.readFileSync(path.join(dir,'docs/premium-'+lang+'.html'),'utf8');
   assert.ok(html.includes('name="qa-result-model" content="'+model.digest+'"'));
   await page.setContent(html);
   await verifyPremiumPage(page,lang,true);
   const reasons=await page.locator('#result-reasons').innerText();
   assert.ok(reasons.includes('REPORTED_CART_SUBTOTAL')&&reasons.includes('REPORTED_CART_QUANTITY'));
   const cells=await page.locator('#result-model tbody tr').first().locator('td').allTextContents();
   assert.deepEqual(cells,['legacy','1','2','0','0','0','0']);
   const detailRows=await page.locator('#result-model .result-details tbody tr').evaluateAll(rows=>{
    let id='';const results=[];
    for(const row of rows){
     const cells=[...row.querySelectorAll('td')].map(c=>c.textContent.trim());
     if(row.classList.contains('result-case')){id=cells[0].split(' · ')[1];continue;}
     results.push([id,...cells]);
    }
    return results;
   });
   const status=lang==='el'?{passed:'Επιτυχία',failed:'Αποτυχία',flaky:'Ασταθές',skipped:'Παράλειψη',blocked:'Μπλοκαρισμένο',untested:'Χωρίς δοκιμή'}:
    {passed:'Passed',failed:'Failed',flaky:'Flaky',skipped:'Skipped',blocked:'Blocked',untested:'Untested'};
   const expectedRows=model.entries.map(r=>[r.caseId,String(r.attempt),r.profile,r.source,status[r.status]].join('|')).sort();
   assert.deepEqual(detailRows.map(r=>r.join('|')).sort(),expectedRows);
   const file=path.join(dir,'report-'+lang+'.pdf');
   await page.pdf({path:file,format:'A4',printBackground:true});
   const layout=execFileSync('pdftotext',['-layout',file,'-'],{encoding:'utf8'});
   checkPrintedResults(layout,model,lang);
   const text=layout.replace(/\s+/g,'');
   assert.ok(text.includes(model.digest),'PDF must retain the model digest for '+lang);
   const raw=execFileSync('pdftotext',['-raw',file,'-'],{encoding:'utf8'}).replace(/\s+/g,'');
   assert.ok(raw.includes('REPORTED_CART_SUBTOTAL')&&raw.includes('REPORTED_CART_QUANTITY'),
    'Printed causes missing for '+lang+' '+raw.slice(-2500));
   for(const id of new Set(model.entries.map(r=>r.caseId)))
    assert.ok(text.includes(id),'PDF must retain the full case ID '+id+' in '+lang);
   assert.match(layout,/^\s*legacy\s+1\s+2\s+0\s+0\s+0\s+0\s*$/m,'PDF counts must match the model for '+lang);
  }
 }finally{await browser.close();}
});

test('bilingual case details preserve source profile and attempt identities',{timeout:120000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-result-details-'));
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(async()=>{await browser.close();fs.rmSync(dir,{recursive:true,force:true});});
 const page=await browser.newPage({offline:true,serviceWorkers:'block'});
 await page.route('**/*',route=>route.abort());
 const chrome={caseId:'cart-total',attempt:1,profile:'chromium',source:'browser'};
 const firefox={...chrome,profile:'firefox'},api={...chrome,source:'api'},otherApi={...firefox,source:'api'};
 const manual={caseId:'charter-cart',attempt:2,profile:'operator-reported',source:'manual'};
 const planner={caseId:'QCA-CART-001',attempt:1,profile:'discovery',source:'planner'};
 const model=resultModule.buildResultModel({scopeDigest:'a'.repeat(64),plan:[chrome,firefox,api,otherApi,manual,planner],
  observations:[{...chrome,status:'passed'},{...firefox,status:'failed'},{...api,status:'failed'},
   {...manual,status:'blocked',reason:'OPERATOR_REPORTED_UNVERIFIED'},{...planner,status:'blocked',reason:'PLANNER_REVIEW_REQUIRED'}],
  findings:[{id:'b'.repeat(64),origin:'api',decision:'confirmed',target:api}]});
 const site='Controlled shop',runKey='c'.repeat(64);
 const coverage=[chrome,firefox].map(ref=>({identity:ref.profile+':cart-total',name:'cart-total',scope:{id:'cart-total'},
  site,project:ref.profile,status:'unexpected',resultRefs:[ref]}));
 const failures=coverage.map(r=>({identity:r.identity,status:r.status,error:'Controlled failure'}));
 const data={client:site,synthetic:true,runKey,resultModel:model,coverage,failures,manual:[],
  history:[{runKey,t:'2026-12-26T12:00:00Z',passed:0,failed:2,skipped:0,flaky:0}]};
 for(const lang of ['el','en']){
  await page.setContent(renderPremium(data,lang));
  await verifyPremiumPage(page,lang,true);
  const rows=await page.locator('#result-model .result-details tbody tr').evaluateAll(elements=>{
   let id='';const out=[];
   for(const row of elements){
    const cells=[...row.querySelectorAll('td')].map(c=>c.textContent.trim());
    if(row.classList.contains('result-case')){id=cells[0].split(' · ')[1];continue;}
    out.push([id,...cells]);
   }
   return out;
  });
  const labels=lang==='el'?{passed:'Επιτυχία',failed:'Αποτυχία',flaky:'Ασταθές',skipped:'Παράλειψη',blocked:'Μπλοκαρισμένο',untested:'Χωρίς δοκιμή'}:
   {passed:'Passed',failed:'Failed',flaky:'Flaky',skipped:'Skipped',blocked:'Blocked',untested:'Untested'};
  assert.deepEqual(rows.map(r=>r.join('|')).sort(),
   model.entries.map(r=>[r.caseId,r.attempt,r.profile,r.source,labels[r.status]].join('|')).sort());
  const pdf=path.join(dir,lang+'.pdf');
  await page.pdf({path:pdf,format:'A4',printBackground:true,preferCSSPageSize:true});
  const raw=execFileSync('pdftotext',['-layout',pdf,'-'],{encoding:'utf8'});
  checkPrintedResults(raw,model,lang);
  const text=raw.replace(/\s+/g,'');
  for(const entry of model.entries)for(const value of [entry.caseId,entry.profile,entry.source])
   assert.ok(text.includes(value),'Missing printed '+value+' in '+lang);
 }
});
