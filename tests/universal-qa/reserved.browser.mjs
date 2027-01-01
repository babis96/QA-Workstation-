import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdtempSync,writeFileSync,appendFileSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { runReservedFixture } from '../../lib/universal-qa/reserved-fixture.mjs';

const require=createRequire(import.meta.url);
const {openStore}=require('../../lib/qbe-store.cjs');
const pw=await import(process.env.PLAYWRIGHT_MODULE||'playwright');

test('real scheduler reserves scope, enforces policy and releases on stop',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-reserved-')),old=process.env.QBE_LOCAL_POLICY;
  const policyFile=join(dir,'policy.json'),storePath=join(dir,'scheduler.sqlite');
  let stopOnRequest=false,tamperOnRequest=false,requests=0;
  const server=createServer((req,res)=>{
    requests++;
    if(tamperOnRequest)appendFileSync(policyFile,' ');
    if(stopOnRequest){
      const store=openStore(storePath);
      try{store.setExecutionStop(true);}finally{store.close();}
    }
    res.setHeader('content-type','application/json');res.end(JSON.stringify({ok:true}));
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  try{
    const origin='http://127.0.0.1:'+server.address().port;
    const grant={id:'grant',tenant:'tenant',project:'project',build:'build',origin,paths:['/item'],
      actions:['read'],environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
    const plan=compilePlan({profile:profileFor('api'),grant,cases:[{id:'item',path:'/item',capability:'rest',
      steps:[{action:'read',target:'status',compare:'equals',expected:200}]}]});
    const policy={scope:{tenantId:'tenant',orderId:'project',runId:'run'},targetOrigin:origin,storePath,
      request:{requests:3,bytes:10000,pages:3,durationMs:10000,costCents:0,freeVerified:true},
      limits:{requests:20,bytes:100000,active:1}};
    const writePolicy=()=>{
      const bytes=JSON.stringify(policy);writeFileSync(policyFile,bytes,{mode:0o600});
      return createHash('sha256').update(bytes).digest('hex');
    };
    process.env.QBE_LOCAL_POLICY=policyFile;
    let policyDigest=writePolicy();
    const args={driver:'api',policyDigest,plan,grant,run:'run'};
    await assert.rejects(runReservedFixture({...args,run:'other'}),/RESERVATION_SCOPE/);
    await assert.rejects(runReservedFixture({...args,policyDigest:'0'.repeat(64)}),/POLICY_CHANGED/);
    await assert.rejects(runReservedFixture({...args,driver:'web'}),/RESERVATION_DRIVER/);
    policy.request.bytes=5_000_001;
    await assert.rejects(runReservedFixture({...args,policyDigest:writePolicy()}),/RESERVATION_BUDGET/);
    policy.request.bytes=10000;policyDigest=writePolicy();args.policyDigest=policyDigest;
    assert.equal(requests,0);
    const result=await runReservedFixture(args);
    assert.equal(result.results[0].verdict,'PASS');assert.equal(requests,1);
    const crudGrant={...grant,actions:['read','submit']};
    const crudPlan=compilePlan({profile:profileFor('saas'),grant:crudGrant,cases:[{
      id:'crud',path:'/item',capability:'crud',steps:[
        {action:'submit',target:'status',compare:'equals',expected:201,
          input:{role:'editor',key:'item',data:{title:'Synthetic',status:'draft'}}},
        {action:'read',target:'status',compare:'equals',expected:200,input:{role:'viewer',key:'item'}}]}]});
    const crud=await runReservedFixture({...args,driver:'crud',plan:crudPlan,grant:crudGrant});
    assert.equal(crud.summary.counts.PASS,2);assert.equal(crud.cleanup.state,'clean');assert.equal(requests,1);
    tamperOnRequest=true;
    await assert.rejects(runReservedFixture(args),/POLICY_CHANGED/);
    tamperOnRequest=false;args.policyDigest=writePolicy();
    stopOnRequest=true;
    await assert.rejects(runReservedFixture(args),/EXECUTION_STOPPED/);
    const store=openStore(storePath);
    try{
      assert.equal(store.getExecutionStopState().stopped,true);
      const {DatabaseSync}=require('node:sqlite');const db=new DatabaseSync(storePath);
      try{
        const row=db.prepare('SELECT count(*) AS n,sum(active) AS active,sum(requests) AS requests FROM reservations').get();
        assert.equal(row.n,4);assert.equal(row.active,0);assert.equal(row.requests,12);
      }finally{db.close();}
    }finally{store.close();}
    await assert.rejects(runReservedFixture(args),/RESERVATION_DENIED|EXECUTION_STOPPED/);
    assert.equal(requests,3);
  }finally{
    if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
    await new Promise(resolve=>server.close(resolve));rmSync(dir,{recursive:true,force:true});
  }
});

test('browser driver uses the native guarded reservation',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-reserved-browser-')),old=process.env.QBE_LOCAL_POLICY;
  const server=createServer((req,res)=>{res.setHeader('content-type','text/html');
    res.end('<!doctype html><html lang="en"><title>Fixture</title><main><h1>Fixture</h1><form><label>Name<input required></label></form></main></html>');});
  server.listen(0,'127.0.0.1');await once(server,'listening');let browser;
  try{
    const origin='http://127.0.0.1:'+server.address().port,storePath=join(dir,'scheduler.sqlite');
    const grant={id:'grant',tenant:'tenant',project:'project',build:'build',origin,paths:['/'],actions:['read'],
      environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
    const plan=compilePlan({profile:profileFor('website'),grant,cases:[{id:'home',path:'/',capability:'navigation',
      steps:[{action:'read',target:'page',compare:'equals',expected:200}]}]});
    const bytes=JSON.stringify({scope:{tenantId:'tenant',orderId:'project',runId:'run'},targetOrigin:origin,storePath,
      request:{requests:10,bytes:100000,pages:3,durationMs:10000,costCents:0,freeVerified:true},
      limits:{requests:100,bytes:1000000,active:1}});
    const file=join(dir,'policy.json');writeFileSync(file,bytes,{mode:0o600});process.env.QBE_LOCAL_POLICY=file;
    const policyDigest=createHash('sha256').update(bytes).digest('hex');
    browser=await pw.chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,args:['--no-sandbox']});
    const result=await runReservedFixture({driver:'web',policyDigest,plan,grant,run:'run',browser,startPath:'/'});
    assert.equal(result.results[0].verdict,'PASS');assert.ok(result.inspection.usage.requests>=1);
    const qualityPlan=compilePlan({profile:profileFor('website'),grant,cases:[{id:'timing',path:'/',capability:'performance',
      steps:[{action:'read',target:'ttfbMs',compare:'atMost',expected:10000}]}]});
    const quality=await runReservedFixture({driver:'quality',policyDigest,plan:qualityPlan,grant,run:'run',browser});
    assert.equal(quality.results[0].verdict,'PASS');
    const formGrant={...grant,actions:['validate']};
    const formPlan=compilePlan({profile:profileFor('website'),grant:formGrant,cases:[{id:'form',path:'/',capability:'forms',
      steps:[{action:'validate',target:'formMismatches',compare:'atMost',expected:0}]}]});
    const forms=await runReservedFixture({driver:'forms',policyDigest,plan:formPlan,grant:formGrant,run:'run',browser});
    assert.equal(forms.results[0].verdict,'PASS');
  }finally{
    await browser?.close();
    if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
    await new Promise(resolve=>server.close(resolve));rmSync(dir,{recursive:true,force:true});
  }
});
