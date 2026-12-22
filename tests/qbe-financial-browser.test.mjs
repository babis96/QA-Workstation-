import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {openStore}=require('../lib/qbe-store.cjs');
const {runReservedClient}=require('../lib/client-scheduler.cjs');
import {chromium,firefox,webkit} from 'playwright';
import {generateShippingBoundaryCases,computeFixtureInvoice} from '../lib/onboarding/pricing-rules.mjs';
import {planOrderFinancialCases} from '../lib/onboarding/order-financial-plan.mjs';
import {compareFinancialEvidence} from '../lib/onboarding/financial-evidence.mjs';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 for(const standaloneDynamic of (process.env.QBE_SHARED_FIXTURE_POLICY?[false]:[false,true])){
 test(name+' fixture financial UI/API boundaries'+(standaloneDynamic?' dynamic order':'' ), {timeout:180000},async()=>{
 const rules=process.env.QBE_ORDER_FINANCIAL_RULES?JSON.parse(process.env.QBE_ORDER_FINANCIAL_RULES):standaloneDynamic?{currency:'EUR',unitCents:9900,maxQuantity:1,shippingCents:350,freeShippingThresholdCents:10000,vatPercent:22,shippingBasis:'after-discount',taxMode:'exclusive-shipping-untaxed',discountPercents:[0,10]}:null;
 const dynamic=rules?planOrderFinancialCases(rules):null;
 const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const subtotal=Number(u.searchParams.get('subtotal'))*Number(u.searchParams.get('qty')||1);
 const net=subtotal-Math.round(subtotal*Number(u.searchParams.get('coupon')||0)/100);
 const vat=Math.round(net*Number(u.searchParams.get('vat')||0)/100);
 const basis=rules?.shippingBasis==='before-discount'?subtotal:net;
 const shipping=basis<(rules?.freeShippingThresholdCents??5000)?(rules?.shippingCents??400):0;
 const total=net+shipping+vat;
 const fault=u.searchParams.get('fault');
 if(u.pathname==='/api'){res.setHeader('content-type','application/json');res.end(JSON.stringify({...(dynamic?{net}:{}),shipping,total:total+(['api','both'].includes(fault)?1:0),vat}));}
 else{res.setHeader('content-type','text/html');res.end((dynamic?'<output id="net">'+net+'</output>':'')+'<output id="shipping">'+shipping+'</output><output id="total">'+(total+(['ui','both'].includes(fault)?1:0))+'</output><output id="vat">'+vat+'</output>');}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const target='http://127.0.0.1:'+server.address().port;
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-finance-'));
 const policy=process.env.QBE_SHARED_FIXTURE_POLICY?JSON.parse(fs.readFileSync(process.env.QBE_SHARED_FIXTURE_POLICY,'utf8')):null;
 const store=openStore(policy?.storePath??path.join(dir,'store.sqlite'));
 const request=policy?.request??{requests:20,bytes:100000,costCents:0,freeVerified:true};
 const pricingSpecs=[];
 let browser;
 try{
 const outcome=await runReservedClient({store,scope:policy?.scope??{tenantId:'fixture',orderId:'financial',runId:name},token:randomUUID(),request,limits:policy?.limits??{requests:20,bytes:100000,active:1},execute:async()=>{
 try{
 browser=await engine.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,target,request,()=>store.isExecutionStopped());
 const page=await context.newPage();
 if(dynamic){
 for(const c of dynamic.cases){
 const query='?subtotal='+rules.unitCents+'&qty='+c.quantity+'&coupon='+c.discountPercent+'&vat='+rules.vatPercent;
 await page.goto(target+'/'+query);
 const api=await page.evaluate(async q=>(await fetch('/api'+q)).json(),query);
 const ui=Object.fromEntries(await Promise.all(['shipping','total','vat'].map(async field=>[field,Number(await page.locator('#'+field).textContent())])));
 const findings=compareFinancialEvidence({ui,api,expected:c.expected});
 const subtotal=rules.unitCents*c.quantity;const net=subtotal-Math.round(subtotal*c.discountPercent/100);
 const rows=[{field:'net',expected:net,ui:Number(await page.locator('#net').textContent()),api:api.net},...Object.keys(c.expected).map(field=>({field,expected:c.expected[field],ui:ui[field],api:api[field]}))];
 pricingSpecs.push({title:'Dynamic order '+c.quantity+' '+c.discountPercent,tests:[{projectName:name,status:findings.length?'unexpected':'expected',results:[{status:findings.length?'failed':'passed'}],annotations:[{type:'pricing',description:JSON.stringify({id:'dynamic-'+c.quantity+'-'+c.discountPercent,rule:'Synthetic order-specific financial rules',quantity:c.quantity,sku:'fixture',rows})}]}]});
 assert.deepEqual(findings,[]);
 }
 }else{
 for(const c of generateShippingBoundaryCases()){
 await page.goto(target+'/?subtotal='+c.afterDiscountCents);
 const api=await page.evaluate(async n=>(await fetch('/api?subtotal='+n)).json(),c.afterDiscountCents);
 assert.equal(Number(await page.locator('#shipping').textContent()),c.expectedShippingCents);
 assert.equal(Number(await page.locator('#total').textContent()),c.expectedTotalCents);
 assert.deepEqual(api,{shipping:c.expectedShippingCents,total:c.expectedTotalCents,vat:0});
 }
 for(const input of [{unitCents:2500,quantity:2,discountPercent:10,vatPercent:22},{unitCents:1999,quantity:3,discountPercent:0,vatPercent:24},{unitCents:5000,quantity:1,discountPercent:100,vatPercent:22}]){
 const expected=computeFixtureInvoice(input);
 const query='?subtotal='+input.unitCents+'&qty='+input.quantity+'&coupon='+input.discountPercent+'&vat='+input.vatPercent;
 await page.goto(target+'/'+query);
 const api=await page.evaluate(async q=>(await fetch('/api'+q)).json(),query);
 assert.deepEqual(api,{shipping:expected.appliedShippingCents,total:expected.totalCents,vat:expected.vatCents});
 for(const field of ['shipping','total','vat'])assert.equal(Number(await page.locator('#'+field).textContent()),api[field]);
 }
 }
 if(!policy&&!dynamic){
 for(const fault of ['ui','api','both']){
 const query='?subtotal=5000&fault='+fault;
 await page.goto(target+'/'+query);
 const api=await page.evaluate(async q=>(await fetch('/api'+q)).json(),query);
 const ui=Object.fromEntries(await Promise.all(['shipping','total','vat'].map(async field=>[field,Number(await page.locator('#'+field).textContent())])));
 const expected={shipping:0,total:5000,vat:0};
 const findings=compareFinancialEvidence({ui,api,expected});
 const rows=[{field:'net',expected:5000,ui:5000,api:5000},...Object.keys(expected).map(field=>({field,expected:expected[field],ui:ui[field],api:api[field]}))];
 pricingSpecs.push({title:'Injected '+fault,tests:[{projectName:name,status:'unexpected',results:[{status:'failed',error:{message:'Synthetic amount mismatch'}}],annotations:[{type:'pricing',description:JSON.stringify({id:'injected-'+fault,rule:'Synthetic fixture: intentional amount discrepancy',quantity:1,sku:'fixture',rows})}]}]});
 assert.deepEqual(findings.map(f=>[f.field,f.source,f.deltaCents]),fault==='both'?[['total','ui',1],['total','api',1]]:[[ 'total',fault,1]]);
 }
 }
 }finally{if(browser){await browser.close();browser=null;}}
 }});
 assert.equal(outcome.status,'EXECUTED');
 if(policy&&dynamic)console.log('QBE_FINANCIAL_EVIDENCE '+JSON.stringify({browser:name,specs:pricingSpecs,uncovered:dynamic.uncovered}));
 if(!policy&&name==='chromium'){
 const input=path.join(dir,'results.json'),policyPath=path.join(dir,'report-policy.json'),testScopePath=path.join(dir,'scope.json');
 fs.writeFileSync(input,JSON.stringify({stats:{startTime:new Date().toISOString(),unexpected:dynamic?0:pricingSpecs.length},suites:[{title:'Synthetic financial',specs:pricingSpecs}]}));
 fs.writeFileSync(testScopePath,JSON.stringify({target,currency:'EUR'}));
 fs.writeFileSync(policyPath,JSON.stringify({scope:{tenantId:'fixture',orderId:'financial',runId:name},storePath:path.join(dir,'store.sqlite'),testScopePath}));
 for(const language of ['el','en']){
 const dest=path.join(dir,'report-'+language);
 execFileSync(process.execPath,['scripts/client-report.mjs',input,'Synthetic financial',dest,'--lang='+language],{env:{...process.env,QBE_LOCAL_POLICY:policyPath,QBE_PUBLISH_APPROVED:'0'},timeout:60000});
 const html=fs.readFileSync(path.join(dest+'.pending','index.html'),'utf8');
 if(dynamic){assert.match(html,/dynamic-1-0/);assert.match(html,/12428/);}else{assert.match(html,/injected-both/);assert.match(html,/5001/);}
 const pdf=fs.readFileSync(path.join(dest+'.pending','report.pdf'));assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
 const extracted=execFileSync('pdftotext',['-layout',path.join(dest+'.pending','report.pdf'),'-'],{encoding:'utf8'});
 if(dynamic){assert.match(extracted,/dynamic-1-0/);assert.match(extracted,/124,28/);}else{
 assert.match(extracted,/injected-both/);
 assert.match(extracted,/50,00/);
 assert.match(extracted,/50,01/);
 assert.match(extracted,/Chromium/i);
 assert.match(extracted,language==='en'?/Differences by amount/:/Αποκλίσεις ανά ποσό/);}


 }
 }
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));store.close();fs.rmSync(dir,{recursive:true,force:true});}
 });
}
}
