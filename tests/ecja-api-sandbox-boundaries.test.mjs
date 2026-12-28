import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {performance} from 'node:perf_hooks';
import {createHmac,randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
const require=createRequire(import.meta.url);
const {validateContractResult}=require('../lib/api-contract.cjs');
const {openStore}=require('../lib/qbe-store.cjs');
const {createFixturePaymentSession}=require('../lib/qbe-order-fixture.cjs');

async function server(handler){
 const instance=http.createServer(handler);
 await new Promise(resolve=>instance.listen(0,'127.0.0.1',resolve));
 return {origin:'http://127.0.0.1:'+instance.address().port,
  close:()=>new Promise(resolve=>instance.close(resolve))};
}
async function response(url){
 const start=performance.now(),r=await fetch(url,{redirect:'manual'});
 const jsonBody=await r.json();
 return {status:r.status,headers:Object.fromEntries(r.headers),jsonBody,latencyMs:performance.now()-start};
}
test('local API contracts detect real HTTP status schema and latency faults',async()=>{
 const app=await server(async(req,res)=>{
  const mode=new URL(req.url,'http://fixture').searchParams.get('mode');
  if(mode==='slow')await new Promise(r=>setTimeout(r,80));
  res.writeHead(mode==='status'?500:200,{'content-type':'application/json'});
  res.end(JSON.stringify({price:mode==='schema'?'1200':1200,currency:'EUR'}));
 });
 const check={expectedStatus:200,requiredKeys:['price','currency'],
  expectedTypes:{price:'number',currency:'string'},expectedEnums:{currency:['EUR']},maxLatencyMs:60000};
 try{
  assert.equal(validateContractResult(check,await response(app.origin+'/')).ok,true);
  const status=validateContractResult(check,await response(app.origin+'/?mode=status'));
  assert.ok(status.errors.some(e=>e.startsWith('status_mismatch')));
  const schema=validateContractResult(check,await response(app.origin+'/?mode=schema'));
  assert.ok(schema.errors.some(e=>e.startsWith('type_mismatch:price')));
  const slow=validateContractResult({...check,maxLatencyMs:20},await response(app.origin+'/?mode=slow'));
  assert.ok(slow.errors.some(e=>e.startsWith('latency_exceeded')));
 }finally{await app.close();}
});
test('local gateway refuses a redirect before any request reaches the other origin',async()=>{
 let foreignHits=0,localHits=0,routeHandler;
 const foreign=await server((_,res)=>{foreignHits++;res.end('foreign');});
 const app=await server((_,res)=>{localHits++;res.writeHead(302,{location:foreign.origin+'/destination'});res.end();});
 try{
  const context={routeWebSocket:async()=>{},route:async(_,handler)=>{routeHandler=handler;}};
  await installFixtureBrowserGuard(context,app.origin,{requests:3,bytes:1024});
  const route={request:()=>({url:()=>app.origin+'/redirect',method:()=> 'GET',isNavigationRequest:()=>false}),
   fetch:async options=>{
    assert.equal(options.maxRedirects,0);
    const r=await fetch(app.origin+'/redirect',{redirect:'manual'});
    return {status:()=>r.status,body:async()=>Buffer.from(await r.arrayBuffer()),dispose:async()=>{}};
   },abort:async()=> 'blocked',fulfill:async()=> 'fulfilled'};
  assert.equal(await routeHandler(route),'blocked');
  assert.equal(localHits,1);assert.equal(foreignHits,0);
 }finally{await app.close();await foreign.close();}
});
test('sandbox payment success decline cancellation replay and amount bind to durable state',t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-sandbox-boundary-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const file=path.join(dir,'state.sqlite'),scope={tenantId:'fixture',orderId:'order',runId:'run'};
 const key=randomBytes(32).toString('hex'),now=Date.now();
 const event={mode:'fixture',type:'fixture.payment',eventId:'event',orderId:'order',
  timestamp:now,amountCents:9900,currency:'EUR'};
 const signature=raw=>createHmac('sha256',key).update(raw).digest('hex');
 let store=openStore(file);
 try{
  for(const outcome of ['declined','cancelled']){
   const session=createFixturePaymentSession('order');
   assert.equal(session.submit(outcome).orders,0);assert.equal(session.recover().orders,0);
  }
  store.createFixtureOrder(scope);store.advanceFixtureOrder(scope,'reviewed');
  const bad=JSON.stringify({...event,amountCents:9899});
  assert.throws(()=>store.applyFixturePayment(scope,bad,signature(bad),key));
  assert.equal(store.getFixturePaymentStatus(scope).orders,0);
  const raw=JSON.stringify(event),sig=signature(raw);
  assert.equal(store.applyFixturePayment(scope,raw,sig,key),true);
  store.close();store=openStore(file);
  assert.equal(store.applyFixturePayment(scope,raw,sig,key),false);
  assert.deepEqual(store.getFixturePaymentStatus(scope),{state:'fixture-paid',orders:1,realPayment:false});
  assert.throws(()=>store.getFixturePaymentStatus({...scope,tenantId:'foreign'}));
 }finally{store.close();}
});
