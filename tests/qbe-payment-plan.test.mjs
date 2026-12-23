import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHmac,randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {planFixtureExecution} from '../lib/qbe-execution-plan.mjs';
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
test('planned payment fixture completes exactly once without real payment',()=>{
 const scope={tenantId:'fixture',orderId:'order',runId:'payment'};
 const plan=planFixtureExecution({orderId:scope.orderId});
 assert.ok(plan.plan.scheduled.some(s=>s.id==='payment-fixture'));
 assert.equal(plan.payment.realPayment,false);
 assert.equal(plan.payment.paymentUrl,null);
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-payment-plan-'));
 const store=openStore(path.join(dir,'store.sqlite'));
 const key=randomBytes(32).toString('hex');
 const raw=JSON.stringify({mode:'fixture',type:'fixture.payment',eventId:'event',orderId:scope.orderId,timestamp:Date.now(),amountCents:plan.payment.amountCents,currency:plan.payment.currency});
 const sig=createHmac('sha256',key).update(raw).digest('hex');
 try{
 store.createFixtureOrder(scope);store.advanceFixtureOrder(scope,'reviewed');
 assert.equal(store.applyFixturePayment(scope,raw,sig,key),true);
 assert.equal(store.applyFixturePayment(scope,raw,sig,key),false);
 assert.equal(store.advanceFixtureOrder(scope,'fixture-completed').state,'fixture-completed');
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});

test('payment fixture rejects tampering, expired events and wrong order',()=>{
 const {verifyFixtureEvent,advanceOrder,fixturePayment}=createRequire(import.meta.url)('../lib/qbe-order-fixture.cjs');
 const key=randomBytes(32).toString('hex'),now=Date.now();
 const event={mode:'fixture',type:'fixture.payment',eventId:'event',orderId:'order',timestamp:now,amountCents:9900,currency:'EUR'};
 const sign=raw=>createHmac('sha256',key).update(raw).digest('hex');
 for(const patch of [{mode:'live'},{amountCents:1},{timestamp:now-300001},{currency:'USD'}]){
 const raw=JSON.stringify({...event,...patch});assert.throws(()=>verifyFixtureEvent(raw,sign(raw),key,now),/QBE_INVALID_EVENT/);
 }
 const raw=JSON.stringify(event);assert.throws(()=>verifyFixtureEvent(raw,'0'.repeat(64),key,now),/QBE_INVALID_SIGNATURE/);
 assert.throws(()=>advanceOrder('cancelled','fixture-paid'),/QBE_ORDER_TRANSITION/);
 assert.throws(()=>advanceOrder('draft','fixture-completed'),/QBE_ORDER_TRANSITION/);
 assert.equal(fixturePayment('order').paymentUrl,null);
});

const {createFixturePaymentSession}=createRequire(import.meta.url)('../lib/qbe-order-fixture.cjs');
test('timeout before commit permits safe retry',()=>{const s=createFixturePaymentSession('order');assert.equal(s.submit('timeout-before').status,'timeout');assert.equal(s.recover().orders,0);assert.equal(s.submit('success').orders,1);assert.equal(s.submit('success').replayed,true);});
test('timeout after commit recovers without duplicate order',()=>{const s=createFixturePaymentSession('order');assert.equal(s.submit('timeout-after').status,'timeout');assert.equal(s.recover().status,'success');assert.equal(s.submit('success').orders,1);assert.equal(s.submit('success').realPayment,false);});
test('decline and cancellation never create orders',()=>{const s=createFixturePaymentSession('order');for(const mode of ['declined','cancelled'])assert.equal(s.submit(mode).orders,0);assert.throws(()=>s.submit('live'),/QBE_INVALID_OUTCOME/);});

test('lost acknowledgement recovery survives SQLite reopen and replay',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-recovery-'));
 const file=path.join(dir,'store.sqlite'),scope={tenantId:'fixture',orderId:'order',runId:'retry'};
 const key=randomBytes(32).toString('hex'),raw=JSON.stringify({mode:'fixture',type:'fixture.payment',eventId:'retry',orderId:'order',timestamp:Date.now(),amountCents:9900,currency:'EUR'}),sig=createHmac('sha256',key).update(raw).digest('hex');
 let store=openStore(file);
 try{store.createFixtureOrder(scope);store.advanceFixtureOrder(scope,'reviewed');assert.equal(store.getFixturePaymentStatus(scope).orders,0);assert.equal(store.applyFixturePayment(scope,raw,sig,key),true);store.close();store=openStore(file);assert.deepEqual(store.getFixturePaymentStatus(scope),{state:'fixture-paid',orders:1,realPayment:false});assert.equal(store.applyFixturePayment(scope,raw,sig,key),false);assert.equal(store.getFixturePaymentStatus(scope).orders,1);assert.throws(()=>store.getFixturePaymentStatus({...scope,tenantId:'other'}),/unknown_order/);}finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});

test('Chromium loopback payment recovery uses persistent signed ledger',async()=>{
 const {createServer}=await import('node:http');
 const {chromium}=await import('playwright');
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-browser-payment-'));
 const file=path.join(dir,'store.sqlite'),scope={tenantId:'fixture',orderId:'order',runId:'browser'};
 const key=randomBytes(32).toString('hex'),raw=JSON.stringify({mode:'fixture',type:'fixture.payment',eventId:'browser',orderId:'order',timestamp:Date.now(),amountCents:9900,currency:'EUR'}),sig=createHmac('sha256',key).update(raw).digest('hex');
 let store=openStore(file),browser;
 store.createFixtureOrder(scope);store.advanceFixtureOrder(scope,'reviewed');
 const server=createServer((req,res)=>{
 if(req.method==='GET'&&req.url==='/'){res.setHeader('content-type','text/html');return res.end('<button id="before">before</button><button id="after">after</button><button id="retry">retry</button><button id="recover">recover</button><output></output><script>for(const b of document.querySelectorAll("button"))b.onclick=async()=>{document.querySelector("output").textContent="pending";try{const r=await fetch("/"+b.id,{method:b.id==="recover"?"GET":"POST"});document.querySelector("output").textContent=JSON.stringify(await r.json())}catch{document.querySelector("output").textContent="timeout"}}</script>');}
 if(req.method==='POST'&&req.url==='/before')return res.destroy();
 if(req.method==='POST'&&['/after','/retry'].includes(req.url)){store.applyFixturePayment(scope,raw,sig,key);if(req.url==='/after')return res.destroy();}
 else if(!(req.method==='GET'&&req.url==='/recover')){res.statusCode=404;return res.end();}
 res.setHeader('content-type','application/json');res.end(JSON.stringify(store.getFixturePaymentStatus(scope)));
 });
 try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch();const context=await browser.newContext({serviceWorkers:'block'});
 await context.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 await context.routeWebSocket('**/*',ws=>ws.close());
 const page=await context.newPage();await page.goto(origin);
 await page.click('#before');await page.waitForFunction(()=>document.querySelector('output').textContent==='timeout');
 assert.equal(store.getFixturePaymentStatus(scope).orders,0);
 await page.click('#recover');await page.waitForFunction(()=>{try{return JSON.parse(document.querySelector('output').textContent).orders===0}catch{return false}});
 await page.click('#after');await page.waitForFunction(()=>document.querySelector('output').textContent==='timeout');
 store.close();store=openStore(file);
 await page.click('#recover');await page.waitForFunction(()=>{try{return JSON.parse(document.querySelector('output').textContent).orders===1}catch{return false}});
 await page.click('#retry');await page.waitForFunction(()=>{try{return JSON.parse(document.querySelector('output').textContent).orders===1}catch{return false}});
 assert.equal(store.getFixturePaymentStatus(scope).orders,1);
 }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
