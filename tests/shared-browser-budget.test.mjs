import test from 'node:test';
import assert from 'node:assert/strict';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
function context(){
 const c={async routeWebSocket(){},async route(_,handler){c.handler=handler;}};
 return c;
}
async function request(c,body=Buffer.from('abc')){
 const result={};
 const route={request:()=>({url:()=> 'http://127.0.0.1:1234/x',method:()=> 'GET'}),
  async fetch(){result.fetched=true;return {status:()=>200,body:async()=>body,dispose:async()=>{}};},
  async abort(){result.status='aborted';},async fulfill(){result.status='fulfilled';}};
 await c.handler(route);return result;
}
test('request and byte budgets are shared across browser contexts',async()=>{
 const usage={requests:0,bytes:0,startedAt:Date.now()},a=context(),b=context();
 const budget={requests:2,bytes:5};
 await installFixtureBrowserGuard(a,'http://127.0.0.1:1234',budget,()=>false,usage);
 await installFixtureBrowserGuard(b,'http://127.0.0.1:1234',budget,()=>false,usage);
 assert.equal((await request(a)).status,'fulfilled');
 assert.equal((await request(b)).status,'aborted');
 assert.equal((await request(a)).fetched,undefined);
 assert.equal(usage.requests,2);assert.equal(usage.bytes,3);
});
test('revocation and elapsed time block requests before fetch',async()=>{
 let revoked=false;const c=context(),usage={requests:0,bytes:0,startedAt:Date.now()-1000};
 await installFixtureBrowserGuard(c,'http://127.0.0.1:1234',{requests:4,bytes:100,durationMs:100},()=>revoked,usage);
 assert.equal((await request(c)).fetched,undefined);
 usage.startedAt=Date.now();revoked=true;
 assert.equal((await request(c)).fetched,undefined);
});
test('page budget counts navigation across browsers and stops midway without another fetch',async()=>{
 const usage={requests:0,bytes:0,pages:0,startedAt:Date.now()},a=context(),b=context();
 const budget={requests:10,bytes:100,pages:2,durationMs:60000};
 await installFixtureBrowserGuard(a,'http://127.0.0.1:1234',budget,()=>false,usage);
 await installFixtureBrowserGuard(b,'http://127.0.0.1:1234',budget,()=>false,usage);
 async function navigate(c){
  let fetched=false,fulfilled=false;
  await c.handler({request:()=>({url:()=> 'http://127.0.0.1:1234/x',method:()=> 'GET',isNavigationRequest:()=>true}),
   async fetch(){fetched=true;return {status:()=>200,body:async()=>Buffer.from('abc'),dispose:async()=>{}};},
   async abort(){},async fulfill(){fulfilled=true;}});
  return {fetched,fulfilled};
 }
 assert.deepEqual(await navigate(a),{fetched:true,fulfilled:true});
 assert.deepEqual(await navigate(b),{fetched:true,fulfilled:true});
 assert.deepEqual(await navigate(a),{fetched:false,fulfilled:false});
 assert.equal(usage.pages,2);assert.equal(usage.requests,2);assert.equal(usage.bytes,6);
 assert.equal(usage.exhausted,true);
});
