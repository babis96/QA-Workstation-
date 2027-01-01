import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { mkdtempSync,writeFileSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { publicIPv4,requestPinnedRest,executeAuthorizedRest } from '../../lib/universal-qa/authorized-rest.mjs';
import { restAuthorization,stagingOrigin } from '../../lib/universal-qa/rest-authorization.mjs';
import { buildReport } from '../../lib/universal-qa/evidence.mjs';
import { reportHtml } from '../../lib/universal-qa/report-export.mjs';

const origin='https://api.example.com';
const identity={tenant:'tenant',project:'project'};
const grant=()=>({id:'staging-grant',...identity,build:'build-v1',origin,paths:['/health','/items'],
  actions:['read'],environment:'staging',revision:1,expiresAt:Date.now()+600000,revoked:false,costCents:0});
const auth=()=>({grant:grant(),approval:{approver:'client-owner',reference:'approval-1',approvedAt:Date.now()-1},
  limits:{maxRequests:3,maxBytes:1000,timeoutMs:5000},credentialFile:null,freeVerified:true});
function plan(g=grant()){
  return compilePlan({profile:profileFor('api'),grant:g,cases:[
    {id:'health',path:'/health',capability:'rest',steps:[{action:'read',target:'status',compare:'equals',expected:200}]},
    {id:'items',path:'/items',capability:'rest',scenario:{schema:{type:'object',required:['count'],
      properties:{count:{type:'integer'}},additionalProperties:false}},
      steps:[{action:'read',target:'status',compare:'equals',expected:200},
        {action:'read',target:'schemaMismatches',compare:'equals',expected:0}]}]});
}
const lookup=async()=>[{address:'93.184.216.34',family:4}];
function mocked({status=200,body='{"count":2}',headers={'content-type':'application/json'},seen=[]}={}){
  return {lookup,request(options,callback){
    seen.push(options);
    const req=new EventEmitter();
    req.end=()=>queueMicrotask(()=>{
      const res=Readable.from([Buffer.from(body)]);res.statusCode=status;res.headers=headers;callback(res);
    });
    return req;
  }};
}
test('staging grant requires explicit scoped approval, private credentials and bounded budgets',()=>{
  const a=auth();assert.equal(restAuthorization(a,identity).grant.id,'staging-grant');
  for(const bad of ['http://api.example.com','https://127.0.0.1','https://localhost','https://api.local',
    'https://user@api.example.com','https://api.example.com:8443'])assert.throws(()=>stagingOrigin(bad),/REST_ORIGIN/);
  for(const change of [x=>x.freeVerified=false,x=>x.grant.tenant='other',x=>x.grant.environment='production',
    x=>x.grant.actions=['read','delete'],x=>x.limits.maxRequests=201,x=>x.approval.approvedAt=Date.now()+10000]){
    const b=auth();change(b);assert.throws(()=>restAuthorization(b,identity));
  }
  for(const address of ['127.0.0.1','10.1.1.1','172.31.0.1','192.168.1.1','169.254.1.1',
    '100.64.0.1','198.51.100.1','203.0.113.1','224.1.1.1','::1'])assert.equal(publicIPv4(address),false,address);
  assert.equal(publicIPv4('93.184.216.34'),true);
});
test('pinned transport rejects mixed DNS, redirects, authorization failures and oversized bodies',async()=>{
  const arg={origin,path:'/items',maxBytes:100,signal:AbortSignal.timeout(3000),credential:'secret-token'};
  const seen=[];await requestPinnedRest(arg,mocked({seen}));
  assert.equal(seen[0].rejectUnauthorized,true);assert.equal(seen[0].servername,'api.example.com');
  assert.equal(seen[0].headers.authorization,'Bearer secret-token');
  seen[0].lookup('ignored',{},(err,address,family)=>{assert.ifError(err);assert.equal(address,'93.184.216.34');assert.equal(family,4);});
  await assert.rejects(requestPinnedRest(arg,{...mocked(),lookup:async()=>[
    {address:'93.184.216.34',family:4},{address:'127.0.0.1',family:4}]}),/DNS_DENIED/);
  for(const status of [301,302,401,403,429])
    await assert.rejects(requestPinnedRest(arg,mocked({status})),/RESPONSE_BLOCKED/);
  await assert.rejects(requestPinnedRest({...arg,maxBytes:2},mocked()),/BYTE_LIMIT/);
  await assert.rejects(requestPinnedRest(arg,mocked({headers:{'content-encoding':'gzip'}})),/RESPONSE_BLOCKED/);
  await assert.rejects(requestPinnedRest({...arg,path:'/a/../secret'},mocked()));
});
test('authorized execution stores only summaries and enforces durable budget and revocation',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-rest-'));let store;
  try{
    const keyFile=join(dir,'key');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=role=>issueToken(key,{...identity,role,subject:role});
    store=openWorkspaceStore({file:join(dir,'workspace.sqlite'),key});
    const owner=token('owner'),operator=token('operator'),runner=token('runner');
    assert.throws(()=>store.registerRestGrant(operator,auth()),/AUTH_DENIED/);
    const a=auth();const reg=store.registerRestGrant(owner,a);
    assert.equal(reg.authenticated,false);assert.equal(store.listRestGrants(operator).length,1);
    const p=plan(a.grant);store.savePlan(operator,p);
    const q=store.enqueue(operator,{id:'run-one',planDigest:p.digest}),lease=store.claim(runner,q.id,q.revision);
    const config=store.authorizedRestConfig(runner,q.id,lease.secret);
    const output=await executeAuthorizedRest({plan:lease.plan,grant:lease.plan.grant,run:q.id,authorization:config,
      reserve:path=>store.reserveRestRequest(runner,q.id,lease.secret,path)},mocked({body:'{"count":2,"secret":"sensitive"}'}));
    assert.equal(output.summary.counts.PASS,2);assert.equal(output.summary.counts.FAIL,1);
    assert.ok(!JSON.stringify(output).includes('sensitive'));
    assert.throws(()=>store.reserveRestRequest(runner,q.id,lease.secret,'/health'),/REPLAY/);
    const done=store.complete(runner,q.id,lease.secret,output);
    assert.equal(done.report.environment,'staging');assert.ok(reportHtml(done.report,{language:'en'}).includes('Authorized staging'));
    const q2=store.enqueue(operator,{id:'run-two',planDigest:p.digest}),l2=store.claim(runner,q2.id,q2.revision);
    store.reserveRestRequest(runner,q2.id,l2.secret,'/health');
    assert.throws(()=>store.reserveRestRequest(runner,q2.id,l2.secret,'/items'),/REST_BUDGET/);
    store.revokeGrant(owner,a.grant.id);
    assert.equal(store.listRestGrants(owner).length,0);
    assert.throws(()=>store.checkLease(runner,q2.id,l2.secret));
    assert.throws(()=>store.savePlan(operator,p),/GRANT_REVOKED/);
    assert.ok(store.verifyAudit(owner).events>5);
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
test('private bearer is read from owner-only file and never exposed in public grant',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-secret-'));
  try{
    const file=join(dir,'bearer');writeFileSync(file,'secret-token\n',{mode:0o600});
    const a=auth();a.credentialFile=file;
    assert.equal(restAuthorization(a,identity).credentialFile,file);
    writeFileSync(file,'bad\nheader',{mode:0o600});
    assert.throws(()=>restAuthorization(a,identity),/REST_CREDENTIAL/);
  }finally{rmSync(dir,{recursive:true,force:true});}
});

test('web-source authorization cannot be reused as a REST grant or vice versa',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-web-grant-'));let store;
  try{
    createKeyFile(join(dir,'key'));const key=loadKey(join(dir,'key'));
    const token=role=>issueToken(key,{...identity,role,subject:role});
    store=openWorkspaceStore({file:join(dir,'db'),key});
    const a=auth();a.purpose='web-source';store.registerRestGrant(token('owner'),a);
    assert.throws(()=>store.savePlan(token('operator'),plan(a.grant)),/REST_SCOPE/);
    const p=compilePlan({profile:profileFor('website'),grant:a.grant,cases:[{id:'home',path:'/health',
      capability:'source-document',steps:[{action:'read',target:'titlePresent',compare:'equals',expected:true}]}]});
    assert.equal(store.savePlan(token('operator'),p),p.digest);
    const unsupported=compilePlan({profile:profileFor('website'),grant:a.grant,matrix:['firefox'],
      cases:[{id:'home',path:'/health',capability:'source-document',
        steps:[{action:'read',target:'titlePresent',compare:'equals',expected:true}]}]});
    assert.equal(unsupported.cases[0].executable,false);
    assert.equal(unsupported.cases[0].blockedReason,'browser_matrix_unavailable');
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
