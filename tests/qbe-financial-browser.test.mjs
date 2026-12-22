import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {openStore}=require('../lib/qbe-store.cjs');
const {runReservedClient}=require('../lib/client-scheduler.cjs');
import {chromium,firefox,webkit} from 'playwright';
import {generateShippingBoundaryCases,computeFixtureInvoice} from '../lib/onboarding/pricing-rules.mjs';
import {compareFinancialEvidence} from '../lib/onboarding/financial-evidence.mjs';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 test(name+' fixture financial UI/API boundaries', {timeout:60000},async()=>{
 const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const subtotal=Number(u.searchParams.get('subtotal'))*Number(u.searchParams.get('qty')||1);
 const net=subtotal-Math.round(subtotal*Number(u.searchParams.get('coupon')||0)/100);
 const vat=Math.round(net*Number(u.searchParams.get('vat')||0)/100);
 const shipping=net<5000?400:0;
 const total=net+shipping+vat;
 const fault=u.searchParams.get('fault');
 if(u.pathname==='/api'){res.setHeader('content-type','application/json');res.end(JSON.stringify({shipping,total:total+(['api','both'].includes(fault)?1:0),vat}));}
 else{res.setHeader('content-type','text/html');res.end('<output id="shipping">'+shipping+'</output><output id="total">'+(total+(['ui','both'].includes(fault)?1:0))+'</output><output id="vat">'+vat+'</output>');}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const target='http://127.0.0.1:'+server.address().port;
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-finance-'));
 const policy=process.env.QBE_SHARED_FIXTURE_POLICY?JSON.parse(fs.readFileSync(process.env.QBE_SHARED_FIXTURE_POLICY,'utf8')):null;
 const store=openStore(policy?.storePath??path.join(dir,'store.sqlite'));
 const request=policy?.request??{requests:20,bytes:100000,costCents:0,freeVerified:true};
 let browser;
 try{
 const outcome=await runReservedClient({store,scope:policy?.scope??{tenantId:'fixture',orderId:'financial',runId:name},token:randomUUID(),request,limits:policy?.limits??{requests:20,bytes:100000,active:1},execute:async()=>{
 try{
 browser=await engine.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,target,request,()=>store.isExecutionStopped());
 const page=await context.newPage();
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
 if(!policy){
 for(const fault of ['ui','api','both']){
 const query='?subtotal=5000&fault='+fault;
 await page.goto(target+'/'+query);
 const api=await page.evaluate(async q=>(await fetch('/api'+q)).json(),query);
 const ui=Object.fromEntries(await Promise.all(['shipping','total','vat'].map(async field=>[field,Number(await page.locator('#'+field).textContent())])));
 const expected={shipping:0,total:5000,vat:0};
 const findings=compareFinancialEvidence({ui,api,expected});
 assert.deepEqual(findings.map(f=>[f.field,f.source,f.deltaCents]),fault==='both'?[['total','ui',1],['total','api',1]]:[[ 'total',fault,1]]);
 }
 }
 }finally{if(browser){await browser.close();browser=null;}}
 }});
 assert.equal(outcome.status,'EXECUTED');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));store.close();fs.rmSync(dir,{recursive:true,force:true});}
 });
}
