import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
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
 let browser;
 try{
 browser=await engine.launch();
 const context=await browser.newContext({serviceWorkers:'block'});
 await installFixtureBrowserGuard(context,target,{requests:20,bytes:100000});
 const page=await context.newPage();
 for(const c of generateShippingBoundaryCases()){
 await page.goto(target+'/?subtotal='+c.afterDiscountCents);
 const api=await page.evaluate(async n=>(await fetch('/api?subtotal='+n)).json(),c.afterDiscountCents);
 assert.equal(Number(await page.locator('#shipping').textContent()),c.expectedShippingCents);
 assert.equal(Number(await page.locator('#total').textContent()),c.expectedTotalCents);
 assert.deepEqual(api,{shipping:c.expectedShippingCents,total:c.expectedTotalCents});
 }
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
 });
}
