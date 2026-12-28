import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
const scope={client:'fixture',environment:'local',origin:'http://localhost',id:'checkout',variant:'default'};
const id=JSON.stringify([...Object.values(scope),'chromium']);
const req={id,project:'chromium'};
function run(t,{evidence=false,evidenceForeign=false,financial=false,foreign=false,approved=true,change={},requirements=[req],tests=[{status:'expected',results:[{status:'passed'}]}]}={}){
 const dir=mkdtempSync(join(tmpdir(),'qa-dashboard-'));
 t.after(()=>rmSync(dir,{recursive:true,force:true}));
 const results=JSON.stringify({stats:{startTime:'2026-01-01T00:00:00Z',expected:tests.filter(x=>x.status==='expected').length,unexpected:tests.filter(x=>x.status==='unexpected').length,flaky:tests.filter(x=>x.status==='flaky').length,skipped:tests.filter(x=>x.status==='skipped').length},suites:[{title:'Fixture',specs:[{title:'checkout',tests:tests.map(x=>({...x,projectName:x.projectName??'chromium',annotations:[{type:'checkout-scope',description:JSON.stringify(scope)}]}))}]}]});
 writeFileSync(join(dir,'results.json'),results,{mode:0o600});
 writeFileSync(join(dir,'dashboard.template.html'),readFileSync(join(root,'dashboard.template.html')));
 const env={...process.env,QA_REPORT_SITE:'Fixture',QA_SYNTHETIC_DEMO:'1'};
 for(const k of ['QA_APPROVED_COVERAGE_FILE','QA_MANUAL_FILE','GITHUB_OUTPUT'])delete env[k];
 if(approved){env.QA_APPROVED_COVERAGE_FILE=join(dir,'approved.json');writeFileSync(env.QA_APPROVED_COVERAGE_FILE,JSON.stringify({site:'Fixture',runKey:createHash('sha256').update(results).digest('hex'),requirements,...change}));}
 delete env.QA_FINANCIAL_FILE;
 if(financial){env.QA_FINANCIAL_FILE=join(dir,'financial.json');const expected={currency:'EUR',precision:2,subtotalMinor:4999,discountMinor:0,shippingMinor:500,taxMinor:0,totalMinor:5499};const observation=join(dir,'observation.json');writeFileSync(observation,JSON.stringify({site:foreign?'Other':'Fixture',runKey:createHash('sha256').update(results).digest('hex'),rules:{currency:'EUR',precision:2,lines:[{unitMinor:4999,quantity:1}],shippingMinor:500},ui:{...expected,totalMinor:5500},api:expected}),{mode:0o600});const exporter=spawnSync(process.execPath,[join(root,'scripts/competitive-financial-runner.mjs'),join(dir,'results.json'),observation],{cwd:dir,env,encoding:'utf8'});if(exporter.status!==0)return {p:exporter,exists:false};}
 delete env.QA_EVIDENCE_FILE;
 if(evidence){env.QA_EVIDENCE_FILE=join(dir,'evidence.json');writeFileSync(env.QA_EVIDENCE_FILE,JSON.stringify({version:1,site:evidenceForeign?'Other':'Fixture',runKey:createHash('sha256').update(results).digest('hex'),items:[{id:'e1',findingId:id,kind:'screenshot',sha256:'a'.repeat(64),size:123,exportStatus:'private-review-required',body:'INJECTED_PRIVATE_SECRET',path:'/private/INJECTED_PRIVATE_SECRET'}]}));}
 const p=spawnSync(process.execPath,[join(root,'dashboard.mjs')],{cwd:dir,env,encoding:'utf8'});
 const output=join(dir,'docs/index.html');
 return {dir,env,output,p,exists:existsSync(output),data:()=>JSON.parse(readFileSync(output,'utf8').match(/const D = (.*);/)[1])};
}
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
for (const approved of [true,false]) {
 test('Chromium renders '+(approved?'approved coverage':'unavailable coverage'),async t=>{
  const r=run(t,{approved,requirements:[req,{id:'missing',project:'firefox'}]});
  assert.equal(r.p.status,0,r.p.stderr);
  const browser=await chromium.launch();
  try {
   const context=await browser.newContext({serviceWorkers:'block'});
   await context.route('**/*',route=>route.request().url().startsWith('file:')?route.continue():route.abort());
   const page=await context.newPage();
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(pathToFileURL(r.output).href);
   await page.locator('#app[data-ready=true]').waitFor({timeout:5000});
   const panel=page.locator('#app > section').filter({hasText:/Εγκεκριμέν[οη]/}).first();
   assert.equal(await panel.textContent(),approved?'Εγκεκριμένο πεδίο αγοράς: 2 | Εκτελέστηκαν: 50.0% | Επιτυχίες: 1 | Αποτυχίες: 0 | Αποκλεισμένα: 0 | Παραλείψεις: 0 | Αδοκίμαστα: 1':'Εγκεκριμένη κάλυψη αγοράς: μη διαθέσιμη');
   assert.equal(await panel.isVisible(),true);
   assert.deepEqual(errors,[]);
  } finally {await browser.close();}
 });
}

import {financialEvidence} from '../lib/competitive-finance.mjs';
test('financial report rejects foreign site',t=>{
 const r=run(t,{financial:true,foreign:true});
 assert.notEqual(r.p.status,0);assert.match(r.p.stderr,/FINANCIAL_SCOPE_MISMATCH/);assert.equal(r.exists,false);
});
test('financial evidence renders in dashboard and actual PDF',async t=>{
 const r=run(t,{financial:true});assert.equal(r.p.status,0,r.p.stderr);
 const browser=await chromium.launch();
 try{const page=await browser.newPage();await page.goto(pathToFileURL(r.output).href);
 assert.match(await page.locator('#financial-discrepancies').innerText(),/UI Πληρωτέο.*αναμενόμενο 5499.*πραγματικό 5500/);
 }finally{await browser.close();}
 const pdf=spawnSync(process.execPath,[join(root,'report-pdf.mjs')],{cwd:r.dir,env:r.env,encoding:'utf8',timeout:60000});
 assert.equal(pdf.status,0,pdf.stderr);
 assert.equal(readFileSync(join(r.dir,'docs/report.pdf')).subarray(0,5).toString(),'%PDF-');
 const extracted=spawnSync('pdftotext',[join(r.dir,'docs/report.pdf'),'-'],{encoding:'utf8'});
 assert.equal(extracted.status,0,extracted.stderr||String(extracted.error));
 assert.match(extracted.stdout,/UI Πληρωτέο\s*\|\s*αναμενόμενο 5499\s*\|\s*πραγματικό 5500/);
});

test('client-report stages financial PDF and rejects foreign observations without publication',t=>{
 const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);
 const results=join(r.dir,'results.json'),observation=join(r.dir,'observation.json'),policy=join(r.dir,'policy.json'),scopePath=join(r.dir,'scope.json');
 const expected={currency:'EUR',precision:2,subtotalMinor:4999,discountMinor:0,shippingMinor:500,taxMinor:0,totalMinor:5499};
 const data={site:'Fixture',runKey:createHash('sha256').update(readFileSync(results)).digest('hex'),rules:{currency:'EUR',precision:2,lines:[{unitMinor:4999,quantity:1}],shippingMinor:500},ui:{...expected,totalMinor:5500},api:expected};
 writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));
 writeFileSync(policy,JSON.stringify({testScopePath:scopePath,storePath:join(r.dir,'store.sqlite'),scope:{tenantId:'fixture',orderId:'order',runId:'run'},financialObservationPath:observation}));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 for(const foreign of [false,true]){
 writeFileSync(observation,JSON.stringify({...data,site:foreign?'Other':'Fixture'}),{mode:0o600});
 const dest=join(r.dir,foreign?'foreign':'delivery');
 const result=spawnSync(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{env,encoding:'utf8',timeout:120000});
 assert.equal(existsSync(dest),false);
 if(foreign){assert.notEqual(result.status,0);assert.match(result.stderr,/FINANCIAL_SCOPE_MISMATCH/);assert.equal(existsSync(dest+'.pending'),false);continue;}
 assert.equal(result.status,0,result.stderr);
 const pdf=join(dest+'.pending','report.pdf');
 const extracted=spawnSync('pdftotext',[pdf,'-'],{encoding:'utf8'});
 assert.equal(extracted.status,0,extracted.stderr);assert.doesNotMatch(extracted.stdout,/undefined|Approved checkout/);assert.match(extracted.stdout,/Εκτελέστηκαν\s+1\s+από\s+1\s+περιπτώσεις/);assert.match(extracted.stdout,/UI Πληρωτέο\s*\|\s*αναμενόμενο 5499\s*\|\s*πραγματικό 5500/);
 assert.match(readFileSync(join(dest+'.pending','index.html'),'utf8'),/financialDiscrepancies/);
 if(process.env.QA_SYNTHETIC_PDF_ARTIFACT){const target=process.env.QA_SYNTHETIC_PDF_ARTIFACT;writeFileSync(target,readFileSync(pdf),{flag:'wx'});const render=spawnSync('pdftoppm',['-png','-r','110',target,target.replace(/\.pdf$/,'')],{encoding:'utf8'});assert.equal(render.status,0,render.stderr);}
 }
});

test('scoped cross-browser triage renders in Chromium and actual PDF',async t=>{
 const failure={status:'unexpected',results:[{status:'failed',error:{message:'API-VALUE price'}}]};
 const r=run(t,{approved:false,tests:[{...failure,projectName:'chromium'},{...failure,projectName:'firefox'},{...failure,projectName:'webkit',results:[{status:'failed',error:{message:'API-VALUE stock'}}]}]});
 assert.equal(r.p.status,0,r.p.stderr);
 const browser=await chromium.launch();
 try{const context=await browser.newContext({serviceWorkers:'block'});await context.route('**/*',route=>route.request().url().startsWith('file:')?route.continue():route.abort());const page=await context.newPage();await page.goto(pathToFileURL(r.output).href);const panel=page.locator('#offline-triage');assert.equal(await panel.locator('p').count(),2);assert.match(await panel.innerText(),/chromium, firefox/);assert.match(await panel.innerText(),/webkit/);assert.match(await panel.innerText(),/εγκεκριμένη σύμβαση API/);}finally{await browser.close();}
 const pdf=spawnSync(process.execPath,[join(root,'report-pdf.mjs')],{cwd:r.dir,env:r.env,encoding:'utf8',timeout:60000});assert.equal(pdf.status,0,pdf.stderr);
 const source=join(r.dir,'docs/report.pdf');const extracted=spawnSync('pdftotext',[source,'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/chromium,\s*firefox/);assert.match(extracted.stdout,/εγκεκριμένη\s+σύμβαση API/);assert.doesNotMatch(extracted.stdout,/real_bug|approved API contract|Offline triage/);
 if(process.env.QA_SYNTHETIC_PDF_ARTIFACT){const target=process.env.QA_SYNTHETIC_PDF_ARTIFACT.replace(/\.pdf$/,'-triage.pdf');writeFileSync(target,readFileSync(source),{flag:'wx'});const render=spawnSync('pdftoppm',['-png','-r','110',target,target.replace(/\.pdf$/,'')],{encoding:'utf8'});assert.equal(render.status,0,render.stderr);}
});

test('evidence report rejects foreign scope',t=>{const r=run(t,{approved:false,evidence:true,evidenceForeign:true});assert.notEqual(r.p.status,0);assert.match(r.p.stderr,/EVIDENCE_SCOPE_MISMATCH/);assert.equal(r.exists,false);});
test('private evidence metadata reaches real PDF without raw secret',async t=>{
 const r=run(t,{approved:false,evidence:true,tests:[{status:'unexpected',results:[{status:'failed',error:{message:'API-VALUE'}}]}]});assert.equal(r.p.status,0,r.p.stderr);
 assert.doesNotMatch(readFileSync(r.output,'utf8'),/INJECTED_PRIVATE_SECRET/);
 const b=await chromium.launch();try{const p=await b.newPage();await p.goto(pathToFileURL(r.output).href);assert.match(await p.locator('#competitive-evidence').innerText(),/SHA-256/);}finally{await b.close();}
 const pdf=spawnSync(process.execPath,[join(root,'report-pdf.mjs')],{cwd:r.dir,env:r.env,encoding:'utf8',timeout:60000});assert.equal(pdf.status,0,pdf.stderr);
 const extracted=spawnSync('pdftotext',[join(r.dir,'docs/report.pdf'),'-'],{encoding:'utf8'});assert.equal(extracted.status,0);assert.match(extracted.stdout,/SHA-256/);assert.doesNotMatch(extracted.stdout,/INJECTED_PRIVATE_SECRET/);
});

test('client-report stages evidence PDF without private bytes or publication',t=>{
 const r=run(t,{approved:false,tests:[{status:'unexpected',results:[{status:'failed',error:{message:'API-VALUE'}}]}]});assert.equal(r.p.status,0,r.p.stderr);
 const results=join(r.dir,'results.json'),manifest=join(r.dir,'manifest.json'),policy=join(r.dir,'policy.json'),scopePath=join(r.dir,'scope.json');
 const finding=r.data().failures[0];const runKey=createHash('sha256').update(readFileSync(results)).digest('hex');
 const scope={tenantId:'fixture',orderId:'order',runId:'run'},tracePath=join(r.dir,'trace.zip');
 const trace=spawnSync('python3',['-I','-c',
  "import io,sys,zipfile; b=io.BytesIO(); z=zipfile.ZipFile(b,'w'); z.writestr('trace.trace','{\"type\":\"before\",\"value\":\"PRIVATE_SENTINEL_7788\"}\\n'); z.close(); sys.stdout.buffer.write(b.getvalue())"]);
 assert.equal(trace.status,0,trace.stderr?.toString());
 writeFileSync(tracePath,trace.stdout,{mode:0o600});
 const traceHash=createHash('sha256').update(trace.stdout).digest('hex');
 writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));
 writeFileSync(policy,JSON.stringify({testScopePath:scopePath,storePath:join(r.dir,'store.sqlite'),scope,evidenceManifestPath:manifest,tracePaths:{e1:tracePath}}));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 for(const mode of ['valid','foreign','unknown-finding']){
 const site=mode==='foreign'?'Other':'Fixture';
 writeFileSync(manifest,JSON.stringify({version:1,site,runKey,...scope,items:[{...scope,site,runKey,id:'e1',findingId:mode==='unknown-finding'?'unknown':finding.identity||finding.name,kind:'trace',sha256:traceHash,size:trace.stdout.length,exportStatus:'private-review-required',body:'PRIVATE_SENTINEL_7788',path:'/private/PRIVATE_SENTINEL_7788'}]}));
 const dest=join(r.dir,mode);const result=spawnSync(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{env,encoding:'utf8',timeout:120000});
 assert.equal(existsSync(dest),false);
 if(mode!=='valid'){assert.notEqual(result.status,0);assert.match(result.stderr,/EVIDENCE_SCOPE_MISMATCH|INVALID_EVIDENCE_METADATA/);assert.equal(existsSync(dest+'.pending'),false);continue;}
 assert.equal(result.status,0,result.stderr);const html=readFileSync(join(dest+'.pending','index.html'),'utf8');assert.doesNotMatch(html,/PRIVATE_SENTINEL_7788/);
 const pdf=join(dest+'.pending','report.pdf');const extracted=spawnSync('pdftotext',[pdf,'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/SHA-256/);assert.doesNotMatch(extracted.stdout,/PRIVATE_SENTINEL_7788/);
 assert.equal(existsSync(join(dest+'.pending','manifest.json')),false);
 }
});

test('client-report transfers accessibility observations to actual PDF',t=>{
 const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);
 const results=join(r.dir,'results.json'),observation=join(r.dir,'a11y.json'),policy=join(r.dir,'policy.json'),scopePath=join(r.dir,'scope.json');
 const runKey=createHash('sha256').update(readFileSync(results)).digest('hex');
 writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));writeFileSync(policy,JSON.stringify({testScopePath:scopePath,storePath:join(r.dir,'store.sqlite'),scope:{tenantId:'fixture',orderId:'order',runId:'run'},accessibilityObservationPath:observation}));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 for(const foreign of [false,true]){
 writeFileSync(observation,JSON.stringify({site:foreign?'Other':'Fixture',runKey,discovery:{kind:'competitive-discovery-v1',journeyExecution:{functionalChecks:[{id:'checkout',status:'accessibility-audit',audit:{complianceCertified:false,violations:[{id:'label',impact:'serious',count:1}],keyboard:[{status:'failed',actual:'PRIVATE_A11Y_SENTINEL'}]}}]}}}));
 const dest=join(r.dir,foreign?'foreign-a11y':'delivery-a11y');const result=spawnSync(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{env,encoding:'utf8',timeout:120000});assert.equal(existsSync(dest),false);
 if(foreign){assert.notEqual(result.status,0);assert.match(result.stderr,/ACCESSIBILITY_SCOPE_MISMATCH/);assert.equal(existsSync(dest+'.pending'),false);continue;}
 assert.equal(result.status,0,result.stderr);const html=readFileSync(join(dest+'.pending','index.html'),'utf8');assert.doesNotMatch(html,/PRIVATE_A11Y_SENTINEL/);
 const extracted=spawnSync('pdftotext',[join(dest+'.pending','report.pdf'),'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/label\s*\(1\)/);assert.match(extracted.stdout,/WCAG/);assert.doesNotMatch(extracted.stdout,/PRIVATE_A11Y_SENTINEL/);
 }
});

test('live guarded Chromium accessibility runner to client PDF',{timeout:180000},async t=>{
 const {createServer}=await import('node:http');const {execFile}=await import('node:child_process');const {promisify}=await import('node:util');const exec=promisify(execFile);
 const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);
 const hits=[];const server=createServer((req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html');res.end('<html lang="en"><head><title>Fixture</title></head><body><main><h1>Catalog</h1><input id="search" type="search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value"><select id="filter" name="filter"><option value="blue">Blue</option></select><div data-qa-results>blue</div></main><script>document.querySelector("#search").addEventListener("keydown",e=>{if(e.key==="Tab")e.preventDefault()})</script></body></html>');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const origin='http://127.0.0.1:'+server.address().port,policy=join(r.dir,'policy.json'),scopePath=join(r.dir,'scope.json'),observation=join(r.dir,'a11y.json'),results=join(r.dir,'results.json');
 writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));
 writeFileSync(policy,JSON.stringify({testScopePath:scopePath,accessibilityObservationPath:observation,storePath:join(r.dir,'store.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',checks:[{id:'search',path:'/products/search',value:'needle',expectedText:'needle',accessibility:{expectedFocus:['search','filter']}},{id:'filters',path:'/products/filter',value:'blue',expectedText:'blue'},{id:'product',path:'/products/item',expectedText:'blue'}]}}));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 const output=await exec(process.execPath,[join(root,'scripts/discover-site.mjs'),origin,'--competitive-json','--execute-journey','browse'],{cwd:root,env,timeout:60000});
 const discovery=JSON.parse(output.stdout);const audit=discovery.journeyExecution.functionalChecks.find(x=>x.status==='accessibility-audit').audit;assert.ok(audit.violations.some(v=>v.id==='label'));assert.deepEqual(audit.keyboard.map(k=>k.status),['passed','failed']);
 writeFileSync(observation,JSON.stringify({site:'Fixture',runKey:createHash('sha256').update(readFileSync(results)).digest('hex'),discovery}));
 const dest=join(r.dir,'live-delivery');const result=await exec(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{env,timeout:120000});assert.equal(existsSync(dest),false);
 const pdf=join(dest+'.pending','report.pdf');const extracted=spawnSync('pdftotext',[pdf,'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/label/);assert.match(extracted.stdout,/1\/2/);assert.match(extracted.stdout,/WCAG/);assert.ok(hits.every(m=>['GET','HEAD'].includes(m)));
 }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});}
});

test('live reserved Chromium accessibility runner reaches private PDF',{timeout:180000},async t=>{
 const {createServer}=await import('node:http');const {execFile}=await import('node:child_process');const {promisify}=await import('node:util');const exec=promisify(execFile);
 const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);
 const hits=[];const server=createServer((req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html');res.end('<html lang="en"><head><title>Fixture</title></head><body><main><h1>Catalog</h1><input id="search" type="search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value"><select id="filter" name="filter"><option value="blue">Blue</option></select><div data-qa-results>blue</div></main></body></html>');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const origin='http://127.0.0.1:'+server.address().port,policy=join(r.dir,'policy.json'),results=join(r.dir,'results.json'),observation=join(r.dir,'a11y.json'),scopePath=join(r.dir,'scope.json');
 const config={storePath:join(r.dir,'store.sqlite'),scope:{tenantId:'fixture',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',checks:[{id:'search',path:'/products/search',value:'needle',expectedText:'needle',accessibility:{expectedFocus:['search','filter']}},{id:'filters',path:'/products/filter',value:'blue',expectedText:'blue'},{id:'product',path:'/products/item',expectedText:'blue'}]},testScopePath:scopePath,accessibilityObservationPath:observation};
 writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));writeFileSync(policy,JSON.stringify(config));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 const live=await exec(process.execPath,[join(root,'scripts/discover-site.mjs'),origin,'--competitive-json','--execute-journey','browse'],{cwd:root,env,timeout:60000});
 const discovery=JSON.parse(live.stdout);const audit=discovery.journeyExecution.functionalChecks.find(x=>x.status==='accessibility-audit').audit;assert.ok(audit.violations.some(v=>v.id==='label'));assert.ok(hits.every(m=>['GET','HEAD'].includes(m)));
 writeFileSync(observation,JSON.stringify({site:'Fixture',runKey:createHash('sha256').update(readFileSync(results)).digest('hex'),discovery}));
 const dest=join(r.dir,'live-delivery');const result=await exec(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{cwd:root,env,timeout:120000});
 assert.equal(existsSync(dest),false);const html=readFileSync(join(dest+'.pending','index.html'),'utf8');assert.match(html,/competitive-accessibility/);
 const pdf=spawnSync('pdftotext',[join(dest+'.pending','report.pdf'),'-'],{encoding:'utf8'});assert.equal(pdf.status,0,pdf.stderr);assert.match(pdf.stdout,/label\s*\(\d+\)/);assert.match(pdf.stdout,/WCAG/);
 }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});}
});

test('live guarded Chromium performance runner to client PDF',{timeout:180000},async t=>{
 const {createServer}=await import('node:http');const {execFile}=await import('node:child_process');const {promisify}=await import('node:util');const exec=promisify(execFile);
 const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);
 const hits=[];const server=createServer(async(req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html');res.end('<html lang="en"><head><title>Fixture</title></head><body><main><h1>Catalog</h1><input id="search" type="search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value"><select id="filter" name="filter"><option value="blue">Blue</option></select><div data-qa-results>blue</div></main><script>document.querySelector("#search").addEventListener("keydown",e=>{if(e.key==="Tab")e.preventDefault()})</script></body></html>');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const origin='http://127.0.0.1:'+server.address().port,policy=join(r.dir,'policy.json'),scopePath=join(r.dir,'scope.json'),observation=join(r.dir,'a11y.json'),results=join(r.dir,'results.json');
 writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));
 writeFileSync(policy,JSON.stringify({testScopePath:scopePath,performanceObservationPath:observation,storePath:join(r.dir,'store.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',checks:[{id:'search',path:'/products/search',value:'needle',expectedText:'needle',performance:{profile:'slow',samples:3,thresholds:{lcp:10000,cls:1,ttfb:50}}},{id:'filters',path:'/products/filter',value:'blue',expectedText:'blue'},{id:'product',path:'/products/item',expectedText:'blue'}]}}));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 const output=await exec(process.execPath,[join(root,'scripts/discover-site.mjs'),origin,'--competitive-json','--execute-journey','browse'],{cwd:root,env,timeout:60000});
 const discovery=JSON.parse(output.stdout);const lab=discovery.journeyExecution.functionalChecks.find(x=>x.status==='performance-audit').lab;assert.equal(lab.sampleCount,3);assert.equal(lab.fieldData,false);assert.ok(lab.medians.ttfb>100,JSON.stringify(lab));assert.equal(lab.networkScope,'guarded-response-latency; upstream bandwidth not throttled');assert.ok(lab.findings.some(f=>f.metric==='ttfb'));
 writeFileSync(observation,JSON.stringify({site:'Fixture',runKey:createHash('sha256').update(readFileSync(results)).digest('hex'),discovery}));
 const dest=join(r.dir,'live-delivery');const result=await exec(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{env,timeout:120000});assert.equal(existsSync(dest),false);
 const pdf=join(dest+'.pending','report.pdf');const extracted=spawnSync('pdftotext',[pdf,'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/LCP/);assert.match(extracted.stdout,/TTFB/);assert.match(extracted.stdout,/slow/);assert.match(extracted.stdout,/Υπέρβαση ορίου:\s*TTFB/);assert.ok(hits.every(m=>['GET','HEAD'].includes(m)));
 }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});}
});

test('live reserved desktop/mobile visual discrepancies to client PDF',{timeout:180000},async t=>{
 const {createServer}=await import('node:http');const {execFile}=await import('node:child_process');const {promisify}=await import('node:util');const exec=promisify(execFile);
 const {chromium}=await import('playwright');const {devices,captureVisual}=await import('../lib/competitive-visual.mjs');const {installFixtureBrowserGuard}=await import('../lib/qbe-execution-gateway.mjs');const {createRequire}=await import('node:module');const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
 const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);
 let changed=false;const hits=[];const server=createServer((req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html');res.end('<html><body><input id="search" type="search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value"><select id="filter" name="filter"><option value="blue">Blue</option></select><div data-qa-results>blue</div><div style="width:200px;height:100px;background:red;margin-left:'+(changed?100:0)+'px"></div></body></html>');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const origin='http://127.0.0.1:'+server.address().port,policy=join(r.dir,'policy.json'),scopePath=join(r.dir,'scope.json'),observation=join(r.dir,'visual-observation.json'),results=join(r.dir,'results.json'),storePath=join(r.dir,'store.sqlite');
 const checks=[{id:'search',path:'/products/search',value:'needle',expectedText:'needle'},{id:'filters',path:'/products/filter',value:'blue',expectedText:'blue'},{id:'product',path:'/products/item',expectedText:'blue'}];
 const browser=await chromium.launch();
 try{for(const [i,device] of ['desktop','mobile'].entries()){const c=checks[i];const context=await browser.newContext({viewport:devices[device],serviceWorkers:'block'});await installFixtureBrowserGuard(context,origin,{requests:10,bytes:1000000});const page=await context.newPage();await page.goto(origin+c.path);const capture=await captureVisual(page,{device});const imagePath=join(r.dir,'private-'+device+'.png'),baselineManifestPath=join(r.dir,device+'.json');writeFileSync(imagePath,capture.png,{mode:0o600});writeFileSync(baselineManifestPath,JSON.stringify({approved:true,origin,path:c.path,device,tenantId:'tenant',orderId:'order',imagePath,sha256:capture.sha256,masks:[],tolerance:0}));c.visual={device,baselineManifestPath};await context.close();}}finally{await browser.close();}
 changed=true;writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));const config={testScopePath:scopePath,visualObservationPath:observation,storePath,scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',checks}};writeFileSync(policy,JSON.stringify(config));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 const invoke=()=>exec(process.execPath,[join(root,'scripts/discover-site.mjs'),origin,'--competitive-json','--execute-journey','browse'],{cwd:root,env,timeout:60000});
 const discovery=JSON.parse((await invoke()).stdout);const audits=discovery.journeyExecution.functionalChecks.filter(x=>x.status==='visual-audit');assert.equal(audits.length,2);for(const a of audits){assert.equal(a.result.status,'changed');assert.ok(a.result.changedPixels>0);}
 const count=hits.length;await assert.rejects(invoke(),/QBE_RESERVATION_DENIED/);assert.equal(hits.length,count);
 config.scope.runId='foreign-run';config.storePath=join(r.dir,'foreign-test.sqlite');const manifestPath=checks[0].visual.baselineManifestPath;const manifest=JSON.parse(readFileSync(manifestPath,'utf8'));writeFileSync(manifestPath,JSON.stringify({...manifest,tenantId:'foreign'}));writeFileSync(policy,JSON.stringify(config));await assert.rejects(invoke(),/VISUAL_BASELINE_SCOPE_MISMATCH/);
 writeFileSync(observation,JSON.stringify({site:'Fixture',runKey:createHash('sha256').update(readFileSync(results)).digest('hex'),discovery}));const dest=join(r.dir,'visual-delivery');await exec(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{env,timeout:120000});assert.equal(existsSync(dest),false);
 const pdf=spawnSync('pdftotext',[join(dest+'.pending','report.pdf'),'-'],{encoding:'utf8'});assert.equal(pdf.status,0,pdf.stderr);assert.match(pdf.stdout,/desktop/);assert.match(pdf.stdout,/mobile/);assert.match(pdf.stdout,/Οπτική αλλαγή/);assert.doesNotMatch(pdf.stdout,/private-desktop/);assert.ok(hits.every(m=>['GET','HEAD'].includes(m)));
 }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});}
});

test('live reserved localization runner to client PDF',{timeout:180000},async t=>{
 const {createServer}=await import('node:http');const {execFile}=await import('node:child_process');const {promisify}=await import('node:util');const exec=promisify(execFile);
 const r=run(t,{approved:false});assert.equal(r.p.status,0,r.p.stderr);
 const hits=[];const server=createServer((req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html; charset=utf-8');res.end('<html lang="en-US" dir="ltr"><body><input id="search" type="search" oninput="document.querySelector(\'[data-qa-results]\').textContent=this.value"><select id="filter" name="filter"><option value="blue">Blue</option></select><div data-qa-results>blue</div><div id="price">$999</div><div id="label" style="width:10px;white-space:nowrap">LongUnbreakableText</div></body></html>');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const origin='http://127.0.0.1:'+server.address().port,policy=join(r.dir,'policy.json'),scopePath=join(r.dir,'scope.json'),observation=join(r.dir,'localization-observation.json'),results=join(r.dir,'results.json');
 writeFileSync(scopePath,JSON.stringify({site:'Fixture'}));
 writeFileSync(policy,JSON.stringify({testScopePath:scopePath,localizationObservationPath:observation,storePath:join(r.dir,'store.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:20,bytes:1000000,active:1},browseOracle:{origin,platform:'generic',checks:[{id:'search',path:'/products/search',value:'needle',expectedText:'needle',localization:{locale:'ar-SA',direction:'rtl',prices:[{selector:'#price',minor:1234,currency:'SAR'}],textSelectors:['#label']}},{id:'filters',path:'/products/filter',value:'blue',expectedText:'blue'},{id:'product',path:'/products/item',expectedText:'blue'}]}}));
 const env={...r.env,QBE_LOCAL_POLICY:policy,QBE_PUBLISH_APPROVED:'0',QBE_RECOVER_DELIVERY:'0'};
 const invoke=()=>exec(process.execPath,[join(root,'scripts/discover-site.mjs'),origin,'--competitive-json','--execute-journey','browse'],{cwd:root,env,timeout:60000});
 const discovery=JSON.parse((await invoke()).stdout);const audit=discovery.journeyExecution.functionalChecks.find(x=>x.status==='localization-audit').audit;assert.deepEqual(audit.findings.map(f=>f.kind),['locale-mismatch','direction-mismatch','currency-format-mismatch','text-overflow']);assert.equal(audit.translationQuality,'manual-review-required');
 const count=hits.length;await assert.rejects(invoke(),/QBE_RESERVATION_DENIED/);assert.equal(hits.length,count);
 const record={site:'Fixture',runKey:createHash('sha256').update(readFileSync(results)).digest('hex'),discovery};
 const report=dest=>exec(process.execPath,[join(root,'scripts/client-report.mjs'),results,'Fixture',dest],{cwd:root,env,timeout:120000});
 const rejected=join(r.dir,'foreign-delivery');writeFileSync(observation,JSON.stringify({...record,site:'Other'}));await assert.rejects(report(rejected),/LOCALIZATION_SCOPE_MISMATCH/);assert.equal(existsSync(rejected+'.pending'),false);
 writeFileSync(observation,JSON.stringify(record));const dest=join(r.dir,'localization-delivery');await report(dest);assert.equal(existsSync(dest),false);
 const pdf=spawnSync('pdftotext',[join(dest+'.pending','report.pdf'),'-'],{encoding:'utf8'});assert.equal(pdf.status,0,pdf.stderr);assert.match(pdf.stdout,/ar-SA/);assert.match(pdf.stdout,/currency-format-mismatch/);assert.match(pdf.stdout,/text-overflow/);assert.match(pdf.stdout,/ανθρώπινο έλεγχο/);assert.ok(hits.every(m=>['GET','HEAD'].includes(m)));
 }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});}
});
