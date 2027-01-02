import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalCapacity,percentile,validateCapacity } from '../../lib/universal-qa/capacity.mjs';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { startWorkspaceServer } from '../../lib/universal-qa/workspace-server.mjs';
const scenario={version:1,requests:12,warmup:2,concurrency:4,timeoutMs:1000,durationMs:5000,abortAfterErrors:3};
function plan(origin='http://127.0.0.1:12345'){
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin,paths:['/api/items'],actions:['read'],
    environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
  return compilePlan({profile:profileFor('api'),grant,cases:[{id:'cap',path:'/api/items',capability:'capacity',
    scenario,steps:[{action:'read',target:'p95Ms',compare:'atMost',expected:5000},
      {action:'read',target:'errorRatio',compare:'atMost',expected:0}]}]});
}
test('capacity uses bounded concurrent reads and separates warmup from measured samples',async()=>{
  assert.equal(percentile([4,1,3,2],.5),2);
  assert.throws(()=>validateCapacity({...scenario,concurrency:100}),/LIMIT/);
  const p=plan();let active=0,peak=0,calls=0;
  const transport={async fetch(url,opts){
    assert.equal(opts.parallel,true);assert.equal(opts.method,'GET');calls++;active++;peak=Math.max(peak,active);
    await new Promise(r=>setTimeout(r,5));active--;return new Response('{}');
  }};
  const result=await executeLocalCapacity({plan:p,grant:p.grant,run:'run',transport});
  assert.equal(peak,4);assert.equal(calls,14);
  assert.deepEqual(result.results.map(r=>r.verdict),['PASS','PASS']);
  assert.equal(result.evidence[0].phases.sample.completed,12);
  const stopped=await executeLocalCapacity({plan:p,grant:p.grant,run:'stop',transport,isStopped:()=>true});
  assert.equal(stopped.results[0].verdict,'INCONCLUSIVE');
});
test('capacity runs through the reserved workspace worker',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-capacity-'));let app;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=role=>issueToken(key,{role,subject:role,tenant:'t',project:'p'});
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    const call=async(role,path,body)=>{
      const r=await fetch(app.url+path,{method:body===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+token(role),...(body===undefined?{}:{'content-type':'application/json'})},
        ...(body===undefined?{}:{body:JSON.stringify(body)})});return {status:r.status,body:await r.json()};
    };
    const p=plan(app.fixtureOrigin),{digest:_,schema:__,matrix:___}=p;
    const saved=await call('operator','/v1/plans',{profile:'api',grant:p.grant,cases:p.cases});
    assert.equal(saved.status,200,JSON.stringify(saved.body));
    assert.equal((await call('operator','/v1/runs',{id:'cap-run',planDigest:saved.body.planDigest})).status,200);
    assert.equal((await call('runner','/v1/runs/cap-run/execute',{revision:1,driver:'capacity'})).status,202);
    let r;
    for(let i=0;i<100;i++){r=await call('operator','/v1/runs/cap-run');
      if(!['queued','running'].includes(r.body.state))break;await new Promise(x=>setTimeout(x,50));}
    assert.equal(r.body.state,'reconciled',JSON.stringify(r.body));
    assert.equal(r.body.report.summary.counts.PASS,2);
  }finally{await app?.close();rmSync(dir,{recursive:true,force:true});}
});
