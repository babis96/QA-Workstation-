import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { startWorkspaceServer } from '../../lib/universal-qa/workspace-server.mjs';
import { encodePng } from '../../lib/universal-qa/visual.mjs';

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
    const stack=await call(operator,'/v1/examples/stack');
    assert.equal(stack.status,200);
    const stackPlan=await call(operator,'/v1/plans',{profile:stack.body.profile,
      grant:{id:'stack-grant',tenant:'tenant',project:'project',build:'fixture',origin:app.fixtureOrigin,
        environment:'fixture',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0,
        paths:stack.body.paths,actions:stack.body.actions},cases:stack.body.cases});
    assert.equal(stackPlan.status,200);
    assert.equal((await call(operator,'/v1/runs',{id:'stack-run',planDigest:stackPlan.body.planDigest})).status,200);
    assert.equal((await call(runner,'/v1/runs/stack-run/execute',{revision:1,driver:'stack'})).status,202);
    let stackRun;
    for(let i=0;i<100;i++){
      stackRun=await call(operator,'/v1/runs/stack-run');
      if(!['queued','running'].includes(stackRun.body.state))break;
      await new Promise(resolve=>setTimeout(resolve,50));
    }
    assert.equal(stackRun.body.state,'reconciled');assert.equal(stackRun.body.report.summary.counts.PASS,1);
    const dataExample=await call(operator,'/v1/examples/data');
    assert.equal(dataExample.status,200);assert.equal(dataExample.body.driver,'data');
    const dataPlan=await call(operator,'/v1/plans',{profile:dataExample.body.profile,
      grant:{id:'data-grant',tenant:'tenant',project:'project',build:'fixture',origin:app.fixtureOrigin,
        environment:'fixture',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0,
        paths:dataExample.body.paths,actions:dataExample.body.actions},cases:dataExample.body.cases});
    assert.equal(dataPlan.status,200);
    assert.equal((await call(operator,'/v1/runs',{id:'data-run',planDigest:dataPlan.body.planDigest})).status,200);
    assert.equal((await call(runner,'/v1/runs/data-run/execute',{revision:1,driver:'data'})).status,202);
    let dataRun;
    for(let i=0;i<100;i++){
      dataRun=await call(operator,'/v1/runs/data-run');
      if(!['queued','running'].includes(dataRun.body.state))break;
      await new Promise(resolve=>setTimeout(resolve,50));
    }
    assert.equal(dataRun.body.state,'reconciled');assert.equal(dataRun.body.report.summary.counts.PASS,1);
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
    const collection={info:{schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},
      item:[{request:{method:'GET',url:'https://staging.example.com/items/2'}}]};
    const postman={grantId:'api-grant',collection,selections:[{item:'0',variables:{},status:200}]};
    const imported=await call(operator,'/v1/postman/draft',postman);
    assert.equal(imported.status,200);assert.equal(imported.body.cases[0].path,'/items/2');
    assert.equal((await call(runner,'/v1/postman/draft',postman)).status,401);
    input.requests[0].parameters.id=3;
    assert.equal((await call(operator,'/v1/openapi/draft',input)).body.cases.length,0);
  }finally{await app?.close();store?.close();rmSync(dir,{recursive:true,force:true});}
});

test('studio library HTTP endpoints enforce roles and bind approved plans',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-studio-http-'));let app;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=(role,subject=role,project='project')=>issueToken(key,{role,subject,tenant:'tenant',project});
    const operator=token('operator'),reviewer=token('reviewer');
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    const call=async(t,path,data)=>{
      const r=await fetch(app.url+path,{method:data===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+t,...(data===undefined?{}:{'content-type':'application/json'})},
        ...(data===undefined?{}:{body:JSON.stringify(data)})});
      return {status:r.status,body:await r.json()};
    };
    const png=encodePng(1,1,Buffer.from([1,2,3,255])).toString('base64');
    const context={browser:'chromium',browserVersion:'v1',fontRevision:'f1',frame:'home',scale:1,
      theme:'light',viewportHeight:1,viewportWidth:1};
    const visual=await call(operator,'/v1/visual/baselines',{expectedRevision:0,
      input:{id:'home',context,policy:{threshold:0,masks:[],maxRatio:0},png}});
    assert.equal(visual.status,200);
    assert.equal((await call(reviewer,'/v1/visual/baselines/home/1')).body.png,png);
    assert.equal((await call(reviewer,'/v1/visual/baselines/home/1/approve',{digest:visual.body.proposal.digest})).status,200);
    const compared=await call(operator,'/v1/visual/baselines/home/1/compare',{input:{context,png}});
    assert.equal(compared.body.receipt.metrics.verdict,'PASS');
    assert.equal((await call(operator,'/v1/visual/comparisons/'+compared.body.receipt.id)).body.png,png);
    const input={id:'form1',title:'Form',requirements:['REQ-1'],scenario:{version:1,
      variables:{name:'Sample'},steps:[{op:'goto',path:'/studio'},{op:'fill',target:'name',variable:'name'},
        {op:'expectValue',target:'name',variable:'name'}]}};
    const saved=await call(operator,'/v1/studio/versions',{input,expectedRevision:0});
    assert.equal(saved.status,200);const v=saved.body;
    assert.equal((await call(reviewer,'/v1/studio/versions',{input,expectedRevision:1})).status,401);
    assert.equal((await call(token('operator','outside','other'),'/v1/studio/versions')).body.length,0);
    assert.equal((await call(operator,'/v1/studio/versions/form1/1')).body.digest,v.digest);
    assert.equal((await call(operator,'/v1/studio/versions/form1/1/submit',{digest:v.digest})).status,200);
    assert.equal((await call(reviewer,'/v1/studio/versions/form1/1/approve',{digest:v.digest})).body.state,'approved');
    const info=(await call(operator,'/v1/info')).body;
    const grant={id:'fixture-grant',tenant:'tenant',project:'project',build:'fixture',origin:info.fixtureOrigin,
      environment:'fixture',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0,
      paths:['/studio'],actions:['validate']};
    const plan=await call(operator,'/v1/plans',{profile:'website',grant,cases:[{id:'case1',path:'/studio',
      capability:'studio',scenario:v.scenario,studioSource:{id:v.id,revision:v.revision,digest:v.digest},
      steps:[{action:'validate',target:'studioMismatches',compare:'equals',expected:0}]}]});
    assert.equal(plan.status,200);assert.equal(plan.body.plan.cases[0].studioSource.digest,v.digest);
  }finally{await app?.close();rmSync(dir,{recursive:true,force:true});}
});
