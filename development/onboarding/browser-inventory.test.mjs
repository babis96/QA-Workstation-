import {spawnSync} from 'node:child_process';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {inventory} from './browser-inventory.mjs';
test('real browser inventory without external requests',async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 await page.setContent('<input id="q" aria-label="Search"><button id="cart">Cart</button><a id="product">Product</a><button>Unknown</button><button id="checkout">Checkout</button>');
 const rows=await inventory(page);
 assert.deepEqual(rows,[
 {selector:'#q',tag:'input',label:'Search'},
 {selector:'#cart',tag:'button',label:'Cart'},
 {selector:'#product',tag:'a',label:'Product'},
 {selector:'#checkout',tag:'button',label:'Checkout'}]);
 const result=spawnSync('python3',['development/onboarding/pipeline.py'],{input:JSON.stringify(rows),encoding:'utf8',timeout:10000});
 assert.equal(result.status,0,result.stderr);
 const report=JSON.parse(result.stdout);
 assert.deepEqual(report.inventory,rows.map(({selector,tag})=>({selector,tag})));
 assert.deepEqual(report.groups,{search:[],product:[],cart:[],checkout:[],unknown:['#q','#cart','#product','#checkout']});
 assert.equal(report.ready,false);
 } finally {await browser.close();}
});

import {inspectPlatform,detectPlatform} from './platform-adapters.mjs';
test('four platform fingerprints in real Chromium; unknown and ambiguous fail closed',async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 for(const [platform,markers] of Object.entries({woocommerce:['woocommerce','wc-ajax'],shopify:['cdn.shopify.com','shopify-section'],prestashop:['prestashop','/modules/ps_'],magento:['mage/cookies','Magento_Ui']})){
 await page.setContent('<div class="'+markers.join(' ')+'"></div>');
 assert.equal((await inspectPlatform(page)).platform,platform);
 }
 assert.equal(detectPlatform(['woocommerce']).platform,'unknown');
 assert.equal(detectPlatform(['woocommerce','wc-ajax','cdn.shopify.com','shopify-section']).ambiguous,true);
 assert.throws(()=>detectPlatform([null]),TypeError);
 } finally {await browser.close();}
});

import {planReadOnlyOperations} from './api-contract.mjs';
test('OpenAPI planning excludes writes, authentication and unresolved parameters',()=>{
 const report=planReadOnlyOperations({openapi:'3.0.3',paths:{'/products':{get:{},post:{}},'/private':{get:{security:[{token:[]}]}},'/products/{id}':{get:{}},'/search':{get:{parameters:[{required:true}]}},'/health':{head:{}}}});
 assert.deepEqual(report.planned,[{path:'/products',method:'GET'},{path:'/health',method:'HEAD'}]);
 assert.deepEqual(report.excluded.map(x=>x.reason),['method-not-read-only','authentication-review','unresolved-path-parameter','parameter-review']);
 assert.throws(()=>planReadOnlyOperations({openapi:'3.0.3',paths:{'//external':{get:{}}}}),TypeError);
});

import {inspectProfile} from './platform-profiles.mjs';
import {executeSandbox} from './api-sandbox.mjs';
import http from 'node:http';
test('platform hints remain unverified even when selectors exist',async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 await page.setContent('<div class="woocommerce wc-ajax"><form class="checkout"></form></div>');
 const report=await inspectProfile(page);
 assert.equal(report.platform,'woocommerce');
 assert.deepEqual(report.hints,[{role:'checkout',selector:'form.checkout',count:1,status:'unverified-hint'}]);
 assert.equal(report.ready,false);
 } finally {await browser.close();}
});
test('real loopback HTTP sandbox executes GET and HEAD, never writes or follows redirects',async()=>{
 const seen=[];
 const server=http.createServer((req,res)=>{
 seen.push([req.method,req.url]);
 if(req.url==='/redirect'){res.writeHead(302,{location:'http://example.invalid/'});res.end();return;}
 res.writeHead(req.url==='/broken'?500:200);res.end('fixture');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const report=await executeSandbox({openapi:'3.0.3',paths:{'/ok':{get:{},post:{}},'/health':{head:{}},'/broken':{get:{}},'/redirect':{get:{}}}},'http://127.0.0.1:'+server.address().port);
 assert.deepEqual(report.results.map(x=>[x.status,x.pass]),[[200,true],[200,true],[500,false],[302,false]]);
 assert.deepEqual(seen,[['GET','/ok'],['HEAD','/health'],['GET','/broken'],['GET','/redirect']]);
 assert.equal(report.excluded.length,1);
 await assert.rejects(executeSandbox({openapi:'3.0.3',paths:{}},'https://example.invalid'),/loopback/);
 }finally{await new Promise(resolve=>server.close(resolve));}
});

test('real API schema negative tests detect malformed JSON and wrong types',async()=>{
 const server=http.createServer((req,res)=>{res.setHeader('content-type','application/json');res.end(req.url==='/good'?'{"price":10}':req.url==='/bad'?'{"price":"10"}':'not json');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const get={responses:{200:{content:{'application/json':{schema:{type:'object',required:['price'],properties:{price:{type:'number'}},additionalProperties:false}}}}}};
 const report=await executeSandbox({openapi:'3.0.3',paths:{'/good':{get},'/bad':{get},'/malformed':{get}}},'http://127.0.0.1:'+server.address().port);
 assert.deepEqual(report.results.map(x=>x.pass),[true,false,false]);
 assert.deepEqual(report.results[1].findings,[{path:'$.price',code:'type-mismatch'}]);
 assert.equal(report.results[2].findings[0].code,'invalid-json-or-schema');
 }finally{await new Promise(resolve=>server.close(resolve));}
});

import {apiReport} from './api-report.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
test('API findings reach existing dashboard and actual PDF renderer',async()=>{
 const root=process.cwd(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-api-report-'));
 try{
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(apiReport({results:[{method:'GET',path:'/price',status:200,pass:false,findings:[{code:'type-mismatch',path:'$.price'}]}]},'Synthetic API')));
 fs.copyFileSync(path.join(root,'dashboard.en.template.html'),path.join(dir,'dashboard.template.html'));
 for(const script of ['dashboard.mjs','report-pdf.mjs']){
 const r=spawnSync(process.execPath,[path.join(root,script)],{cwd:dir,env:{...process.env,QA_REPORT_SITE:'Synthetic API',QA_REPORT_LANG:'en'},encoding:'utf8',timeout:120000});
 assert.equal(r.status,0,r.stderr);
 }
 const browser=await chromium.launch();
 try{
 const page=await browser.newPage();
 await page.goto('file://'+path.join(dir,'docs/index.html'));
 await page.locator('#app[data-ready="true"]').waitFor();
 assert.match(await page.locator('body').innerText(),/type-mismatch/);
 }finally{await browser.close();}
 assert.equal(fs.readFileSync(path.join(dir,'docs/report.pdf')).subarray(0,5).toString(),'%PDF-');
 const extracted=spawnSync('pdftotext',[path.join(dir,'docs/report.pdf'),'-'],{encoding:'utf8'});
 assert.equal(extracted.status,0,extracted.stderr);
 assert.match(extracted.stdout,/type-mismatch/);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

import {resolveLocalSchema,validateResponse} from './response-schema.mjs';
import {testSandboxAuth} from './auth-sandbox.mjs';
test('local schema references resolve nested types and reject external and cyclic refs',()=>{
 const spec={components:{schemas:{Price:{type:'number'},Product:{type:'object',properties:{price:{$ref:'#/components/schemas/Price'}}},Cycle:{$ref:'#/components/schemas/Cycle'}}}};
 const schema=resolveLocalSchema({$ref:'#/components/schemas/Product'},spec);
 assert.deepEqual(validateResponse({price:'10'},schema),[{path:'$.price',code:'type-mismatch'}]);
 for(const ref of ['https://example.invalid/schema','#/components/schemas/Cycle','#/components/schemas/Missing']) assert.throws(()=>resolveLocalSchema({$ref:ref},spec));
});
test('real loopback authentication rejects missing and invalid synthetic tokens',async()=>{
 const server=http.createServer((req,res)=>{res.writeHead(req.headers.authorization==='Bearer fixture-valid'?200:401);res.end();});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
 const rows=await testSandboxAuth('http://127.0.0.1:'+server.address().port,'/private');
 assert.deepEqual(rows.map(r=>[r.status,r.pass]),[[401,true],[401,true],[200,true]]);
 await assert.rejects(testSandboxAuth('https://example.invalid','/private'),/loopback/);
 }finally{await new Promise(resolve=>server.close(resolve));}
});

import {generateCases,compareMoney} from './api-cases.mjs';
test('generate stable read-only API cases with explicit exclusions',()=>{
 const r=generateCases({openapi:'3.0.3',paths:{'/price':{get:{},post:{}}}});
 assert.deepEqual(r.cases,[{id:'GET /price',method:'GET',path:'/price',checks:['http-status','response-contract']}]);
 assert.equal(r.excluded[0].reason,'method-not-read-only');
});
test('real Chromium and HTTP monetary evidence correlate exact cents and detect missing rows',async()=>{
 const server=http.createServer((req,res)=>{res.setHeader('content-type','application/json');res.end(JSON.stringify([{id:'a',cents:4999,currency:'EUR'},{id:'b',cents:5001,currency:'EUR'}]));});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch();
 try{
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 await page.setContent('<span data-id="a" data-cents="4999">49.99</span><span data-id="b" data-cents="5000">50.00</span><span data-id="c" data-cents="5001">50.01</span>');
 const ui=await page.locator('[data-id]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.id,cents:Number(n.dataset.cents),currency:'EUR'})));
 const api=await (await fetch('http://127.0.0.1:'+server.address().port)).json();
 assert.deepEqual(compareMoney(ui,api).map(r=>[r.pass,r.reason]),[[true,null],[false,'amount-mismatch'],[false,'missing-evidence']]);
 assert.throws(()=>compareMoney([ui[0],ui[0]],api),/invalid/);
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
});

import {correlationReport} from './api-report.mjs';
test('monetary correlation report retains exact values and missing evidence',()=>{
 const rows=compareMoney([{id:'cart',cents:5000,currency:'EUR'}],[{id:'cart',cents:5001,currency:'EUR'}]);
 const report=correlationReport(rows,'Synthetic API');
 assert.equal(report.stats.unexpected,1);
 assert.match(report.suites[0].specs[0].tests[0].results[0].error.message,/amount-mismatch.*5000 EUR.*5001 EUR/);
});

import {expectedCheckout} from './business-rules.mjs';
test('explicit VAT coupon shipping oracle at exact thresholds',()=>{
 const calc=(subtotalCents,discountCents=0)=>expectedCheckout({subtotalCents,discountCents,vatBps:2400,shippingCents:500,freeShippingThresholdCents:5000});
 assert.deepEqual(calc(4999),{netCents:4999,shippingCents:500,vatCents:1320,totalCents:6819});
 assert.deepEqual(calc(5000),{netCents:5000,shippingCents:0,vatCents:1200,totalCents:6200});
 assert.equal(calc(5001).shippingCents,0);
 assert.equal(calc(5001,2).shippingCents,500);
 assert.throws(()=>calc(5000,5001),RangeError);
});
test('OpenAPI boundary checks include exact limits and reject outliers',()=>{
 for(const [schema,good,bad] of [[{type:'integer',minimum:1,maximum:5},[1,5],[0,6]],[{type:'string',minLength:1,maxLength:2},['a','ab'],['','abc']],[{type:'array',minItems:1,maxItems:2},[[1],[1,2]],[[],[1,2,3]]]]){
 for(const v of good) assert.deepEqual(validateResponse(v,schema),[]);
 for(const v of bad) assert.equal(validateResponse(v,schema).length,1);
 }
});
test('exact UI API discrepancy appears in extracted PDF',async()=>{
 const root=process.cwd(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-money-report-'));
 try{
 const rows=compareMoney([{id:'cart',cents:5000,currency:'EUR'}],[{id:'cart',cents:5001,currency:'EUR'}]);
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(correlationReport(rows,'Synthetic API')));
 fs.copyFileSync(path.join(root,'dashboard.en.template.html'),path.join(dir,'dashboard.template.html'));
 for(const script of ['dashboard.mjs','report-pdf.mjs']){
 const r=spawnSync(process.execPath,[path.join(root,script)],{cwd:dir,env:{...process.env,QA_REPORT_SITE:'Synthetic API',QA_REPORT_LANG:'en'},encoding:'utf8',timeout:120000});
 assert.equal(r.status,0,r.stderr);
 }
 const extracted=spawnSync('pdftotext',[path.join(dir,'docs/report.pdf'),'-'],{encoding:'utf8'});
 assert.equal(extracted.status,0,extracted.stderr);
 assert.match(extracted.stdout,/amount-mismatch/);
 assert.match(extracted.stdout,/5000 EUR/);
 assert.match(extracted.stdout,/5001 EUR/);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

import {runFinancialJourneys} from './financial-journey.mjs';
test('generated checkout journeys detect shared UI API defects against independent oracle',async()=>{
 const policy={currency:'EUR',vatBps:2400,shippingCents:500,freeShippingThresholdCents:5000};
 const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const net=Number(u.searchParams.get('subtotal'))-Number(u.searchParams.get('discount'));
 const shipping=net>5000?0:500; // deliberate threshold defect
 const vat=Math.round((net+shipping)*0.24);
 const values={netCents:net,shippingCents:shipping,vatCents:vat,totalCents:net+shipping+vat};
 if(u.pathname==='/api'){res.setHeader('content-type','application/json');res.end(JSON.stringify(Object.entries(values).map(([id,cents])=>({id,cents,currency:'EUR'}))));}
 else{res.setHeader('content-type','text/html');res.end('<form><input name="subtotal" value="'+u.searchParams.get('subtotal')+'"><input name="discount" value="'+u.searchParams.get('discount')+'"><button>Recalculate</button></form>'+Object.entries(values).map(([id,cents])=>'<output data-field="'+id+'">'+(cents/100).toFixed(2)+'</output>').join(''));}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch();
 try{
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const result=await runFinancialJourneys(policy,async(input)=>{
 const query='?subtotal='+input.subtotalCents+'&discount='+input.discountCents;
 await page.goto(origin+'/'+query);
 await Promise.all([page.waitForNavigation(),page.getByRole('button',{name:'Recalculate'}).click()]);
 const ui=await page.locator('output').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.field,cents:Math.round(Number(n.textContent)*100),currency:'EUR'})));
 const api=await (await fetch(origin+'/api'+query)).json();
 return {ui,api};
 },'Synthetic checkout');
 assert.equal(result.cases.length,5);
 assert.equal(result.rows.length,60);
 assert.equal(result.rows.filter(r=>!r.pass).length,6);
 assert.ok(result.rows.filter(r=>!r.pass).every(r=>r.id.startsWith('FIN-2/RULE-')));
 assert.equal(result.report.stats.unexpected,6);
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
});

import {firefox,webkit} from 'playwright';
test('all three browsers healthy and faulty journeys produce unified PDF',async()=>{
 const policy={currency:'EUR',vatBps:2400,shippingCents:500,freeShippingThresholdCents:5000};
 const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const net=Number(u.searchParams.get('subtotal'))-Number(u.searchParams.get('discount'));
 const shipping=(u.searchParams.get('fault')==='1'?net>5000:net>=5000)?0:500;
 const vat=Math.round((net+shipping)*0.24);
 const values={netCents:net,shippingCents:shipping,vatCents:vat,totalCents:net+shipping+vat};
 if(u.pathname==='/api'){res.setHeader('content-type','application/json');res.end(JSON.stringify(Object.entries(values).map(([id,cents])=>({id,cents,currency:'EUR'}))));}
 else{res.setHeader('content-type','text/html');res.end('<form><input type="hidden" name="fault" value="'+u.searchParams.get('fault')+'"><input name="subtotal" value="'+u.searchParams.get('subtotal')+'"><input name="discount" value="'+u.searchParams.get('discount')+'"><button>Recalculate</button></form>'+Object.entries(values).map(([id,cents])=>'<output data-field="'+id+'">'+(cents/100).toFixed(2)+'</output>').join(''));}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const all=[];
 try{for(const [name,engine] of Object.entries({chromium,firefox,webkit})) for(const fault of [0,1]){
 const browser=await engine.launch();
 try{
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const result=await executeFinancialOnboarding({clientId:'fixture-cross-browser',financial:{...policy,approved:true,mode:'synthetic'}},async(input)=>{
 const query='?fault='+fault+'&subtotal='+input.subtotalCents+'&discount='+input.discountCents;
 await page.goto(origin+'/'+query);
 await Promise.all([page.waitForNavigation(),page.getByRole('button',{name:'Recalculate'}).click()]);
 const ui=await page.locator('output').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.field,cents:Math.round(Number(n.textContent)*100),currency:'EUR'})));
 const api=await (await fetch(origin+'/api'+query)).json();
 return {ui,api};
 });
 assert.equal(result.cases.length,5);
 assert.equal(result.rows.length,60);
 assert.equal(result.rows.filter(r=>!r.pass).length,fault?6:0);
 assert.ok(result.rows.filter(r=>!r.pass).every(r=>r.id.startsWith('FIN-2/RULE-')));
 assert.equal(result.report.stats.unexpected,fault?6:0);
 all.push(...result.rows.map(r=>({...r,id:name+'/'+(fault?'faulty':'healthy')+'/'+r.id})));
 }finally{await browser.close();}}
 const report=mergeFinancialReport({stats:{expected:0,unexpected:0},suites:[]},{ready:true,report:correlationReport(all,'Synthetic checkout')});
 assert.equal(all.length,360);assert.equal(report.stats.unexpected,18);assert.equal(report.stats.expected,342);assert.equal(report.suites.flatMap(s=>s.specs).length,360);
 const root=process.cwd(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-cross-fin-'));
 try{fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(report));fs.copyFileSync(path.join(root,'dashboard.en.template.html'),path.join(dir,'dashboard.template.html'));
 for(const script of ['dashboard.mjs','report-pdf.mjs']){const r=spawnSync(process.execPath,[path.join(root,script)],{cwd:dir,env:{...process.env,QA_REPORT_SITE:'Synthetic checkout',QA_REPORT_LANG:'en'},encoding:'utf8',timeout:120000});assert.equal(r.status,0,r.stderr);}
 const extracted=spawnSync('pdftotext',[path.join(dir,'docs/report.pdf'),'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);
 for(const name of ['chromium','firefox','webkit']) assert.ok(extracted.stdout.includes(name+'/faulty'));
 assert.match(extracted.stdout,/6 issue groups to investigate/);
 for(const row of all.filter(r=>!r.pass)) assert.ok(extracted.stdout.replace(/\s+/g,'').includes(row.id),'missing evidence '+row.id);
 assert.match(extracted.stdout,/amount-mismatch/);
 const artifactDir=process.env.QA_SYNTHETIC_ARTIFACT_DIR;
 if(artifactDir){fs.mkdirSync(artifactDir,{recursive:true});fs.copyFileSync(path.join(dir,'docs/report.pdf'),path.join(artifactDir,'financial-report.pdf'));fs.writeFileSync(path.join(artifactDir,'financial-evidence.json'),JSON.stringify({scope:'synthetic',rows:all},null,2));}
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
 }finally{await new Promise(resolve=>server.close(resolve));}
});

import {financialPlan,executeFinancialOnboarding,mergeFinancialReport} from './financial-onboarding.mjs';
test('client policy approval gates onboarding and preserves report scope',async()=>{
 const profile={clientId:'fixture-a',financial:{approved:true,mode:'synthetic',currency:'EUR',vatBps:2200,shippingCents:400,freeShippingThresholdCents:7000}};
 let calls=0;
 const observe=async input=>{
 calls++;
 const net=input.subtotalCents-input.discountCents,shipping=net>=7000?0:400,vat=Math.round((net+shipping)*.22);
 const rows=Object.entries({netCents:net,shippingCents:shipping,vatCents:vat,totalCents:net+shipping+vat}).map(([id,cents])=>({id,cents,currency:'EUR'}));
 return {ui:rows,api:rows};
 };
 assert.equal((await executeFinancialOnboarding({...profile,financial:{...profile.financial,approved:false}},observe)).ready,false);
 assert.equal(calls,0);
 assert.equal(financialPlan({...profile,financial:{...profile.financial,mode:'production'}}).ready,false);
 const result=await executeFinancialOnboarding(profile,observe);
 assert.equal(calls,5);assert.equal(result.rows.length,60);assert.equal(result.report.stats.unexpected,0);
 const base={stats:{expected:1,unexpected:0},suites:[{title:'existing',specs:[]}]};
 const merged=mergeFinancialReport(base,result);
 assert.equal(merged.stats.expected,61);assert.equal(merged.suites[1].title,'fixture-a');assert.equal(base.stats.expected,1);
});

import {runExportedPolicy} from './financial-policy-runner.mjs';
test('dashboard policy download is approved, scoped and consumed by onboarding',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-policy-'));
 const browser=await chromium.launch();
 try{
 const page=await browser.newPage({acceptDownloads:true,serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 await page.setContent(fs.readFileSync('dashboard.en.template.html','utf8').replace('__DATA__','{}'));
 await page.locator('#financial-policy summary').click();
 const form=page.locator('#financial-policy-form');
 for(const [name,value] of Object.entries({clientId:'fixture-ui',currency:'EUR',vatBps:'2200',shippingCents:'400',freeShippingThresholdCents:'7000'})) await form.locator('[name="'+name+'"]').fill(value);
 assert.equal(await form.evaluate(f=>f.checkValidity()),false);
 await form.locator('[name="approved"]').check();
 const [download]=await Promise.all([page.waitForEvent('download'),form.getByRole('button').click()]);
 const file=path.join(dir,'policy.json');await download.saveAs(file);
 assert.equal(download.suggestedFilename(),'financial-policy-fixture-ui.json');
 let calls=0;
 const observe=async input=>{
 calls++;
 const net=input.subtotalCents-input.discountCents,shipping=net>=7000?0:400,vat=Math.round((net+shipping)*.22);
 const rows=Object.entries({netCents:net,shippingCents:shipping,vatCents:vat,totalCents:net+shipping+vat}).map(([id,cents])=>({id,cents,currency:'EUR'}));
 return {ui:rows,api:rows};
 };
 await assert.rejects(runExportedPolicy(file,'fixture-other',observe),/scope mismatch/);
 assert.equal(calls,0);
 const result=await runExportedPolicy(file,'fixture-ui',observe);
 assert.equal(calls,5);assert.equal(result.rows.length,60);assert.equal(result.report.stats.unexpected,0);
 }finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true});}
});

import {startFinancialServer} from './financial-local-server.mjs';
test('local dashboard executes approved policy and rejects cross-origin and cross-client requests',async()=>{
 let calls=0;
 const local=await startFinancialServer({clientId:'fixture-local',html:fs.readFileSync('dashboard.en.template.html','utf8').replace('__DATA__','{}'),observe:async input=>{
 calls++;
 const net=input.subtotalCents-input.discountCents,shipping=net>=7000?0:400,vat=Math.round((net+shipping)*.22);
 const rows=Object.entries({netCents:net,shippingCents:shipping,vatCents:vat,totalCents:net+shipping+vat}).map(([id,cents])=>({id,cents,currency:'EUR'}));
 return {ui:rows,api:rows};
 }});
 const browser=await chromium.launch();
 try{
 assert.equal(new URL(local.origin).hostname,'127.0.0.1');
 const page=await browser.newPage();await page.goto(local.origin);
 const token=await page.evaluate(()=>window.financialLocalToken);
 const profile={clientId:'fixture-local',financial:{mode:'synthetic',approved:true,currency:'EUR',vatBps:2200,shippingCents:400,freeShippingThresholdCents:7000}};
 const post=(body,origin=local.origin,key=token)=>fetch(local.origin+'/financial/run',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','X-Financial-Token':key},body:JSON.stringify(body)});
 assert.equal((await post(profile,'https://invalid.example')).status,403);
 assert.equal((await post(profile,local.origin,'wrong')).status,403);
 assert.equal((await post({...profile,clientId:'other'})).status,403);
 assert.equal((await post({...profile,financial:{...profile.financial,approved:false}})).status,403);
 assert.equal(calls,0);
 await page.locator('#financial-policy summary').click();
 const form=page.locator('#financial-policy-form');
 for(const [name,value] of Object.entries({clientId:'fixture-local',currency:'EUR',vatBps:'2200',shippingCents:'400',freeShippingThresholdCents:'7000'})) await form.locator('[name="'+name+'"]').fill(value);
 await form.locator('[name="approved"]').check();
 await form.getByRole('button').click();
 await page.waitForFunction(()=>document.querySelector('#financial-policy-status').textContent.includes('Completed: 60 comparisons, 0 failures.'));
 assert.equal(calls,5);
 }finally{await browser.close();await local.close();}
});

import {createPaymentEmailSandbox} from './payment-email-sandbox.mjs';
test('synthetic payment lifecycle captures confirmation exactly once and isolates clients',()=>{
 const profile={clientId:'fixture-a',mode:'synthetic',approved:true};
 assert.throws(()=>createPaymentEmailSandbox({...profile,mode:'production'}));
 assert.throws(()=>createPaymentEmailSandbox({...profile,approved:false}));
 const a=createPaymentEmailSandbox(profile),b=createPaymentEmailSandbox({...profile,clientId:'fixture-b'});
 const payment={orderId:'order-1',cents:5000,currency:'EUR',outcome:'approved'};
 assert.equal(a.pay(payment).status,'paid');
 assert.deepEqual(a.pay(payment),a.pay(payment));
 assert.throws(()=>a.pay({...payment,cents:5001}),/idempotency conflict/);
 assert.equal(a.pay({...payment,orderId:'order-2',outcome:'declined'}).status,'declined');
 assert.deepEqual(a.evidence().events.map(e=>e.type),['paid','confirmation-captured','declined']);
 assert.equal(a.evidence().events[1].recipient,'fixture@example.invalid');
 assert.equal(b.evidence().events.length,0);
 assert.equal(b.pay(payment).status,'paid');
 assert.throws(()=>a.pay({...payment,orderId:'bad',cents:-1}));
 assert.equal(a.evidence().events.length,3);
});

import {verifyPaymentJourney} from './payment-browser.mjs';
test('browser checkout detects duplicate confirmation fault and exports evidence to PDF',async()=>{
 const results=[];
 for(const [name,engine] of Object.entries({chromium,firefox,webkit})) for(const fault of [false,true]){
 const sandbox=createPaymentEmailSandbox({clientId:'fixture-payment',mode:'synthetic',approved:true});
 const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const outcome=u.searchParams.get('outcome');
 if(!['approved','declined'].includes(outcome)){res.writeHead(400);return res.end();}
 if(req.method==='POST'&&u.pathname==='/pay'){
 const result=sandbox.pay({orderId:outcome,cents:5000,currency:'EUR',outcome});
 const events=sandbox.evidence().events.filter(e=>e.orderId===outcome).map(e=>e.type);
 if(fault&&outcome==='approved')events.push('confirmation-captured');
 res.setHeader('content-type','application/json');return res.end(JSON.stringify({status:result.status,events}));
 }
 if(req.method!=='GET'||u.pathname!=='/'){res.writeHead(404);return res.end();}
 res.setHeader('content-type','text/html');
 res.end('<button>Pay fixture</button><output id="status"></output><output id="evidence"></output><script>document.querySelector("button").onclick=async()=>{const r=await fetch("/pay"+location.search,{method:"POST"});const d=await r.json();document.querySelector("#status").textContent=d.status;document.querySelector("#evidence").textContent=JSON.stringify(d.events);};</script>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await engine.launch();
 try{
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const result=await verifyPaymentJourney(page,origin,'Synthetic payment');
 assert.equal(result.results.filter(r=>!r.pass).length,fault?1:0);
 assert.equal(sandbox.evidence().events.length,3);
 results.push(...result.results.map(r=>({...r,path:name+'/'+(fault?'faulty/':'healthy/')+r.path})));
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
 }
 assert.equal(results.length,12);assert.equal(results.filter(r=>!r.pass).length,3);
 const root=process.cwd(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-payment-'));
 try{
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(apiReport({results},'Synthetic payment')));
 fs.copyFileSync(path.join(root,'dashboard.en.template.html'),path.join(dir,'dashboard.template.html'));
 for(const script of ['dashboard.mjs','report-pdf.mjs']){const r=spawnSync(process.execPath,[path.join(root,script)],{cwd:dir,env:{...process.env,QA_REPORT_SITE:'Synthetic payment',QA_REPORT_LANG:'en'},encoding:'utf8',timeout:120000});assert.equal(r.status,0,r.stderr);}
 const extracted=spawnSync('pdftotext',[path.join(dir,'docs/report.pdf'),'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/PAYMENT-EVENT-MISMATCH/);
 for(const name of ['chromium','firefox','webkit'])assert.ok(extracted.stdout.replace(/\s+/g,'').includes(name+'/faulty/approved'));
 const artifactDir=process.env.QA_SYNTHETIC_ARTIFACT_DIR;
 if(artifactDir){fs.mkdirSync(artifactDir,{recursive:true});fs.copyFileSync(path.join(dir,'docs/report.pdf'),path.join(artifactDir,'payment-report.pdf'));fs.writeFileSync(path.join(artifactDir,'payment-evidence.json'),JSON.stringify({scope:'synthetic',results},null,2));}
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

import {auditPage} from './accessibility-performance.mjs';
test('cross-browser accessibility and navigation budgets detect injected defects and export PDF',async()=>{
 const results=[],evidence=[];
 for(const fault of [false,true]){
 const server=http.createServer((req,res)=>{
 if(req.url!=='/'){res.writeHead(404);return res.end();}
 setTimeout(()=>{res.setHeader('content-type','text/html');res.end('<!doctype html><html lang="en"><head><title>Fixture shop</title></head><body><main><h1>Fixture shop</h1>'+(fault?'<button></button>':'<button>Cart</button>')+'</main></body></html>');},fault?800:0);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
 for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 const browser=await engine.launch();
 try{
 const context=await browser.newContext({serviceWorkers:'block'});
 await context.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const page=await context.newPage();
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const audit=await auditPage(page,origin,{ttfbMs:600,domContentLoadedMs:3000,loadMs:3000},'Synthetic accessibility and performance');
 assert.equal(audit.accessibility.violations.some(v=>v.id==='button-name'),fault);
 assert.equal(audit.metrics.ttfbMs>600,fault);
 assert.equal(audit.results.every(r=>r.pass),!fault,JSON.stringify(audit.results));
 evidence.push({browser:name,fault,metrics:audit.metrics,budget:audit.budget,accessibility:audit.accessibility});
 results.push(...audit.results.map(r=>({...r,path:name+'/'+(fault?'faulty/':'healthy/')+r.path})));
 }finally{await browser.close();}
 }
 }finally{await new Promise(resolve=>server.close(resolve));}
 }
 assert.equal(results.length,12);assert.equal(results.filter(r=>!r.pass).length,6);
 const root=process.cwd(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-a11y-'));
 try{
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(apiReport({results},'Synthetic accessibility and performance')));
 fs.copyFileSync(path.join(root,'dashboard.en.template.html'),path.join(dir,'dashboard.template.html'));
 for(const script of ['dashboard.mjs','report-pdf.mjs']){const r=spawnSync(process.execPath,[path.join(root,script)],{cwd:dir,env:{...process.env,QA_REPORT_SITE:'Synthetic accessibility and performance',QA_REPORT_LANG:'en'},encoding:'utf8',timeout:120000});assert.equal(r.status,0,r.stderr);}
 const extracted=spawnSync('pdftotext',[path.join(dir,'docs/report.pdf'),'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);
 assert.match(extracted.stdout,/A11Y-button-name/);assert.match(extracted.stdout,/PERF-BUDGET/);
 for(const name of ['chromium','firefox','webkit'])for(const kind of ['wcag-automated','navigation-budget'])assert.ok(extracted.stdout.replace(/\s+/g,'').includes(name+'/faulty/'+kind));
 const artifactDir=process.env.QA_SYNTHETIC_ARTIFACT_DIR;
 if(artifactDir){fs.mkdirSync(artifactDir,{recursive:true});fs.copyFileSync(path.join(dir,'docs/report.pdf'),path.join(artifactDir,'accessibility-performance-report.pdf'));fs.writeFileSync(path.join(artifactDir,'accessibility-performance-evidence.json'),JSON.stringify({scope:'synthetic',evidence,results},null,2));}
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

import {repeatNavigation,verifyKeyboard} from './browser-quality.mjs';
test('repeat navigation records lab metrics and keyboard detects skipped focus target',async()=>{
 const server=http.createServer((req,res)=>{res.setHeader('content-type','text/html');res.end('<!doctype html><html lang="en"><title>Keyboard fixture</title><main><h1>Shop</h1><button id="search">Search</button><button id="cart">Cart</button><button id="checkout">Checkout</button></main></html>');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const evidence=[];
 try{
 for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 const browser=await engine.launch();
 try{
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const timing=await repeatNavigation(page,origin,3);
 assert.equal(timing.samples.length,3);
 assert.ok(Number.isFinite(timing.median.ttfbMs)&&timing.median.ttfbMs>=0);
 assert.ok(Number.isFinite(timing.median.loadMs)&&timing.median.loadMs>=0);
 assert.equal(timing.median.inpMs,null);
 const healthy=await verifyKeyboard(page,['search','cart','checkout']);assert.equal(healthy.pass,true);
 await page.reload();await page.locator('#cart').evaluate(el=>el.tabIndex=-1);
 const faulty=await verifyKeyboard(page,['search','cart','checkout']);assert.equal(faulty.pass,false);assert.equal(faulty.observed[1],'checkout');
 evidence.push({browser:name,timing,healthy,faulty});
 }finally{await browser.close();}
 }
 }finally{await new Promise(resolve=>server.close(resolve));}
 const results=evidence.flatMap(e=>[
 {method:'KEYBOARD',path:e.browser+'/healthy/focus-order',projectName:e.browser,pass:e.healthy.pass,findings:[]},
 {method:'KEYBOARD',path:e.browser+'/faulty/focus-order',projectName:e.browser,pass:e.faulty.pass,findings:[{code:'KEYBOARD-FOCUS-ORDER',path:'expected '+e.faulty.expected.join(',')+' observed '+e.faulty.observed.join(',')}]},
 {method:'PERFORMANCE',path:e.browser+'/lab/median '+Object.entries(e.timing.median).map(([k,v])=>k+'='+ (v===null?'unavailable':v.toFixed(2))).join(' '),projectName:e.browser,pass:true,findings:[]}
 ]);
 const root=process.cwd(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-quality-'));
 try{
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(apiReport({results},'Synthetic browser quality')));
 fs.copyFileSync(path.join(root,'dashboard.en.template.html'),path.join(dir,'dashboard.template.html'));
 for(const script of ['dashboard.mjs','report-pdf.mjs']){const r=spawnSync(process.execPath,[path.join(root,script)],{cwd:dir,env:{...process.env,QA_REPORT_SITE:'Synthetic browser quality',QA_REPORT_LANG:'en'},encoding:'utf8',timeout:120000});assert.equal(r.status,0,r.stderr);}
 const extracted=spawnSync('pdftotext',[path.join(dir,'docs/report.pdf'),'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/KEYBOARD-FOCUS-ORDER/);assert.match(extracted.stdout,/ttfbMs=/);
 const artifactDir=process.env.QA_SYNTHETIC_ARTIFACT_DIR;
 if(artifactDir){fs.mkdirSync(artifactDir,{recursive:true});fs.copyFileSync(path.join(dir,'docs/report.pdf'),path.join(artifactDir,'browser-quality-report.pdf'));fs.writeFileSync(path.join(artifactDir,'browser-quality-evidence.json'),JSON.stringify({scope:'synthetic',evidence,results},null,2));}
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

import {interactionTiming,keyboardEscape,focusIndicator} from './interaction-quality.mjs';
test('interaction timing and keyboard escape and focus indicator faults reach PDF',async()=>{
 const evidence=[],results=[];
 for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 const browser=await engine.launch();
 try{
 const page=await browser.newPage({serviceWorkers:'block'});
 await page.route('**/*',r=>r.abort());
 for(const fault of [false,true]){
 await page.setContent('<style>button:focus{outline:'+(fault?'none':'3px solid blue')+';box-shadow:none}</style><button id="start">Start</button><button id="exit">Exit</button><button id="action">Action</button>');
 if(fault)await page.locator('#start').evaluate(e=>e.addEventListener('keydown',ev=>{if(ev.key==='Tab')ev.preventDefault();}));
 const focus=await focusIndicator(page,'#start');
 assert.equal(focus.focused,true);assert.equal(focus.status,fault?'review-required':'indicator-detected');
 const escape=await keyboardEscape(page,'#start','exit',4);assert.equal(escape.pass,!fault);
 await page.locator('#action').evaluate((e,slow)=>e.addEventListener('click',()=>{const end=performance.now()+(slow?220:40);while(performance.now()<end){};}),fault);
 const timing=await interactionTiming(page,'#action');
 if(timing.status==='lab-interaction')assert.ok(Number.isFinite(timing.inpMs)&&timing.inpMs>=16);
 else assert.equal(timing.inpMs,null);
 if(name==='chromium'&&fault){assert.equal(timing.status,'lab-interaction');assert.ok(timing.inpMs>=200);}
 const prefix=name+'/'+(fault?'faulty':'healthy')+'/';
 evidence.push({browser:name,fault,focus,escape,timing});
 results.push({method:'KEYBOARD',path:prefix+'escape',projectName:name,pass:escape.pass,findings:escape.pass?[]:[{code:'KEYBOARD-TRAP-SUSPECTED',path:escape.observed.join(',')}]},{method:'KEYBOARD',path:prefix+'focus-indicator',projectName:name,pass:focus.status==='indicator-detected',findings:focus.status==='indicator-detected'?[]:[{code:'FOCUS-INDICATOR-REVIEW',path:'#start'}]});
 if(timing.inpMs!==null)results.push({method:'PERFORMANCE',path:prefix+'lab-interaction '+timing.inpMs+' ms',projectName:name,pass:timing.inpMs<=200,findings:timing.inpMs<=200?[]:[{code:'INTERACTION-BUDGET',path:timing.inpMs+' ms exceeds 200 ms'}]});
 }
 }finally{await browser.close();}
 }
 assert.equal(results.filter(r=>r.method==='KEYBOARD'&&!r.pass).length,6);
 const root=process.cwd(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-interaction-'));
 try{
 const report=apiReport({results},'Synthetic interaction quality');
 report.suites[0].specs.push(...evidence.filter(e=>e.timing.inpMs===null).map(e=>({title:e.browser+'/'+(e.fault?'faulty':'healthy')+'/interaction '+e.timing.status,tests:[{projectName:e.browser,status:'skipped',results:[{status:'skipped'}]}]})));
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(report));
 fs.copyFileSync(path.join(root,'dashboard.en.template.html'),path.join(dir,'dashboard.template.html'));
 for(const script of ['dashboard.mjs','report-pdf.mjs']){const r=spawnSync(process.execPath,[path.join(root,script)],{cwd:dir,env:{...process.env,QA_REPORT_SITE:'Synthetic interaction quality',QA_REPORT_LANG:'en'},encoding:'utf8',timeout:120000});assert.equal(r.status,0,r.stderr);}
 const extracted=spawnSync('pdftotext',[path.join(dir,'docs/report.pdf'),'-'],{encoding:'utf8'});assert.equal(extracted.status,0,extracted.stderr);assert.match(extracted.stdout,/KEYBOARD-TRAP-SUSPECTED/);assert.match(extracted.stdout,/FOCUS-INDICATOR-REVIEW/);
 const artifactDir=process.env.QA_SYNTHETIC_ARTIFACT_DIR;
 if(artifactDir){fs.mkdirSync(artifactDir,{recursive:true});fs.copyFileSync(path.join(dir,'docs/report.pdf'),path.join(artifactDir,'interaction-quality-report.pdf'));fs.writeFileSync(path.join(artifactDir,'interaction-quality-evidence.json'),JSON.stringify({scope:'synthetic',evidence,results},null,2));}
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

import {startClientPortal} from './client-portal.mjs';
test('portal HTTP tenant isolation, role separation and approval gates',async()=>{
 const p=await startClientPortal({tenants:['alpha','beta']});
 try{
 const call=async(tenant,role,url,method='GET',body={mode:'synthetic'},extra={})=>fetch(p.origin+url,{method,headers:{Authorization:'Bearer '+(p.credentials[tenant]?.[role]||'invalid'),...(method==='POST'?{Origin:p.origin,'Content-Type':'application/json'}:{}),...extra},...(method==='POST'?{body:JSON.stringify(body)}:{})});
 const a='/tenants/alpha/runs/shared',b='/tenants/beta/runs/shared',ar='/tenants/alpha/reports/shared',br='/tenants/beta/reports/shared';
 assert.equal((await call('alpha','invalid',a)).status,401);
 assert.equal((await call('beta','operator',a,'POST')).status,404);
 assert.equal((await call('alpha','viewer',a,'POST')).status,403);
 assert.equal((await call('alpha','operator',a,'POST',{mode:'production'})).status,400);
 assert.equal((await call('alpha','operator',a,'POST')).status,201);
 assert.equal((await call('beta','operator',b,'POST')).status,201);
 assert.equal((await call('alpha','operator',a+'/publish','POST',{mode:'synthetic',summary:'alpha only'})).status,409);
 assert.equal((await call('alpha','operator',a+'/approve','POST')).status,403);
 assert.equal((await call('alpha','approver',a+'/approve','POST',{mode:'synthetic'},{Origin:'https://invalid.example'})).status,403);
 assert.equal((await call('alpha','approver',a+'/approve','POST')).status,200);
 assert.equal((await call('alpha','approver',a+'/approve','POST')).status,409);
 assert.equal((await call('alpha','approver',a+'/publish','POST')).status,403);
 assert.equal((await call('alpha','operator',a+'/publish','POST',{mode:'synthetic',summary:'alpha only'})).status,201);
 assert.equal((await call('alpha','operator',a+'/publish','POST',{mode:'synthetic',summary:'overwrite'})).status,409);
 const response=await call('alpha','viewer',ar);assert.equal(response.status,200);assert.equal(response.headers.get('cache-control'),'no-store');assert.equal((await response.json()).summary,'alpha only');
 assert.equal((await call('beta','viewer',ar)).status,404);
 assert.equal((await call('beta','viewer',br)).status,404);
 assert.equal((await (await call('beta','viewer',b)).json()).state,'pending');
 assert.equal((await call('alpha','viewer','/tenants/alpha/reports/%2e%2e%2fshared')).status,404);
 }finally{await p.close();}
});

test('portal persistent approval and private PDF survive restart with revoked sessions',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-portal-'));
 const browser=await chromium.launch();
 let p;
 try{
 const page=await browser.newPage();await page.setContent('<h1>Private synthetic alpha report</h1>');const pdf=await page.pdf();
 const options={tenants:['alpha','beta'],storageDir:dir,pdfProvider:(tenant,id)=>{assert.equal(tenant,'alpha');assert.equal(id,'r1');return pdf;}};
 p=await startClientPortal(options);
 const call=(tenant,role,url,method='GET',body={mode:'synthetic'},token)=>fetch(p.origin+url,{method,headers:{Authorization:'Bearer '+(token||p.credentials[tenant][role]),...(method==='POST'?{Origin:p.origin,'Content-Type':'application/json'}:{})},...(method==='POST'?{body:JSON.stringify(body)}:{})});
 const run='/tenants/alpha/runs/r1',download='/tenants/alpha/reports/r1/pdf';
 assert.equal((await call('alpha','operator',run,'POST')).status,201);
 assert.equal((await call('alpha','viewer',download)).status,404);
 assert.equal((await call('alpha','approver',run+'/approve','POST')).status,200);
 assert.equal((await call('alpha','operator',run+'/publish','POST',{mode:'synthetic',summary:'private'})).status,201);
 const old=p.credentials.alpha.viewer;
 assert.equal((await call('alpha','viewer','/session/revoke','POST')).status,200);
 assert.equal((await call('alpha','viewer',download)).status,401);
 await p.close();p=null;p=await startClientPortal(options);
 assert.equal((await call('alpha','viewer',download,'GET',undefined,old)).status,401);
 assert.equal((await call('beta','viewer',download)).status,404);
 const response=await call('alpha','viewer',download);assert.equal(response.status,200);assert.equal(response.headers.get('content-type'),'application/pdf');assert.equal(response.headers.get('cache-control'),'no-store');assert.deepEqual(Buffer.from(await response.arrayBuffer()),pdf);
 const state=JSON.parse(fs.readFileSync(path.join(dir,'portal-state.json'),'utf8'));
 assert.deepEqual(state.audit.map(e=>e.event),['created','approved','published','session-revoked']);assert.ok(!JSON.stringify(state).includes(old));
 assert.equal((await call('alpha','operator',run+'/publish','POST',{mode:'synthetic',summary:'overwrite'})).status,409);
 }finally{if(p)await p.close();await browser.close();fs.rmSync(dir,{recursive:true,force:true});}
});

test('portal UI downloads private PDF in three browsers and rejects tampered audit',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-portal-ui-'));let p;
 const maker=await chromium.launch();
 try{
 const page=await maker.newPage();await page.setContent('<h1>Private fixture</h1>');const pdf=await page.pdf();
 const options={tenants:['alpha','beta'],storageDir:dir,auditKey:Buffer.alloc(32,7),pdfProvider:()=>pdf};
 p=await startClientPortal(options);
 const post=(role,suffix,body={mode:'synthetic'})=>fetch(p.origin+'/tenants/alpha/runs/r1'+suffix,{method:'POST',headers:{Authorization:'Bearer '+p.credentials.alpha[role],Origin:p.origin,'Content-Type':'application/json'},body:JSON.stringify(body)});
 assert.equal((await post('operator','')).status,201);assert.equal((await post('approver','/approve')).status,200);assert.equal((await post('operator','/publish',{mode:'synthetic',summary:'<img src=x onerror=alert(1)>'})).status,201);
 for(const engine of [chromium,firefox,webkit]){
 const browser=await engine.launch();try{
 const context=await browser.newContext({acceptDownloads:true});const page=await context.newPage();await page.goto(p.origin);await page.locator('#token').fill(p.credentials.alpha.viewer);await page.getByRole('button',{name:'Connect'}).click();await page.getByRole('button',{name:'Download PDF'}).waitFor();assert.equal(await page.locator('article img').count(),0);
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download PDF'}).click()]);assert.deepEqual(fs.readFileSync(await download.path()),pdf);
 await page.reload();await page.locator('#token').fill(p.credentials.beta.viewer);await page.getByRole('button',{name:'Connect'}).click();await page.getByText('beta · viewer').waitFor();assert.equal(await page.getByRole('button',{name:'Download PDF'}).count(),0);
 }finally{await browser.close();}
 }
 await p.close();p=null;const file=path.join(dir,'portal-state.json');const saved=JSON.parse(fs.readFileSync(file,'utf8'));saved.audit[0].event='altered';fs.writeFileSync(file,JSON.stringify(saved));await assert.rejects(startClientPortal(options),/audit integrity failure/);
 p=await startClientPortal({tenants:['alpha'],sessionMs:10});await new Promise(r=>setTimeout(r,30));assert.equal((await fetch(p.origin+'/session',{headers:{Authorization:'Bearer '+p.credentials.alpha.viewer}})).status,401);
 }finally{if(p)await p.close();await maker.close();fs.rmSync(dir,{recursive:true,force:true});}
});

test('portal audit anchor rejects valid-prefix truncation and missing anchor',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-anchor-'));let p;
 try{
 const options={tenants:['alpha'],storageDir:path.join(dir,'state'),auditKey:Buffer.alloc(32,8),auditAnchorPath:path.join(dir,'trusted-head.json')};
 p=await startClientPortal(options);
 const post=(role,suffix)=>fetch(p.origin+'/tenants/alpha/runs/r1'+suffix,{method:'POST',headers:{Authorization:'Bearer '+p.credentials.alpha[role],Origin:p.origin,'Content-Type':'application/json'},body:JSON.stringify({mode:'synthetic'})});
 assert.equal((await post('operator','')).status,201);assert.equal((await post('approver','/approve')).status,200);
 await p.close();p=null;
 const file=path.join(options.storageDir,'portal-state.json'),original=fs.readFileSync(file,'utf8');
 p=await startClientPortal(options);await p.close();p=null;
 const truncated=JSON.parse(original);truncated.audit.pop();fs.writeFileSync(file,JSON.stringify(truncated));
 await assert.rejects(startClientPortal(options),/audit anchor mismatch/);
 fs.writeFileSync(file,original);fs.unlinkSync(options.auditAnchorPath);
 await assert.rejects(startClientPortal(options),/audit anchor missing/);
 }finally{if(p)await p.close();fs.rmSync(dir,{recursive:true,force:true});}
});
