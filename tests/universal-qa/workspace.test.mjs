import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync,readFileSync,writeFileSync,symlinkSync,statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash,randomBytes } from 'node:crypto';
import { createKeyFile,loadKey,issueToken,verifyToken } from '../../lib/universal-qa/auth.mjs';
import { privateFile } from '../../lib/universal-qa/private-files.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { compilePlan,profileFor,digest } from '../../lib/universal-qa/contracts.mjs';
import { executeLocalCrud } from '../../lib/universal-qa/crud-fixture.mjs';
import { buildReport,redact } from '../../lib/universal-qa/evidence.mjs';
import { executeWorkspaceRun } from '../../lib/universal-qa/workspace-runner.mjs';

function setup(){
  const dir=mkdtempSync(join(tmpdir(),'uqa-workspace-')),keyFile=join(dir,'key'),file=join(dir,'workspace.sqlite');
  createKeyFile(keyFile);const key=loadKey(keyFile);let now=Date.now();
  const clock=()=>now,store=openWorkspaceStore({file,key,clock});
  const token=(role,subject=role,tenant='tenant',project='project')=>issueToken(key,{role,subject,tenant,project},now);
  const grant={id:'grant',tenant:'tenant',project:'project',build:'build',origin:'http://127.0.0.1:12345',
    paths:['/records'],actions:['read','submit','update','delete'],environment:'fixture',revision:1,
    expiresAt:now+600000,revoked:false,costCents:0};
  const plan=compilePlan({profile:profileFor('saas'),grant,cases:[{id:'crud',path:'/records',capability:'crud',steps:[
    {action:'submit',target:'status',compare:'equals',expected:201,input:{role:'editor',key:'item',
      data:{title:'Contact alice@example.test',status:'draft'}}},
    {action:'read',target:'status',compare:'equals',expected:200,input:{role:'viewer',key:'item'}}
  ]}]});
  return {dir,key,file,store,token,grant,plan,clock,advance:n=>{now+=n;},
    close(){store.close();rmSync(dir,{recursive:true,force:true});}};
}

test('signed scoped identities reject forgery, expiry, wrong roles and unsafe key files',()=>{
  const x=setup();
  try{
    const keyFile=join(x.dir,'key'),key=loadKey(keyFile);
    assert.equal(statSync(keyFile).mode&0o077,0);
    const token=x.token('owner');assert.equal(verifyToken(key,token,x.clock()).role,'owner');
    assert.throws(()=>verifyToken(randomBytes(32),token,x.clock()),/AUTH_DENIED/);
    assert.throws(()=>verifyToken(key,token+'x',x.clock()),/AUTH_DENIED/);
    assert.throws(()=>verifyToken(key,token,x.clock()+3600000),/AUTH_DENIED/);
    assert.throws(()=>x.store.savePlan(x.token('recipient'),x.plan),/AUTH_DENIED/);
    assert.throws(()=>x.store.savePlan(x.token('operator','other','other','project'),x.plan),/PLAN_SCOPE/);
    const link=join(x.dir,'link');symlinkSync(keyFile,link);
    assert.throws(()=>loadKey(link),/PRIVATE_FILE/);
    assert.throws(()=>privateFile('/tmp/public-uqa.sqlite',{createFile:true}),/PRIVATE_DIRECTORY/);
    assert.equal(redact({email:'a@example.test',password:'secret',note:'Bearer abc.def'}).email,'[redacted]');
  }finally{x.close();}
});

test('persistent lifecycle enforces leases, independent review, recipient and retention',()=>{
  const x=setup(),s=x.store,owner=x.token('owner'),operator=x.token('operator'),runner=x.token('runner'),
    reviewer=x.token('reviewer'),recipient=x.token('recipient','client'),other=x.token('recipient','other');
  try{
    s.savePlan(operator,x.plan);
    const q=s.enqueue(operator,{id:'run',planDigest:x.plan.digest,retentionMs:5000});
    assert.equal(s.enqueue(operator,{id:'run',planDigest:x.plan.digest,retentionMs:5000}).revision,q.revision);
    assert.throws(()=>s.enqueue(operator,{id:'run',planDigest:x.plan.digest,retentionMs:6000}),/RUN_CONFLICT/);
    assert.throws(()=>s.claim(runner,'run',0),/RUN_CONFLICT/);
    const claim=s.claim(runner,'run',q.revision,10000);
    assert.throws(()=>s.claim(runner,'run',q.revision,10000),/RUN_CONFLICT/);
    assert.throws(()=>s.checkLease(runner,'run','0'.repeat(64)),/LEASE_DENIED/);
    const output=executeLocalCrud({plan:x.plan,grant:x.grant,run:'run'});
    const bad=structuredClone(output);bad.evidence[0].response.status=999;
    assert.throws(()=>s.complete(runner,'run',claim.secret,bad),/EVIDENCE_CHANGED/);
    const missing=structuredClone(output);missing.results.pop();
    assert.throws(()=>s.complete(runner,'run',claim.secret,missing),/REPORT_COVERAGE/);
    const completed=s.complete(runner,'run',claim.secret,output);
    assert.equal(completed.state,'reconciled');assert.equal(completed.report.summary.counts.PASS,2);
    assert.ok(!JSON.stringify(completed.report).includes('alice@example.test'));
    assert.throws(()=>s.review(x.token('reviewer','operator'),'run',completed.revision,completed.reportDigest,'approve'),/REVIEW_DENIED/);
    assert.throws(()=>s.review(x.token('reviewer','runner'),'run',completed.revision,completed.reportDigest,'approve'),/REVIEW_DENIED/);
    assert.throws(()=>s.review(reviewer,'run',completed.revision,'0'.repeat(64),'approve'),/REVIEW_DENIED/);
    const approved=s.review(reviewer,'run',completed.revision,completed.reportDigest,'approve');
    const delivery=s.publish(owner,'run',approved.revision,'client',x.clock()+4000);
    assert.equal(s.readDelivery(recipient,delivery.id).reportDigest,completed.reportDigest);
    assert.throws(()=>s.readDelivery(other,delivery.id),/DELIVERY_DENIED/);
    const evidenceId=completed.report.results[0].evidence[0];
    assert.equal(s.getEvidence(recipient,'run',evidenceId,delivery.id).id,evidenceId);
    assert.throws(()=>s.getEvidence(other,'run',evidenceId,delivery.id),/EVIDENCE_DENIED/);
    assert.throws(()=>s.getRun(x.token('operator','other','other','project'),'run'),/NOT_FOUND/);
    s.revokeDelivery(owner,delivery.id);
    assert.throws(()=>s.readDelivery(recipient,delivery.id),/DELIVERY_DENIED/);
    assert.throws(()=>s.getEvidence(recipient,'run',evidenceId,delivery.id),/EVIDENCE_DENIED/);
    const claims=verifyToken(x.key,other,x.clock());s.revokeToken(owner,claims.jti);
    assert.throws(()=>s.readDelivery(other,delivery.id),/AUTH_DENIED/);
    assert.ok(s.verifyAudit(owner).events>=8);
    x.advance(6000);
    assert.equal(s.getRun(owner,'run').report,null);
    assert.throws(()=>s.getEvidence(owner,'run',evidenceId),/EVIDENCE_DENIED/);
    assert.deepEqual(s.purgeExpired(owner),{evidence:2,runs:1});
    assert.equal(s.getRun(owner,'run').state,'expired');
    assert.throws(()=>s.offboard(owner,'wrong'),/OFFBOARD_CONFIRMATION/);
    assert.equal(s.offboard(owner,'tenant/project'),true);
    assert.throws(()=>s.getRun(owner,'run'),/AUTH_DENIED/);
  }finally{x.close();}
});

test('stop and expired leases quarantine uncertain work; missing cleanup cannot be published',()=>{
  const x=setup(),s=x.store,owner=x.token('owner'),runner=x.token('runner'),operator=x.token('operator');
  try{
    s.savePlan(operator,x.plan);
    let q=s.enqueue(operator,{id:'stopped',planDigest:x.plan.digest});
    const lease=s.claim(runner,'stopped',q.revision,1000);
    s.stop(owner,'stopped',lease.revision);
    assert.throws(()=>s.checkLease(runner,'stopped',lease.secret),/LEASE_DENIED/);
    q=s.enqueue(operator,{id:'expired',planDigest:x.plan.digest});
    const expired=s.claim(runner,'expired',q.revision,1000);x.advance(1001);
    assert.throws(()=>s.renew(runner,'expired',expired.secret),/LEASE_DENIED/);
    assert.equal(s.quarantineExpired(owner,'expired',expired.revision).state,'quarantined');
    q=s.enqueue(operator,{id:'dirty',planDigest:x.plan.digest});
    const dirty=s.claim(runner,'dirty',q.revision);
    const output=executeLocalCrud({plan:x.plan,grant:x.grant,run:'dirty'});
    const built=buildReport({plan:x.plan,run:'dirty',output:{...output,cleanup:{state:'quarantined',remaining:1}}});
    assert.equal(built.clean,false);
    const completed=s.complete(runner,'dirty',dirty.secret,{...output,cleanup:{state:'quarantined',remaining:1}});
    assert.equal(completed.state,'quarantined');
    assert.throws(()=>s.review(x.token('reviewer'),'dirty',completed.revision,completed.reportDigest,'approve'),/REVIEW_DENIED/);
  }finally{x.close();}
});

test('actual reserved runner completes into the durable workspace',async()=>{
  const x=setup(),old=process.env.QBE_LOCAL_POLICY;
  try{
    const policyFile=join(x.dir,'policy.json'),policy={scope:{tenantId:'tenant',orderId:'project',runId:'run'},
      targetOrigin:x.grant.origin,storePath:join(x.dir,'scheduler.sqlite'),
      request:{requests:3,bytes:10000,pages:3,durationMs:10000,costCents:0,freeVerified:true},
      limits:{requests:20,bytes:100000,active:1}};
    const bytes=JSON.stringify(policy);writeFileSync(policyFile,bytes,{mode:0o600});process.env.QBE_LOCAL_POLICY=policyFile;
    const policyDigest=createHash('sha256').update(bytes).digest('hex');
    x.store.savePlan(x.token('operator'),x.plan);
    const q=x.store.enqueue(x.token('operator'),{id:'run',planDigest:x.plan.digest});
    const result=await executeWorkspaceRun({store:x.store,token:x.token('runner'),id:'run',revision:q.revision,
      driver:'crud',policyDigest});
    assert.equal(result.state,'reconciled');assert.equal(result.report.summary.counts.PASS,2);
    const reopened=openWorkspaceStore({file:x.file,key:x.key,clock:x.clock});
    try{assert.equal(reopened.getRun(x.token('owner'),'run').reportDigest,result.reportDigest);}
    finally{reopened.close();}
  }finally{
    if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
    x.close();
  }
});

test('maintenance expires abandoned plans and clears retained private scenario data',()=>{
  const x=setup();
  try{
    x.store.savePlan(x.token('operator'),x.plan);
    x.store.enqueue(x.token('operator'),{id:'abandoned',planDigest:x.plan.digest});
    x.advance(86400001);x.store.maintain();
    assert.equal(x.store.getRun(x.token('owner'),'abandoned').state,'expired');
    assert.throws(()=>x.store.enqueue(x.token('operator'),{id:'new',planDigest:x.plan.digest}),/PLAN_NOT_FOUND/);
    assert.ok(x.store.verifyAudit(x.token('owner')).events>=3);
  }finally{x.close();}
});

test('reserved browser matrix reports unavailable engines without a false pass',async()=>{
  const x=setup(),old=process.env.QBE_LOCAL_POLICY;
  try{
    const policyFile=join(x.dir,'policy.json'),policy={scope:{tenantId:'tenant',orderId:'project',runId:'matrix-run'},
      targetOrigin:x.grant.origin,storePath:join(x.dir,'scheduler.sqlite'),
      request:{requests:3,bytes:10000,pages:3,durationMs:10000,costCents:0,freeVerified:true},
      limits:{requests:20,bytes:100000,active:1}};
    const bytes=JSON.stringify(policy);writeFileSync(policyFile,bytes,{mode:0o600});process.env.QBE_LOCAL_POLICY=policyFile;
    const policyDigest=createHash('sha256').update(bytes).digest('hex');
    const grant={...x.grant,actions:['read']};
    const plan=compilePlan({profile:profileFor('website'),grant,matrix:['chromium','firefox'],
      cases:[{id:'home',path:'/records',capability:'navigation',
        steps:[{action:'read',target:'page',compare:'equals',expected:200}]}]});
    x.store.savePlan(x.token('operator'),plan);
    const q=x.store.enqueue(x.token('operator'),{id:'matrix-run',planDigest:plan.digest});
    assert.deepEqual(x.store.executionMatrix(x.token('runner'),'matrix-run',q.revision),['chromium','firefox']);
    const result=await executeWorkspaceRun({store:x.store,token:x.token('runner'),id:'matrix-run',
      revision:q.revision,driver:'web',policyDigest,browsers:{chromium:null,firefox:null}});
    assert.equal(result.report.summary.counts.PASS,0);assert.equal(result.report.summary.counts.BLOCKED,1);
  }finally{
    if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
    x.close();
  }
});

test('reserved browser contexts share the page budget across engines',async()=>{
  const x=setup(),old=process.env.QBE_LOCAL_POLICY;
  try{
    const policyFile=join(x.dir,'policy.json'),policy={scope:{tenantId:'tenant',orderId:'project',runId:'budget-run'},
      targetOrigin:x.grant.origin,storePath:join(x.dir,'scheduler.sqlite'),
      request:{requests:10,bytes:10000,pages:3,durationMs:10000,costCents:0,freeVerified:true},
      limits:{requests:20,bytes:100000,active:1}};
    const bytes=JSON.stringify(policy);writeFileSync(policyFile,bytes,{mode:0o600});process.env.QBE_LOCAL_POLICY=policyFile;
    const policyDigest=createHash('sha256').update(bytes).digest('hex');
    const grant={...x.grant,actions:['validate']};
    const plan=compilePlan({profile:profileFor('website'),grant,matrix:['chromium','firefox'],
      cases:[{id:'layout',path:'/records',capability:'responsive',
        steps:[{action:'validate',target:'responsiveMismatches',compare:'equals',expected:0}],
        scenario:{version:1,viewports:[375,1440].map(width=>({width,height:900,maxHorizontalOverflow:0,maxClippedControls:0}))}}]});
    const browser=engine=>({browserType:()=>({name:()=>engine}),async newContext(){
      let handler;const context={async routeWebSocket(){},async route(_pattern,fn){handler=fn;},
        async close(){},async newPage(){return {async setViewportSize(){},async close(){},
          async evaluate(){return {horizontalOverflow:0,clippedControls:0};},
          async goto(url){
            let fulfilled=false;
            await handler({request:()=>({url:()=>url,method:()=> 'GET',isNavigationRequest:()=>true}),
              async fetch(){return {status:()=>200,body:async()=>Buffer.from('ok'),dispose:async()=>{}};},
              async fulfill(){fulfilled=true;},async abort(){}});
            if(!fulfilled)throw Error('blocked');return {status:()=>200};
          }};}};
      return context;
    }});
    x.store.savePlan(x.token('operator'),plan);
    const q=x.store.enqueue(x.token('operator'),{id:'budget-run',planDigest:plan.digest});
    const result=await executeWorkspaceRun({store:x.store,token:x.token('runner'),id:'budget-run',revision:q.revision,
      driver:'responsive',policyDigest,browsers:{chromium:browser('chromium'),firefox:browser('firefox')}});
    assert.equal(result.report.summary.counts.PASS,0);
    assert.equal(result.report.summary.counts.INCONCLUSIVE,1);
  }finally{
    if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
    x.close();
  }
});
