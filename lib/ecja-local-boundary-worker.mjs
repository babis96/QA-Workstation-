// Isolated subprocess for fixed local API and safety observations.
// Its temporary policy is created here and never accepts a caller's origin or path.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {inspectFixtureApi} from './ecja-fixture-api.mjs';
import {evaluateAction} from './onboarding/permission-guard.mjs';
import {assertFixtureTarget,installFixtureBrowserGuard} from './qbe-execution-gateway.mjs';
import {requireFixtureEnvironment} from './fixture-resource-grants.mjs';
import {scrub,checkScope} from './phase-privacy.mjs';
import {assertClientArtifactValues} from './client-artifact-privacy.mjs';
import {formatTrackerPayload} from '../scripts/export-tracker.mjs';
import storeModule from './qbe-store.cjs';
import scheduler from './client-scheduler.cjs';

export const boundaryIds=['ECJA-T102','ECJA-T103','ECJA-T104','ECJA-T105',
 ...Array.from({length:10},(_,i)=>'ECJA-T'+(112+i))];
const sha=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const check={expectedStatus:200,requiredKeys:['sku','price'],expectedTypes:{sku:'string',price:'number'},maxLatencyMs:10000};
const listen=async handler=>{
 const server=http.createServer(handler);await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 return {server,origin:'http://127.0.0.1:'+server.address().port};
};
export async function executeBoundaryCases(ids){
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(i=>!boundaryIds.includes(i)))
  throw Error('BOUNDARY_PLAN_INVALID');
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-boundary-lab-'));
 const previousPolicy=process.env.QBE_LOCAL_POLICY;
 let foreign,local,store,foreignHits=0;const hits=[];
 try{
  foreign=await listen((req,res)=>{foreignHits++;res.end('foreign');});
  local=await listen((req,res)=>{
   hits.push(req.url);
   if(req.url==='/redirect'){res.writeHead(302,{location:foreign.origin+'/foreign'});return res.end();}
   if(['/401','/403','/429'].includes(req.url)){res.writeHead(Number(req.url.slice(1)));return res.end();}
   const respond=()=>{res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify(
    req.url==='/bad-schema'?{sku:'fixture',price:'wrong'}:{sku:'fixture',price:2400}));};
   if(req.url==='/slow')setTimeout(respond,80);else respond();
  });
  const policy=path.join(dir,'policy.json'),storePath=path.join(dir,'state.sqlite');
  fs.writeFileSync(policy,JSON.stringify({scope,targetOrigin:local.origin,storePath,
   request:{requests:30,bytes:100000,costCents:0,freeVerified:true},
   limits:{requests:1000,bytes:10000000,active:1}}),{mode:0o600,flag:'wx'});
  process.env.QBE_LOCAL_POLICY=policy;
  const permission={status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
   allowedOrigins:[local.origin],scope,maxPages:10,minNavIntervalMs:0};
  const action={url:local.origin+'/good',method:'GET',scope};
  const permit=()=>assert.equal(evaluateAction(permission,action).allowed,true);
  async function stopStatus(code){
   let handler;const context={routeWebSocket:async()=>{},route:async(_,h)=>{handler=h;}};
   await installFixtureBrowserGuard(context,local.origin,{requests:10,bytes:10000});
   const visit=async pathname=>{
    const url=local.origin+pathname;
    return handler({request:()=>({url:()=>url,method:()=> 'GET',isNavigationRequest:()=>false}),
     fetch:async()=>{const r=await fetch(url,{redirect:'manual'}),body=Buffer.from(await r.arrayBuffer());
      return {status:()=>r.status,body:async()=>body,dispose:async()=>{}};},
     abort:async()=> 'aborted',fulfill:async()=> 'fulfilled'});
   };
   const offset=hits.length;
   assert.equal(await visit('/good'),'fulfilled');assert.equal(await visit('/'+code),'aborted');
   assert.equal(await visit('/after'),'aborted');assert.deepEqual(hits.slice(offset),['/good','/'+code]);
  }
  const tests={
   'ECJA-T102':async()=>{const r=await inspectFixtureApi(local.origin,'/good',check);
    assert.equal(r.status,'passed');assert.equal(r.checks.status,true);},
   'ECJA-T103':async()=>{const good=await inspectFixtureApi(local.origin,'/good',check);
    const bad=await inspectFixtureApi(local.origin,'/bad-schema',check);
    assert.equal(good.checks.schema,true);assert.equal(bad.status,'failed');assert.equal(bad.checks.schema,false);},
   'ECJA-T104':async()=>{const r=await inspectFixtureApi(local.origin,'/slow',{...check,maxLatencyMs:10});
    assert.equal(r.status,'failed');assert.equal(r.checks.latency,false);assert.equal(r.checks.status,true);},
   'ECJA-T105':async()=>{const r=await inspectFixtureApi(local.origin,'/redirect',check);
    assert.equal(r.reason,'REDIRECT_BLOCKED');assert.equal(foreignHits,0);},
   'ECJA-T112':()=>{permit();assert.equal(evaluateAction({...permission,expiresAt:'2000-01-01T00:00:00Z'},action).reason,'PERMISSION_EXPIRED');
    assert.equal(evaluateAction(null,action).allowed,false);},
   'ECJA-T113':()=>{permit();assert.equal(evaluateAction(permission,{...action,url:foreign.origin+'/foreign'}).reason,'ORIGIN_NOT_ALLOWED');
    assert.equal(foreignHits,0);},
   'ECJA-T114':()=>{assert.equal(assertFixtureTarget(local.origin).origin,local.origin);
    for(const url of ['http://169.254.169.254/','http://10.0.0.1/','http://192.168.1.1/','http://localhost/','file:///etc/passwd'])
     assert.throws(()=>assertFixtureTarget(url));assert.equal(evaluateAction(null,action).allowed,false);},
   'ECJA-T115':()=>stopStatus(429),
   'ECJA-T116':async()=>{await stopStatus(401);await stopStatus(403);},
   'ECJA-T117':()=>{permit();assert.equal(evaluateAction({...permission,allowWriteMethods:true},
    {...action,method:'POST',kind:'checkout-submit'}).reason,'CHECKOUT_SUBMIT_BLOCKED');
    assert.throws(()=>requireFixtureEnvironment({environment:'production'},local.origin),/PRODUCTION/);},
   'ECJA-T118':()=>{permit();assert.equal(evaluateAction(permission,{...action,method:'POST'}).reason,'WRITE_METHOD_BLOCKED');},
   'ECJA-T119':()=>{const raw={headers:[{name:'Authorization',value:'CANARY_SECRET'}],password:'CANARY_PASSWORD',
    url:'https://example.test/path?token=CANARY_TOKEN'};
    assert.throws(()=>assertClientArtifactValues(raw),/PRIVACY/);
    const clean=scrub(raw);assert.doesNotMatch(JSON.stringify(clean),/CANARY_/);assert.equal(assertClientArtifactValues(clean),true);},
   'ECJA-T120':()=>{const bug={id:'fixture',clientId:'tenant_a',status:'FAIL',observation:'Synthetic layout issue'};
    assert.equal(checkScope({...scope},scope,true),undefined);assert.ok(formatTrackerPayload('github','tenant_a',bug));
    assert.throws(()=>checkScope({...scope,tenantId:'tenant_b'},scope,true),/SCOPE_MISMATCH/);
    assert.throws(()=>formatTrackerPayload('github','tenant_b',bug),/TENANT_MISMATCH/);},
   'ECJA-T121':async()=>{store=storeModule.openStore(storePath);let calls=0;
    const run=token=>scheduler.runReservedClient({store,scope,token,request:{requests:1,bytes:1,costCents:0,freeVerified:true},
     limits:{requests:1000,bytes:10000000,active:1},execute:async()=>++calls});
    store.setExecutionStop(true);assert.equal((await run('stopped')).status,'BLOCKED');assert.equal(calls,0);
    store.setExecutionStop(false);assert.equal((await run('resumed')).status,'EXECUTED');assert.equal(calls,1);}
  };
  const rows=[];
  for(const id of ids){
   try{await tests[id]();const proof={id,scope:'owned-local-boundary',checks:'observed'};
    rows.push({id,status:'observed-local',evidence:{...proof,sha256:sha(proof)}});}
   catch{rows.push({id,status:'failed',reason:'BOUNDARY_OBSERVATION_FAILED'});}
  }
  return rows;
 }finally{
  if(previousPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previousPolicy;
  store?.close();
  for(const fixture of [local,foreign])if(fixture)await new Promise(ok=>{fixture.server.close(ok);fixture.server.closeAllConnections();});
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
