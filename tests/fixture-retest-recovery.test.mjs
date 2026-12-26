import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,runRetest} from '../lib/phase-eh-service.mjs';
import {summarizeFixtureFindings} from '../lib/competitive-retest.mjs';
import storeModule from '../lib/qbe-store.cjs';
import delivery from '../lib/qbe-delivery.cjs';

const sha=x=>createHash('sha256').update(x).digest('hex');
const storeModulePath=fileURLToPath(new URL('../lib/qbe-store.cjs',import.meta.url));
async function setup(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-retest-recovery-')),database=path.join(dir,'state.sqlite');
 const prior=process.env.QBE_LOCAL_POLICY,shop=await createShop(0),store=storeModule.openStore(database);
 const originalScope={tenantId:'tenant_a',orderId:'order_a',runId:'first'},nextScope={...originalScope,runId:'second'};
 const policy=path.join(dir,'policy.json'),packageDir=path.join(dir,'published');
 t.after(async()=>{store.close();await shop.close();fs.rmSync(dir,{recursive:true,force:true});
  if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 fs.writeFileSync(policy,JSON.stringify({scope:nextScope,storePath:database,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 const cases=[{id:'cart',path:'/cart',selector:'#total'}],target=shop.url;
 const permission={environment:'local-fixture',storeVersionDigest:'b'.repeat(64),resourceGrants:fixtureResourceGrants('cart'),
  status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(target).origin],scope:nextScope,maxPages:10};
 const executablePaths=process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{};
 const review=await prepareFixtureOrder({store,target,scope:nextScope,permission,cases,executablePaths});
 assert.equal(store.approveFixtureExecution(nextScope,review.authorizationDigest,'reviewer'),true);
 fs.mkdirSync(packageDir);
 const files={};
 for(const n of ['index.html','report.pdf']){const bytes=Buffer.from('fixture '+n);fs.writeFileSync(path.join(packageDir,n),bytes);files[n]=sha(bytes);}
 const scopeDigest='d'.repeat(64),viewport={width:1280,height:720};
 const results=summarizeFixtureFindings([{id:'cart',engine:'chromium',viewport,identity:'chromium:cart',status:'unexpected',
  findings:[{field:'selector',source:'selector',expected:'visible',confirmed:true}]}]);
 fs.writeFileSync(path.join(packageDir,'receipt.json'),JSON.stringify({version:1,scope:originalScope,scopeDigest,
  caseDigest:delivery.canonicalScopeDigest({cases,viewports:[viewport]}),targetDigest:sha(target),
  oracleDigest:delivery.canonicalScopeDigest({bindings:[]}),storeVersionDigest:'a'.repeat(64),summaryVersion:2,results,files}));
 const originalDigest=delivery.inspectPackage(packageDir);
 store.approveDelivery(originalScope,originalDigest,'reviewer');store.recordDelivery(originalScope,originalDigest,scopeDigest);
 const args={store,originalScope,originalDirectory:packageDir,originalDigest,scopeDigest,retestRun:nextScope.runId,
  target,permission,cases,executablePaths};
 return {dir,database,store,shop,originalScope,originalDigest,scopeDigest,executionDigest:review.authorizationDigest,args};
}
async function killWorkerAfterState(x,start){
 const code=`
  const {openStore}=require(process.argv[1]);const [file,scope,digest,run,scopeDigest,execution,start]=process.argv.slice(2);
  const store=openStore(file),c=JSON.parse(scope);
  store.claimFixtureRetest(c,digest,run,scopeDigest,execution);
  if(start==='yes')store.startFixtureRetest(c,run,execution,'worker_a');
  process.stdout.write('READY\\n');setInterval(()=>{},1000);
 `;
 const child=spawn(process.execPath,['-e',code,storeModulePath,x.database,JSON.stringify(x.originalScope),x.originalDigest,
  x.args.retestRun,x.scopeDigest,x.executionDigest,start?'yes':'no'],{stdio:['ignore','pipe','pipe']});
 let stderr='';child.stderr.on('data',v=>stderr+=v);
 const closed=new Promise(resolve=>child.once('close',(code,signal)=>resolve({code,signal})));
 await new Promise((resolve,reject)=>{
  let out='';child.stdout.on('data',v=>{out+=v;if(out.includes('READY'))resolve();});
  child.once('error',reject);child.once('close',code=>reject(Error('worker exited '+code+' '+stderr)));
 });
 child.kill('SIGKILL');const end=await closed;assert.equal(end.signal,'SIGKILL');
}

test('a killed worker after claim resumes once and replays the stored comparison',{timeout:120000},async t=>{
 const x=await setup(t);
 await killWorkerAfterState(x,false);
 const result=await runRetest({...x.args,recover:true});
 assert.equal(result.recovered,true);assert.equal(result.claimConsumed,false);assert.ok(result.audit);
 assert.ok(result.comparison.some(r=>r.engine==='chromium'&&r.status==='resolved'));
 const hits=x.shop.hits.length;
 const replay=await runRetest({...x.args,recover:true});
 assert.equal(replay.audit,null);assert.deepEqual(replay.comparison,result.comparison);assert.equal(x.shop.hits.length,hits);
 await assert.rejects(runRetest(x.args),/RETEST_ALREADY_USED/);
 const db=new DatabaseSync(x.database);
 try{db.prepare("UPDATE fixture_retest_jobs SET result_json='[]' WHERE tenant=? AND ord=?").run('tenant_a','order_a');}
 finally{db.close();}
 await assert.rejects(runRetest({...x.args,recover:true}),/RETEST_RESULT_INVALID/);
 assert.equal(x.shop.hits.length,hits);
});

test('a killed worker after starting cannot repeat an uncertain retest',{timeout:120000},async t=>{
 const x=await setup(t);
 await killWorkerAfterState(x,true);
 const hits=x.shop.hits.length;
 await assert.rejects(runRetest({...x.args,recover:true}),/RETEST_EXECUTION_UNCERTAIN/);
 await assert.rejects(runRetest(x.args),/RETEST_ALREADY_USED/);
 assert.throws(()=>x.store.completeFixtureRetest(x.originalScope,x.args.retestRun,x.executionDigest,'other',
  [{status:'unverified'}]),/RETEST_OWNER_MISMATCH/);
 assert.equal(x.shop.hits.length,hits);
});

test('v22 migration preserves legacy claims and refuses to resume them',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-retest-migration-')),database=path.join(dir,'state.sqlite');
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'first'},digest='a'.repeat(64),scopeDigest='b'.repeat(64),execution='c'.repeat(64);
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 let store=storeModule.openStore(database);
 try{
  store.approveDelivery(scope,digest,'reviewer');store.recordDelivery(scope,digest,scopeDigest);
  assert.equal(store.claimRetest(scope,digest,'second',scopeDigest),true);
 }finally{store.close();}
 const old=new DatabaseSync(database);
 try{old.exec('DROP TABLE fixture_billing_events; DROP TABLE fixture_billing_accounts; DROP TABLE delivery_review_events; DROP TABLE fixture_discovery_pages; DROP TABLE fixture_live_progress; DROP TABLE fixture_retest_jobs; PRAGMA user_version=22');}finally{old.close();}
 store=storeModule.openStore(database);
 try{
  assert.throws(()=>store.claimFixtureRetest(scope,digest,'second',scopeDigest,execution),/RETEST_ALREADY_USED/);
  assert.throws(()=>store.claimFixtureRetest(scope,digest,'second',scopeDigest,execution,{resume:true}),/RETEST_JOB_MISMATCH/);
  assert.equal(store.claimRetest(scope,digest,'third',scopeDigest),false);
 }finally{store.close();}
});
