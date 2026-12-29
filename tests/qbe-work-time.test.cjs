'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawn,spawnSync}=require('node:child_process');
const {once}=require('node:events');
const {DatabaseSync}=require('node:sqlite');
const {openStore,SCHEMA_VERSION}=require('../lib/qbe-store.cjs');
const {installWorkTimeSchema,createWorkTime,withMachineTime}=require('../lib/qbe-work-time.cjs');
const scope={tenantId:'tenant',orderId:'order',runId:'run'};
function fixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-time-'));
 const file=path.join(dir,'store.sqlite'),store=openStore(file);
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});});
 return {dir,file,store};
}
function simulated(t,build=true){
 const db=new DatabaseSync(':memory:');installWorkTimeSchema(db);let now={boot:'boot-a',mono:100,wall:1000};
 const tx=fn=>{db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}};
 const clock=()=>({...now});const api=build?createWorkTime(db,tx,c=>[c.tenantId,c.orderId,c.runId],clock):null;
 t.after(()=>db.close());
 return {api,db,tx,clock,set:v=>{now={...now,...v};}};
}
const begin=(api,ctx,id,kind='operator',actor='alice',stage='review')=>
 api.startWorkTime(ctx,{sessionId:id,kind,stage,actor});
const change=(api,ctx,id,revision,action,actor='alice',outcome)=>
 api.transitionWorkTime(ctx,{sessionId:id,revision,action,actor,...(outcome?{outcome}:{})});
test('operator pauses exclude idle time and machine time is reported separately',t=>{
 const {db,tx,clock,set}=simulated(t,false);const api=createWorkTime(db,tx,c=>[c.tenantId,c.orderId,c.runId],clock);
 begin(api,scope,'op');set({mono:140});change(api,scope,'op',1,'pause');
 set({mono:900});change(api,scope,'op',2,'resume');
 begin(api,scope,'machine','machine','runner','audit');set({mono:950});
 change(api,scope,'machine',1,'finish','runner','completed');
 set({mono:1000});change(api,scope,'op',3,'finish','alice','completed');
 const report=api.workTimeReport(scope);
 assert.equal(report.operatorMs,140);assert.equal(report.machineMs,50);
 assert.equal(report.stages.review.operatorMs,140);assert.equal(report.stages.audit.machineMs,50);
 assert.equal(report.eligibleForTargetComparison,true);assert.equal(report.withinThirtyMinutes,true);
 assert.equal(report.certification,'NOT_INDEPENDENTLY_VERIFIED');
 assert.equal(api.workTimeReport({...scope,tenantId:'other'}).sessions.length,0);
});
test('overlap, stale revisions, wrong actors and wrong scopes fail closed',t=>{
 const {api}=simulated(t);begin(api,scope,'first');
 assert.throws(()=>begin(api,{...scope,runId:'other'},'second'),/OPERATOR_BUSY/);
 assert.throws(()=>change(api,scope,'first',1,'pause','other'),/NOT_FOUND/);
 assert.throws(()=>change(api,{...scope,tenantId:'other'},'first',1,'pause'),/NOT_FOUND/);
 change(api,scope,'first',1,'pause');begin(api,scope,'second');
 assert.throws(()=>change(api,scope,'first',1,'resume'),/STALE/);
 assert.throws(()=>change(api,scope,'first',2,'resume'),/OPERATOR_BUSY/);
 assert.throws(()=>api.transitionWorkTime(scope,{sessionId:'second',actor:'alice',revision:1,action:'pause',expectedKind:'machine'}),/NOT_FOUND/);
});
test('interrupted intervals remain incomplete after a clock change',t=>{
 const {api,set}=simulated(t);begin(api,scope,'op');set({boot:'boot-b',mono:5});
 assert.throws(()=>change(api,scope,'op',1,'finish','alice','completed'),/CLOCK_CHANGED/);
 assert.equal(api.workTimeReport(scope).eligibleForTargetComparison,false);
 const abandoned=change(api,scope,'op',1,'abandon');assert.equal(abandoned.state,'incomplete');
 assert.equal(abandoned.elapsedMs,0);assert.equal(api.workTimeReport(scope).withinThirtyMinutes,null);
 begin(api,scope,'next');set({mono:4});
 assert.throws(()=>change(api,scope,'next',1,'pause'),/CLOCK_CHANGED/);
});
test('machine failure is recorded and original error survives',async t=>{
 const {store}=fixture(t),failure=Error('fixture failure');
 await assert.rejects(withMachineTime(store,scope,{sessionId:'machine',stage:'audit'},async()=>{throw failure;}),e=>e===failure);
 const report=store.workTimeReport(scope);assert.equal(report.sessions[0].outcome,'failed');
 assert.equal(report.eligibleForTargetComparison,false);
 assert.equal(await withMachineTime(store,scope,{sessionId:'good',stage:'audit'},async()=>42),42);
});
test('SQLite persists transitions and prevents event updates or deletes',t=>{
 const {file,store}=fixture(t);begin(store,scope,'op');
 const raw=new DatabaseSync(file);
 try{
  assert.throws(()=>raw.exec("UPDATE work_time_events SET action='finish'"),/IMMUTABLE/);
  assert.throws(()=>raw.exec('DELETE FROM work_time_events'),/IMMUTABLE/);
  assert.equal(raw.prepare('SELECT count(*) n FROM work_time_events').get().n,1);
  assert.equal(raw.prepare('PRAGMA user_version').get().user_version,SCHEMA_VERSION);
 }finally{raw.close();}
 const second=openStore(file);
 try{change(second,scope,'op',1,'pause');assert.equal(store.workTimeReport(scope).sessions[0].state,'paused');}
 finally{second.close();}
});
test('schema 28 migrates to 29 without losing existing records',t=>{
 const {file,store}=fixture(t);store.recordEconomics(scope,'review',12);
 const raw=new DatabaseSync(file);
 try{raw.exec('DROP TABLE work_time_events; DROP TABLE work_time_sessions; PRAGMA user_version=28;');}
 finally{raw.close();}
 const reopened=openStore(file);
 try{assert.equal(reopened.economicsSummary('tenant').laborSeconds,12);begin(reopened,scope,'op');}
 finally{reopened.close();}
});
test('concurrent processes cannot start overlapping operator sessions',async t=>{
 const {file}=fixture(t);
 const code=`const {openStore}=require('./lib/qbe-store.cjs');const s=openStore(process.argv[1]);
 try{s.startWorkTime({tenantId:'tenant',orderId:'order',runId:process.argv[2]},
 {sessionId:'op',kind:'operator',stage:'review',actor:'alice'});console.log('started');}
 catch(e){console.log(e.message);}finally{s.close();}`;
 const run=id=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,['-e',code,file,id]);let out='',err='';
  child.stdout.on('data',d=>out+=d);child.stderr.on('data',d=>err+=d);
  child.once('error',reject);child.once('close',status=>status===0?resolve(out.trim()):reject(Error(err)));
 });
 const result=await Promise.all([run('one'),run('two')]);
 assert.deepEqual(result.sort(),['WORK_TIME_OPERATOR_BUSY','started'].sort());
});
test('a killed process leaves an active session that can only be abandoned or closed with a comparable clock',async t=>{
 const {file,store}=fixture(t);
 const code=`const {openStore}=require('./lib/qbe-store.cjs');const s=openStore(process.argv[1]);
 s.startWorkTime({tenantId:'tenant',orderId:'order',runId:'run'},
 {sessionId:'killed',kind:'operator',stage:'review',actor:'alice'});console.log('ready');setInterval(()=>{},1000);`;
 const child=spawn(process.execPath,['-e',code,file]);
 try{
  const [data]=await once(child.stdout,'data');assert.match(data.toString(),/ready/);
 }finally{const closed=once(child,'close');child.kill('SIGKILL');await closed;}
 assert.equal(store.workTimeReport(scope).sessions[0].state,'active');
 change(store,scope,'killed',1,'abandon');
 assert.equal(store.workTimeReport(scope).eligibleForTargetComparison,false);
});
test('private CLI records operator transitions and rejects unsafe input',t=>{
 const {file,dir,store}=fixture(t);
 const cli=(db,...args)=>spawnSync(process.execPath,['scripts/qa-work-time.mjs',db,'tenant','order','run',...args],{encoding:'utf8'});
 let r=cli(file,'start','op','review','alice');assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).revision,1);
 r=cli(file,'finish','op','1','alice','completed');assert.equal(r.status,0,r.stderr);
 begin(store,scope,'machine','machine','fixture-runner','audit');
 assert.equal(cli(file,'abandon','machine','1','fixture-runner').status,2);
 r=cli(file,'abandon-machine','machine','1');assert.equal(r.status,0,r.stderr);
 assert.equal(JSON.parse(r.stdout).state,'incomplete');
 r=cli(file,'report');assert.equal(JSON.parse(r.stdout).eligibleForTargetComparison,false);
 fs.chmodSync(file,0o644);assert.equal(cli(file,'report').status,2);fs.chmodSync(file,0o600);
 const link=path.join(dir,'link');fs.symlinkSync(file,link);assert.equal(cli(link,'report').status,2);
});
test('authorized fixture failures record machine time and rejected requests record nothing',async t=>{
 const {dir,file,store}=fixture(t),prior=process.env.QBE_LOCAL_POLICY;
 const policy=path.join(dir,'policy.json'),target='http://127.0.0.1:12345/';
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:file,
  request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 t.after(()=>{if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const service=await import('../lib/phase-eh-service.mjs');
 const grants=await import('../fixtures/fixture-resource-grants.mjs');
 const views=await import('../lib/fixture-viewports.mjs');
 const local=(await import('../lib/qbe-local-policy.cjs')).default;
 const delivery=(await import('../lib/qbe-delivery.cjs')).default;
 const permission={environment:'local-fixture',resourceGrants:grants.fixtureResourceGrants('cart'),
  status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
  allowedOrigins:[new URL(target).origin],scope,maxPages:10};
 const cases=[{id:'cart',path:'/cart',selector:'#total'}],missing=path.join(dir,'no-browser');
 const args={store,target,scope,permission,cases,executablePaths:{chromium:missing,firefox:missing,webkit:missing},
  onProgress(){throw Error('stop synthetic run');}};
 await assert.rejects(service.executeFixtureOrder(args),/approval_required/);
 assert.equal(store.workTimeReport(scope).sessions.length,0);
 const policyDigest=local.bindFixturePolicy(scope,store).digest;
 const digest=delivery.canonicalScopeDigest({scope,target,permission,cases,viewports:views.fixtureViewports(),
  oracleBindings:[],policyDigest});
 store.saveOnboardingResult(scope,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:true,exceptions:[]});
 store.approveFixtureExecution(scope,digest,'reviewer');
 await assert.rejects(service.executeFixtureOrder(args),/FIXTURE_PROGRESS_WRITE_FAILED/);
 const report=store.workTimeReport(scope);
 assert.equal(report.sessions.length,1);assert.equal(report.sessions[0].kind,'machine');
 assert.equal(report.sessions[0].stage,'fixture-audit');assert.equal(report.sessions[0].outcome,'failed');
 assert.equal(report.eligibleForTargetComparison,false);
});
