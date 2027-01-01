import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { startWorkspaceServer } from '../../lib/universal-qa/workspace-server.mjs';
import { createEngagement,transitionEngagement } from '../../lib/universal-qa/managed-engagement.mjs';

const day=86400000;
function input(id,prospectId,now){
  return {id,prospectId,scope:['rest-read'],priceCents:25000,currency:'EUR',
    quoteExpiresAt:now+day,dueAt:now+2*day};
}
test('quote binding, expiry and authorization boundaries fail closed',()=>{
  const now=Date.now(),p={id:'p-example',revision:1,assessment:{matched:['rest-read'],unresearched:[],
    proofRuns:[{id:'proof',reportDigest:'a'.repeat(64),expiresAt:now+3*day}]}};
  const draft=createEngagement(input('eng',p.id,now),p,now);
  assert.throws(()=>createEngagement({...input('eng',p.id,now),priceCents:0},p,now),/INPUT/);
  assert.throws(()=>createEngagement({...input('eng',p.id,now),scope:['native-mobile']},p,now),/PROOF/);
  assert.throws(()=>transitionEngagement(draft,'issue',{}, {prospect:{...p,revision:2},now}),/STALE/);
  assert.throws(()=>transitionEngagement(draft,'issue',{}, {prospect:p,now:now+day}),/STATE/);
  const issued=transitionEngagement(draft,'issue',{}, {prospect:p,now});
  const approval={quoteDigest:issued.quoteDigest,reference:'approval-1',targetOrigin:'https://staging.example.com',
    approvedAt:now,expiresAt:now+day};
  for(const patch of [{quoteDigest:'b'.repeat(64)},{targetOrigin:'http://127.0.0.1:1234'},
    {targetOrigin:'https://example.com/path'},{approvedAt:now-1},{expiresAt:now+3*day}]){
    assert.throws(()=>transitionEngagement(issued,'authorize',{...approval,...patch},{prospect:p,now}));
  }
  const authorized=transitionEngagement(issued,'authorize',approval,{prospect:p,now});
  assert.equal(authorized.state,'authorized');
  assert.equal(transitionEngagement(authorized,'close',{}, {prospect:null,now:now+4*day}).state,'closed');
  assert.throws(()=>transitionEngagement({...issued,priceCents:1},'authorize',approval,{prospect:p,now}),/STALE/);
  assert.throws(()=>transitionEngagement(issued,'authorize',approval,{prospect:p,now:now+day}),/AUTHORIZATION/);
});

test('scoped engagement API checks real proof, roles, revisions, revocation and deletion',{timeout:120000},async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-engagement-'));let app;
  try{
    createKeyFile(join(dir,'key.bin'));const key=loadKey(join(dir,'key.bin'));
    const token=(role,subject=role,tenant='tenant')=>issueToken(key,{role,subject,tenant,project:'project'});
    const owner=token('owner'),operator=token('operator'),runner=token('runner'),reviewer=token('reviewer');
    app=await startWorkspaceServer({stateDir:dir,port:0,fixturePort:0});
    async function call(t,path,data){
      const res=await fetch(app.url+path,{method:data===undefined?'GET':'POST',
        headers:{authorization:'Bearer '+t,...(data===undefined?{}:{'content-type':'application/json'})},
        ...(data===undefined?{}:{body:JSON.stringify(data)})});
      return {status:res.status,body:await res.json()};
    }
    async function ok(t,path,data,status=200){
      const r=await call(t,path,data);assert.equal(r.status,status,JSON.stringify(r));return r.body;
    }
    const now=Date.now(),grant={id:'g',tenant:'tenant',project:'project',build:'b',origin:app.fixtureOrigin,
      paths:['/api/items'],actions:['read'],environment:'fixture',revision:1,expiresAt:now+600000,revoked:false,costCents:0};
    const plan=await ok(operator,'/v1/plans',{profile:'api',grant,cases:[{id:'items',path:'/api/items',capability:'rest',
      steps:[{action:'read',target:'status',compare:'equals',expected:200}]}]});
    const q=await ok(operator,'/v1/runs',{id:'proof',planDigest:plan.planDigest});
    await ok(runner,'/v1/runs/proof/execute',{revision:q.revision,driver:'api'},202);
    let r;for(let i=0;i<200;i++){
      r=await ok(operator,'/v1/runs/proof');if(!['queued','running'].includes(r.state))break;
      await new Promise(resolve=>setTimeout(resolve,100));
    }
    assert.equal(r.state,'reconciled');
    await ok(reviewer,'/v1/runs/proof/review',{revision:r.revision,reportDigest:r.reportDigest,decision:'approve'});
    const prospect=await ok(operator,'/v1/prospects',{revision:0,prospect:{name:'Example',
      website:'https://example.com/',segment:'api',needs:[],proofRuns:['proof'],
      sources:[{kind:'docs',url:'https://example.com/docs',observedAt:now,supports:['rest-read']}]}});
    const draft=await ok(operator,'/v1/engagements',input('eng-1',prospect.id,now));
    assert.equal(draft.state,'draft');
    const change=(t,action,revision,input={})=>call(t,'/v1/engagements/eng-1/'+action,{revision,input});
    assert.equal((await change(operator,'issue',1)).status,401);
    assert.equal((await call(token('owner','other','other'),'/v1/engagements/eng-1')).status,404);
    assert.equal((await change(owner,'issue',0)).status,409);
    const issued=await change(owner,'issue',1);assert.equal(issued.status,200);
    const approval={quoteDigest:issued.body.quoteDigest,reference:'approval-1',targetOrigin:'https://staging.example.com',
      approvedAt:Date.now(),expiresAt:now+day};
    assert.equal((await change(owner,'authorize',2,approval)).body.state,'authorized');
    assert.equal((await change(owner,'close',3)).body.state,'closed');
    assert.equal((await change(owner,'delete',4)).body.deleted,true);
    assert.equal((await call(owner,'/v1/engagements/eng-1')).status,404);
    const second=await ok(operator,'/v1/engagements',input('eng-2',prospect.id,now));
    await ok(owner,'/v1/engagements/eng-2/issue',{revision:second.revision,input:{}});
    await ok(owner,'/v1/grants/revoke',{id:'g'});
    const stale=await ok(operator,'/v1/engagements/eng-2');assert.equal(stale.proofCurrent,false);
    const denied=await call(owner,'/v1/engagements/eng-2/authorize',{revision:2,input:{...approval,quoteDigest:second.quoteDigest}});
    assert.equal(denied.status,400);
    assert.equal((await ok(owner,'/v1/engagements/eng-2/cancel',{revision:2,input:{}})).state,'cancelled');
  }finally{await app?.close();rmSync(dir,{recursive:true,force:true});}
});
