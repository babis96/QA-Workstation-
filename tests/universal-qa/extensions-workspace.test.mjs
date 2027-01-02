import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { startWorkspaceServer } from '../../lib/universal-qa/workspace-server.mjs';

test('workspace executes custom SaaS rules and drafts OpenAPI without contacting a target',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-extensions-'));let app,store;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=role=>issueToken(key,{role,subject:role,tenant:'tenant',project:'project'});
    const owner=token('owner'),operator=token('operator'),runner=token('runner');
    store=openWorkspaceStore({file:join(dir,'workspace.sqlite'),key});
    const grant={id:'api-grant',tenant:'tenant',project:'project',build:'staging1',
      origin:'https://staging.example.com',environment:'staging',revision:1,expiresAt:Date.now()+600000,
      revoked:false,costCents:0,paths:['/items/2'],actions:['read']};
    store.registerRestGrant(owner,{purpose:'api',grant,credentialFile:null,freeVerified:true,
      approval:{approver:'owner',reference:'approval1',approvedAt:Date.now()-1000},
      limits:{maxBytes:10000,maxRequests:10,timeoutMs:1000}});
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    const call=async(t,path,data)=>{
      const r=await fetch(app.url+path,{method:data===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+t,...(data===undefined?{}:{'content-type':'application/json'})},
        ...(data===undefined?{}:{body:JSON.stringify(data)})});
      return {status:r.status,body:await r.json()};
    };
    const example=await call(operator,'/v1/examples/business');assert.equal(example.status,200);
    const e=example.body,fixtureGrant={id:'fixture-grant',tenant:'tenant',project:'project',build:'fixture',
      origin:app.fixtureOrigin,environment:'fixture',revision:1,expiresAt:Date.now()+600000,revoked:false,
      costCents:0,paths:e.paths,actions:e.actions};
    const plan=await call(operator,'/v1/plans',{profile:e.profile,grant:fixtureGrant,cases:e.cases});
    assert.equal(plan.status,200);
    const queued=await call(operator,'/v1/runs',{id:'business-run',planDigest:plan.body.planDigest});
    assert.equal(queued.status,200);
    assert.equal((await call(runner,'/v1/runs/business-run/execute',{revision:1,driver:'business'})).status,202);
    let run;
    for(let i=0;i<100;i++){
      run=await call(operator,'/v1/runs/business-run');
      if(!['queued','running'].includes(run.body.state))break;
      await new Promise(resolve=>setTimeout(resolve,50));
    }
    assert.equal(run.body.state,'reconciled');assert.equal(run.body.report.summary.counts.PASS,1);
    const input={grantId:'api-grant',spec:{openapi:'3.1.0',paths:{'/items/{id}':{
      parameters:[{name:'id',in:'path',required:true,schema:{type:'integer'}}],
      get:{responses:{200:{content:{'application/json':{schema:{type:'object',properties:{id:{type:'integer'}}}}}}}}
    }}},requests:[{path:'/items/{id}',parameters:{id:2},status:200}]};
    const draft=await call(operator,'/v1/openapi/draft',input);
    assert.equal(draft.status,200);assert.equal(draft.body.cases[0].path,'/items/2');
    assert.equal((await call(runner,'/v1/openapi/draft',input)).status,401);
    input.requests[0].parameters.id=3;
    assert.equal((await call(operator,'/v1/openapi/draft',input)).body.cases.length,0);
  }finally{await app?.close();store?.close();rmSync(dir,{recursive:true,force:true});}
});
