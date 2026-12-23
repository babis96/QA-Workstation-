import http from 'node:http';
import assert from 'node:assert/strict';
import {expectedCheckout} from '../onboarding/business-rules.mjs';
import {runFinancialJourneys} from '../onboarding/financial-journey.mjs';
export async function extended(browser,tier){
 let faulty=true;
 const policy={currency:'EUR',vatBps:2200,shippingCents:500,freeShippingThresholdCents:5000};
 const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 if(u.pathname==='/api'){
 const subtotal=Number(u.searchParams.get('subtotal')),discount=Number(u.searchParams.get('discount'));
 const net=subtotal-discount,shipping=net>5000||(!faulty&&net===5000)?0:500,vat=Math.round((net+shipping)*.22);
 res.setHeader('Content-Type','application/json');return res.end(JSON.stringify({netCents:net,shippingCents:shipping,vatCents:vat,totalCents:net+shipping+vat}));
 }
 res.setHeader('Content-Type','text/html');res.end('<meta name="viewport" content="width=device-width, initial-scale=1"><style>main{max-width:640px;margin:auto}input,button{max-width:100%;box-sizing:border-box}</style><main><h1>Checkout demo</h1><label>Subtotal <input id="subtotal" type="number"></label><label>Coupon <input id="discount" type="number"></label><button>Calculate</button><pre id="result"></pre></main><script>document.querySelector("button").onclick=async()=>{const r=await fetch("/api?subtotal="+document.querySelector("#subtotal").value+"&discount="+document.querySelector("#discount").value);document.querySelector("#result").textContent=JSON.stringify(await r.json())}</script>');
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 const context=await browser.newContext({serviceWorkers:'block'});
 try{
 await context.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const page=await context.newPage();
 const responsive=[];
 for(const width of [375,768,1280]){
 await page.setViewportSize({width,height:800});await page.goto(origin);
 const fits=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 assert.equal(fits,true);responsive.push({width,pass:fits});
 }
 const observe=async(input)=>{
 await page.locator('#subtotal').fill(String(input.subtotalCents));await page.locator('#discount').fill(String(input.discountCents));
 const response=page.waitForResponse(r=>r.url().includes('/api?'));
 await page.getByRole('button',{name:'Calculate'}).click();await response;
 const raw=await page.locator('#result').textContent();
 const expectedApi=await (await fetch(origin+'/api?subtotal='+input.subtotalCents+'&discount='+input.discountCents)).json();
 await page.waitForFunction(v=>document.querySelector('#result').textContent===JSON.stringify(v),expectedApi);
 const rows=v=>Object.entries(v).map(([id,cents])=>({id,cents,currency:'EUR'}));
 return {ui:rows(JSON.parse(await page.locator('#result').textContent())),api:rows(expectedApi)};
 };
 const before=await runFinancialJourneys(policy,observe,'synthetic');
 assert.ok(before.rows.some(r=>!r.pass));assert.ok(before.rows.filter(r=>r.id.includes('UI-API')).every(r=>r.pass));
 let retest=null;
 if(tier==='premium'){faulty=false;const after=await runFinancialJourneys(policy,observe,'synthetic');assert.ok(after.rows.every(r=>r.pass));retest={checks:after.rows.length,failed:0};}
 return {responsive,checks:before.rows.length,failed:before.rows.filter(r=>!r.pass).map(r=>r.id),retest};
 }finally{await context.close();await new Promise(r=>server.close(r));}
}
