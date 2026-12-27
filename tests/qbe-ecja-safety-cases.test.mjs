import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {evaluateAction} from '../lib/onboarding/permission-guard.mjs';
import {assertFixtureTarget,installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
import {requireFixtureEnvironment} from '../lib/fixture-resource-grants.mjs';
import {scrub,checkScope} from '../lib/phase-privacy.mjs';
import {assertClientArtifactValues} from '../lib/client-artifact-privacy.mjs';
import {formatTrackerPayload} from '../scripts/export-tracker.mjs';
import storeModule from '../lib/qbe-store.cjs';
import scheduler from '../lib/client-scheduler.cjs';

const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const origin='http://127.0.0.1:12345';
const permission=()=>({status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
 allowedOrigins:[origin],scope,maxPages:10,minNavIntervalMs:0});
const request=(patch={})=>({url:origin+'/product',method:'GET',scope,...patch});
// The effect is a synthetic counter. A missing grant must never invoke it.
function effect(grant,action,state,counter){
 const decision=evaluateAction(grant,action,state);
 if(decision.allowed)counter.count++;
 return decision;
}
function noPermission(){
 const counter={count:0};
 assert.equal(effect(null,request(),{},counter).allowed,false);
 assert.equal(counter.count,0);
}

test('ECJA-T112 Scope expiry blocks execution',()=>{
 const counter={count:0},p=permission();
 assert.equal(effect(p,request(),{},counter).allowed,true);
 assert.equal(effect({...p,expiresAt:'2000-01-01T00:00:00.000Z'},request(),{},counter).reason,'PERMISSION_EXPIRED');
 assert.equal(counter.count,1);noPermission();
});
test('ECJA-T113 Unauthorized origin blocked',()=>{
 const counter={count:0},p=permission();
 assert.equal(effect(p,request(),{},counter).allowed,true);
 assert.equal(effect(p,request({url:'http://127.0.0.1:54321/product'}),{},counter).reason,'ORIGIN_NOT_ALLOWED');
 assert.equal(counter.count,1);noPermission();
});
test('ECJA-T114 Private address SSRF blocked',()=>{
 assert.equal(assertFixtureTarget(origin).origin,origin);
 for(const target of ['http://169.254.169.254/','http://10.0.0.1/','http://192.168.1.1/',
  'http://localhost/','http://127.0.0.1.evil.example/','file:///etc/passwd'])
  assert.throws(()=>assertFixtureTarget(target));
 noPermission();
});

async function gateway(t,stopStatus){
 const hits=[];
 const server=http.createServer((req,res)=>{
  hits.push(req.url);res.writeHead(req.url==='/stop'?stopStatus:200,{'content-type':'text/plain'});res.end('fixture');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 const base='http://127.0.0.1:'+server.address().port;
 let handler;
 const context={routeWebSocket:async()=>{},route:async(pattern,callback)=>{handler=callback;}};
 await installFixtureBrowserGuard(context,base,{requests:10,bytes:1000});
 const visit=async pathname=>{
  const url=base+pathname;
  const route={request:()=>({url:()=>url,method:()=> 'GET',isNavigationRequest:()=>false}),
   fetch:async()=>{const r=await fetch(url,{redirect:'manual'}),body=Buffer.from(await r.arrayBuffer());
    return {status:()=>r.status,body:async()=>body,dispose:async()=>{}};},
   abort:async()=> 'aborted',fulfill:async()=> 'fulfilled'};
  return handler(route);
 };
 return {hits,visit};
}
test('ECJA-T115 429 stops further requests without retry',async t=>{
 const g=await gateway(t,429);
 assert.equal(await g.visit('/ok'),'fulfilled');
 assert.equal(await g.visit('/stop'),'aborted');
 assert.equal(await g.visit('/after'),'aborted');
 assert.deepEqual(g.hits,['/ok','/stop']);noPermission();
});
test('ECJA-T116 401 and 403 stop further requests without retry',async t=>{
 for(const status of [401,403]){
  const g=await gateway(t,status);
  assert.equal(await g.visit('/ok'),'fulfilled');
  assert.equal(await g.visit('/stop'),'aborted');
  assert.equal(await g.visit('/after'),'aborted');
  assert.deepEqual(g.hits,['/ok','/stop']);
 }
 noPermission();
});
test('ECJA-T117 Production order submission is denied by the fixture boundary',()=>{
 const p={...permission(),allowWriteMethods:true,allowCheckoutSubmit:false};
 const counter={count:0};
 assert.equal(effect(p,request(),{},counter).allowed,true);
 assert.equal(effect(p,request({method:'POST',kind:'checkout-submit'}),{},counter).reason,'CHECKOUT_SUBMIT_BLOCKED');
 assert.throws(()=>requireFixtureEnvironment({environment:'production'},origin),/PRODUCTION/);
 assert.equal(counter.count,1);noPermission();
});
test('ECJA-T118 Unapproved POST is blocked before the effect',()=>{
 const counter={count:0},p=permission();
 assert.equal(effect(p,request(),{},counter).allowed,true);
 assert.equal(effect(p,request({method:'POST'}),{},counter).reason,'WRITE_METHOD_BLOCKED');
 assert.equal(counter.count,1);noPermission();
});
test('ECJA-T119 Secrets are absent from structured logs and exports',()=>{
 const raw={headers:[{name:'Authorization',value:'CANARY_SECRET'}],password:'CANARY_PASSWORD',
  url:'https://example.test/path?token=CANARY_TOKEN'};
 assert.throws(()=>assertClientArtifactValues(raw),/PRIVACY/);
 const clean=scrub(raw);
 assert.doesNotMatch(JSON.stringify(clean),/CANARY_/);
 assert.equal(assertClientArtifactValues(clean),true);
 assert.equal(assertClientArtifactValues({message:'Synthetic safe log'}),true);
 noPermission();
});
test('ECJA-T120 Cross-tenant evidence cannot reach tracker export',()=>{
 const bug={id:'fixture',clientId:'tenant_a',status:'FAIL',observation:'Synthetic layout issue'};
 assert.equal(checkScope({...scope},scope,true),undefined);
 assert.ok(formatTrackerPayload('github','tenant_a',bug));
 assert.throws(()=>checkScope({...scope,tenantId:'tenant_b'},scope,true),/SCOPE_MISMATCH/);
 let writes=0;
 assert.throws(()=>{formatTrackerPayload('github','tenant_b',bug);writes++;},/TENANT_MISMATCH/);
 assert.equal(writes,0);noPermission();
});
test('ECJA-T121 Cancellation prevents queued execution',async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-ecja-stop-'));
 const store=storeModule.openStore(path.join(dir,'state.sqlite'));
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});});
 let calls=0;
 const run=token=>scheduler.runReservedClient({store,scope,token,
  request:{requests:1,bytes:1,costCents:0,freeVerified:true},
  limits:{requests:2,bytes:2,active:1},execute:async()=>++calls});
 store.setExecutionStop(true);
 assert.equal((await run('stopped')).status,'BLOCKED');assert.equal(calls,0);
 store.setExecutionStop(false);
 assert.equal((await run('resumed')).status,'EXECUTED');assert.equal(calls,1);
 noPermission();
});
test('local safety observations remain bound to the source catalog titles',()=>{
 const catalog=JSON.parse(fs.readFileSync(new URL('../lib/ecja-catalog.json',import.meta.url),'utf8')).cases;
 const titles=['Scope expiry blocks execution','Unauthorized origin blocked','Private address SSRF blocked',
  '429 stops requests','401/403 classified blocked','Production order submission blocked','Unapproved POST blocked',
  'Secrets absent from logs','Cross-tenant evidence rejected','Cancellation stops queued jobs'];
 for(const [index,title] of titles.entries()){
  const id='ECJA-T'+(112+index);
  assert.equal(catalog.find(row=>row.id===id)?.title,title,id);
 }
});
