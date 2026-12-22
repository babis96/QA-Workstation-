import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {openStore}=require('../lib/qbe-store.cjs');
const {runReservedClient}=require('../lib/client-scheduler.cjs');
import {chromium,firefox,webkit} from 'playwright';
import {generateShippingBoundaryCases} from '../lib/onboarding/pricing-rules.mjs';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 test(name+' fixture financial UI/API boundaries', {timeout:60000},async()=>{
 const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const subtotal=Number(u.searchParams.get('subtotal'));
 const shipping=subtotal<5000?400:0;
 const total=subtotal+shipping;
 if(u.pathname==='/api'){res.setHeader('content-type','application/json');res.end(JSON.stringify({shipping,total}));}
 else{res.setHeader('content-type','text/html');res.end('<output id="shipping">'+shipping+'</output><output id="total">'+total+'</output>');}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const target='http://127.0.0.1:'+server.address().port;
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-finance-'));
 const store=openStore(path.join(dir,'store.sqlite'));
 const request={requests:20,bytes:100000,costCents:0,freeVerified:true};
 let browser;
 try{
 const outcome=await runReservedClient({store,scope:{tenantId:'fixture',orderId:'financial',runId:name},token:name,request,limits:{requests:20,bytes:100000,active:1},execute:async()=>{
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
 assert.deepEqual(api,{shipping:c.expectedShippingCents,total:c.expectedTotalCents});
 }
 }finally{if(browser){await browser.close();browser=null;}}
 });
 assert.equal(outcome.status,'EXECUTED');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));store.close();fs.rmSync(dir,{recursive:true,force:true});}
 });
}
