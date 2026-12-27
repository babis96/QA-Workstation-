import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeFixtureFindings,compareFixtureFindings,compareRevisions,saveRevision,loadRevision} from '../lib/competitive-retest.mjs';
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'first'},viewport={width:1280,height:720};
const finding=(field,source,actual,confirmed=true)=>({field,source,expected:24,actual,confirmed});
const row=(status,findings=[],id='cart',engine='chromium')=>({id,engine,viewport,identity:engine+':'+id,status,findings});
const run=(runId,version,rows)=>({scope:{...scope,runId},caseDigest:'a'.repeat(64),targetDigest:'b'.repeat(64),oracleDigest:'c'.repeat(64),
 storeVersionDigest:version,summaryVersion:2,results:summarizeFixtureFindings(rows)});
const v1='1'.repeat(64),v2='2'.repeat(64);
test('retest classifies each resolved open and new finding in the same case',()=>{
 const old=run('first',v1,[row('unexpected',[finding('priceMinor','ui',null),finding('totalMinor','ui',22)])]);
 const next=run('second',v2,[row('unexpected',[finding('totalMinor','ui',21),finding('stock','api',9)])]);
 const result=compareFixtureFindings(old,next);
 assert.equal(result.filter(r=>r.status==='resolved').length,1);
 assert.equal(result.filter(r=>r.status==='open').length,1);
 assert.equal(result.filter(r=>r.status==='new').length,1);
 assert.equal(new Set(result.map(r=>r.findingKey)).size,3);
});
test('retest marks unchanged missing or unrelated versions and observations unverified',()=>{
 const old=run('first',v1,[row('unexpected',[finding('priceMinor','ui',null)])]);
 const good=run('second',v2,[row('expected')]);
 for(const damaged of [{...good,storeVersionDigest:v1},{...good,storeVersionDigest:null},
  {...good,scope:{...good.scope,tenantId:'other'}},{...good,scope:{...good.scope,runId:'first'}},
  {...good,caseDigest:'e'.repeat(64)},{...good,targetDigest:'d'.repeat(64)},{...good,oracleDigest:'f'.repeat(64)},
  {...good,results:[]},run('second',v2,[row('skipped')])]){
  const result=compareFixtureFindings(old,damaged);assert.ok(result.length);assert.ok(result.every(r=>r.status==='unverified'));
 }
 assert.deepEqual(compareFixtureFindings({...old,summaryVersion:undefined},good).map(r=>r.status),['unverified']);
 assert.equal(compareFixtureFindings(run('first',v1,[]),run('second',v2,[]))[0].status,'unverified');
});
test('retest refuses duplicate or uncertain findings and detects malformed rows',()=>{
 const next=run('second',v2,[row('expected')]);
 const ambiguous=run('first',v1,[row('unexpected',[finding('priceMinor','ui',10),finding('priceMinor','ui',11)])]);
 assert.equal(compareFixtureFindings(ambiguous,next)[0].status,'unverified');
 const uncertain=run('first',v1,[row('unexpected',[finding('priceMinor','ui',10,false)])]);
 assert.equal(compareFixtureFindings(uncertain,next)[0].status,'unverified');
 assert.throws(()=>summarizeFixtureFindings([row('expected'),row('expected')]),/ROW_INVALID/);
 assert.throws(()=>summarizeFixtureFindings([row('expected',[finding('priceMinor','ui',2)])]),/STATUS_INVALID/);
 assert.throws(()=>compareFixtureFindings({...ambiguous,results:[{...ambiguous.results[0],findings:[]}]},next),/ROW_INVALID/);
});

test('fixture store version is part of the approval digest before traffic',async t=>{
 const fs=(await import('node:fs')).default,os=(await import('node:os')).default,path=(await import('node:path')).default;
 const {executeFixtureOrder}=await import('../lib/phase-eh-service.mjs');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-version-binding-')),prior=process.env.QBE_LOCAL_POLICY;
 const policy=path.join(dir,'policy.json'),scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const {default:storeModule}=await import('../lib/qbe-store.cjs');
 const database=path.join(dir,'state.sqlite'),store=storeModule.openStore(database);
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:database}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const seen=[];store.requireFixtureExecution=(_scope,digest)=>{seen.push(digest);throw Error('STOP_BEFORE_TRAFFIC');};
 const cases=[{id:'cart',path:'/cart',selector:'#total'}],target='http://127.0.0.1:12345/';
 for(const version of [v1,v2])await assert.rejects(executeFixtureOrder({store,scope,target,cases,
  permission:{environment:'local-fixture',storeVersionDigest:version}}),/STOP_BEFORE_TRAFFIC/);
 assert.equal(seen.length,2);assert.notEqual(seen[0],seen[1]);
 await assert.rejects(executeFixtureOrder({store,scope,target,cases,
  permission:{environment:'local-fixture',storeVersionDigest:'not-a-sha'}}),/FIXTURE_STORE_VERSION_INVALID/);
 assert.equal(seen.length,2);
});

test('staging rejects an unbound fixture version before creating a package',async t=>{
 const fs=(await import('node:fs')).default,os=(await import('node:os')).default,path=(await import('node:path')).default;
 const {stageDelivery}=await import('../lib/phase-eh-service.mjs');
 const {default:delivery}=await import('../lib/qbe-delivery.cjs');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-stage-version-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const scoped={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},caseDigest='a'.repeat(64),targetDigest='b'.repeat(64);
 const audit={scope:scoped,synthetic:true,complete:true,viewports:[viewport],caseDigest,targetDigest,oracleDigest:'c'.repeat(64),
  scopeRevision:delivery.canonicalScopeDigest({scope:scoped,caseDigest,targetDigest}),storeVersionDigest:v1,images:[],
  results:['chromium','firefox','webkit'].map(engine=>row('expected',[],'cart',engine))};
 const pending=path.join(dir,'pending');
 await assert.rejects(stageDelivery(audit,{directory:pending}),/FIXTURE_RETEST_BINDING_INVALID/);
 assert.equal(fs.existsSync(pending),false);
});

test('incomparable retest does not consume the one available claim',async t=>{
 const fs=(await import('node:fs')).default,os=(await import('node:os')).default,path=(await import('node:path')).default;
 const {createHash}=await import('node:crypto');
 const {runRetest}=await import('../lib/phase-eh-service.mjs');
 const {default:delivery}=await import('../lib/qbe-delivery.cjs');
 const {default:storeModule}=await import('../lib/qbe-store.cjs');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-retest-no-claim-')),prior=process.env.QBE_LOCAL_POLICY;
 const originalScope={tenantId:'tenant_a',orderId:'order_a',runId:'first'},nextScope={...originalScope,runId:'second'};
 const database=path.join(dir,'state.sqlite'),policy=path.join(dir,'policy.json'),packageDir=path.join(dir,'package');
 const store=storeModule.openStore(database),sha=x=>createHash('sha256').update(x).digest('hex');
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const target='http://127.0.0.1:12345/',cases=[{id:'cart',path:'/cart',selector:'#total'}],dimensions=[viewport];
 const caseDigest=delivery.canonicalScopeDigest({cases,viewports:dimensions}),targetDigest=sha(target),
  oracleDigest=delivery.canonicalScopeDigest({bindings:[]}),scopeDigest='d'.repeat(64);
 const permission={environment:'local-fixture',storeVersionDigest:v1,status:'ACTIVE',expiresAt:new Date(Date.now()+60000).toISOString(),
  allowedOrigins:[new URL(target).origin],scope:nextScope};
 fs.writeFileSync(policy,JSON.stringify({scope:nextScope,storePath:database}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 const policyDigest=sha(fs.readFileSync(policy));
 const grantDigest=delivery.canonicalScopeDigest({scope:nextScope,target,permission,cases,viewports:dimensions,oracleBindings:[],policyDigest});
 store.saveOnboardingResult(nextScope,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:grantDigest,preflightVerified:true,exceptions:[]});store.approveFixtureExecution(nextScope,grantDigest,'reviewer');
 fs.mkdirSync(packageDir);const files={};
 for(const name of ['index.html','report.pdf']){const bytes=Buffer.from('fixture '+name);fs.writeFileSync(path.join(packageDir,name),bytes);files[name]=sha(bytes);}
 const results=summarizeFixtureFindings([row('unexpected',[finding('priceMinor','ui',10)])]);
 fs.writeFileSync(path.join(packageDir,'receipt.json'),JSON.stringify({version:1,scope:originalScope,scopeDigest,
  caseDigest,targetDigest,oracleDigest,storeVersionDigest:v1,summaryVersion:2,results,files}));
 const originalDigest=delivery.inspectPackage(packageDir);store.approveDelivery(originalScope,originalDigest,'reviewer');
 store.recordDelivery(originalScope,originalDigest,scopeDigest);
 const output=await runRetest({store,originalScope,originalDirectory:packageDir,originalDigest,scopeDigest,
  retestRun:nextScope.runId,target,permission,cases});
 assert.equal(output.audit,null);assert.equal(output.claimConsumed,false);
 assert.ok(output.comparison.every(r=>r.status==='unverified'));
 assert.equal(store.claimRetest(originalScope,originalDigest,nextScope.runId,scopeDigest),true);
});

test('saved revisions preserve browser identities across comparisons',async t=>{
 const fs=(await import('node:fs')).default,os=(await import('node:os')).default,path=(await import('node:path')).default;
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-revisions-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const scope={tenantId:'tenant_a',orderId:'order_a'};
 const rows=entries=>entries.map(([browser,status])=>({caseId:'cart',browser,status}));
 const first=rows([['chromium','failed'],['firefox','passed'],['webkit','failed']]);
 const second=rows([['chromium','passed'],['firefox','failed'],['webkit','failed'],['api','passed']]);
 const digest=saveRevision(root,scope,'first',first);
 assert.equal(saveRevision(root,scope,'first',first),digest);
 saveRevision(root,scope,'second',second);
 const prior=loadRevision(root,scope,'first'),current=loadRevision(root,scope,'second');
 assert.ok(prior.every(r=>typeof r.browser==='string'));
 const comparisons=compareRevisions(prior,current);
 assert.ok(comparisons.every(r=>typeof r.browser==='string'));
 assert.deepEqual(Object.fromEntries(comparisons.map(r=>[r.browser,r.state])),
  {api:'passed',chromium:'fixed',firefox:'new',webkit:'recurring'});
 assert.throws(()=>compareRevisions([...first,first[0]],second),/DUPLICATE_RETEST_CASE/);
});
test('revision storage rejects public roots, unsafe files and replacement',async t=>{
 const fs=(await import('node:fs')).default,os=(await import('node:os')).default,path=(await import('node:path')).default;
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-revision-private-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const scope={tenantId:'tenant_a',orderId:'order_a'},rows=[{caseId:'cart',browser:'chromium',status:'failed'}];
 fs.chmodSync(root,0o755);
 assert.throws(()=>saveRevision(root,scope,'first',rows),/PRIVATE_OUTPUT_DIRECTORY_REQUIRED/);
 fs.chmodSync(root,0o700);
 saveRevision(root,scope,'first',rows);
 assert.throws(()=>saveRevision(root,scope,'first',[{...rows[0],status:'passed'}]),/REVISION_IMMUTABLE/);
 const file=path.join(root,fs.readdirSync(root)[0],'first.json'),alias=path.join(root,'alias.json');
 fs.chmodSync(file,0o644);
 assert.throws(()=>loadRevision(root,scope,'first'),/PRIVATE_ARTIFACT_INVALID/);
 fs.chmodSync(file,0o600);fs.linkSync(file,alias);
 assert.throws(()=>loadRevision(root,scope,'first'),/PRIVATE_ARTIFACT_INVALID/);
 fs.unlinkSync(alias);
 const original=fs.readFileSync(file);
 fs.renameSync(file,file+'.bak');fs.symlinkSync(file+'.bak',file);
 assert.throws(()=>loadRevision(root,scope,'first'),/SYMLINK/);
 fs.unlinkSync(file);fs.renameSync(file+'.bak',file);
 assert.deepEqual(fs.readFileSync(file),original);
 assert.throws(()=>loadRevision(root,{tenantId:'tenant_b',orderId:'order_a'},'first'));
 assert.deepEqual(loadRevision(root,scope,'first'),rows);
});
