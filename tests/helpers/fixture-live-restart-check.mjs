import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import {createShop} from '../../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder} from '../../lib/phase-eh-service.mjs';
import {validateFixtureRestartPair,requireFixtureRestart} from '../../lib/fixture-live-restart.mjs';
import storeModule from '../../lib/qbe-store.cjs';

function timeout(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('TEST_TIMEOUT')),ms);})])
  .finally(()=>clearTimeout(timer));
}
async function stopChild(child){
 if(!child||child.exitCode!==null||child.signalCode!==null)return;
 const closed=new Promise(resolve=>child.once('exit',resolve));child.kill('SIGTERM');
 try{await timeout(closed,10000);}catch{child.kill('SIGKILL');await timeout(closed,5000);}
}
export async function checkFixtureLiveRestart(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-fixture-restart-')),db=path.join(dir,'state.sqlite');
 const priorPolicy=process.env.QBE_LOCAL_POLICY,store=storeModule.openStore(db);
 let shop,browser,child;
 const write=(name,value)=>{const file=path.join(dir,name);fs.writeFileSync(file,JSON.stringify(value),{mode:0o600});return file;};
 try{
  shop=await createShop(0);
  const a={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},b={...a,runId:'run_b'};
  const cases=[{id:'cart',path:'/cart',selector:'#total'}];
  const permission=scope=>({environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),
   status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),
   allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10});
  const previous={target:shop.url,scope:a,permission:permission(a),cases};
  const next={target:shop.url,scope:b,permission:permission(b),cases,restartOf:a};
  const policy=scope=>({scope,storePath:db,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
   limits:{requests:10000,bytes:1000000000,active:1}});
  const oldPolicy=write('old-policy.json',policy(a)),newPolicy=write('new-policy.json',policy(b));
  const oldFile=write('old.json',previous),newFile=write('new.json',next);
  assert.equal(validateFixtureRestartPair(previous,next),true);
  assert.throws(()=>validateFixtureRestartPair(previous,{...next,scope:{...b,tenantId:'other'}}),/SCOPE_INVALID/);
  assert.throws(()=>validateFixtureRestartPair(previous,{...next,cases:[{...cases[0],selector:'#other'}]}),/SCOPE_INVALID/);
  assert.throws(()=>validateFixtureRestartPair(previous,{...next,cases:[{...cases[0],cookieDecision:{decision:'accept'}}]}),/SCOPE_INVALID/);
  assert.throws(()=>validateFixtureRestartPair(previous,{...next,permission:{...next.permission,
   resourceGrants:[{methods:['POST']}]}}),/SCOPE_INVALID/);
  const unsafeCases=[{...cases[0],cookieDecision:{decision:'accept'}}];
  assert.throws(()=>validateFixtureRestartPair({...previous,cases:unsafeCases},{...next,cases:unsafeCases}),/SCOPE_INVALID/);
  const journeyCases=[{...cases[0],transition:true}];
  assert.throws(()=>validateFixtureRestartPair({...previous,cases:journeyCases},{...next,cases:journeyCases}),/SCOPE_INVALID/);
  process.env.QBE_LOCAL_POLICY=oldPolicy;
  const first=await prepareFixtureOrder({...previous,store});
  assert.equal(store.approveFixtureExecution(a,first.authorizationDigest,'fixture_reviewer'),true);
  process.env.QBE_LOCAL_POLICY=newPolicy;
  const second=await prepareFixtureOrder({...next,store});
  assert.equal(store.approveFixtureExecution(b,second.authorizationDigest,'fixture_reviewer'),true);
  assert.throws(()=>requireFixtureRestart(store,previous,next),/STOP_REQUIRED/);
  store.beginFixtureProgress(a,3,'previous_owner',first.authorizationDigest);
  assert.throws(()=>requireFixtureRestart(store,previous,next),/STOP_REQUIRED/);
  store.appendFixtureProgress(a,'previous_owner',{completed:1,total:3,identity:'chromium:cart',caseId:'cart',
   engine:'chromium',viewport:{width:1280,height:720},status:'expected',outcomeKind:'passed',reason:'EXPECTED_OBSERVATIONS'});
  process.env.QBE_LOCAL_POLICY=oldPolicy;
  browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
  const script=fileURLToPath(new URL('../../scripts/phase-eh-live.mjs',import.meta.url));
  child=spawn(process.execPath,[script,'--watch',oldFile,newFile,newPolicy],{env:process.env,stdio:['ignore','pipe','pipe']});
  let stderr='';child.stderr.on('data',v=>{stderr=(stderr+v).slice(-2000);});
  const session=await timeout(new Promise((resolve,reject)=>{
   let out='';child.stdout.on('data',v=>{out+=v;const m=out.match(/http:\/\/127\.0\.0\.1:\d+\/#token=([a-f0-9]{64})/);
    if(m)resolve({url:m[0],origin:m[0].split('/#')[0],token:m[1]});});
   child.once('error',reject);child.once('exit',code=>reject(Error('watch exited '+code+' '+stderr)));
  }),30000);
  const headers={Authorization:'Bearer '+session.token,Origin:session.origin,'content-type':'application/json'};
  const post=(route,extra={})=>fetch(session.origin+route,{method:'POST',headers:{...headers,...extra},body:'{}'});
  assert.equal((await post('/api/restart')).status,409);
  assert.equal((await post('/api/restart',{Origin:'https://example.invalid'})).status,403);
  const page=await browser.newPage();await page.goto(session.url);
  await page.waitForFunction(()=>document.querySelector('#count').textContent.includes('1 / 3'));
  await page.click('#stop');
  await page.waitForFunction(()=>!document.querySelector('#restart').hidden);
  assert.equal(store.getFixtureProgress(a).state,'stopped');
  assert.throws(()=>store.requireFixtureExecution(a,first.authorizationDigest),/approval_required/);
  const unapproved={...a,runId:'run_unapproved'},unapprovedFile=write('unapproved.json',
   {...next,scope:unapproved,permission:permission(unapproved)});
  const unapprovedPolicy=write('unapproved-policy.json',policy(unapproved));
  const denied=spawnSync(process.execPath,[script,'--restart',unapprovedFile,oldFile],{
   env:{...process.env,QBE_LOCAL_POLICY:unapprovedPolicy},encoding:'utf8',timeout:20000});
  assert.equal(denied.error,undefined);assert.ok(Number.isInteger(denied.status)&&denied.status!==0);
  assert.equal(store.getFixtureProgress(unapproved),null);
  await Promise.all([page.waitForURL(url=>url.origin!==session.origin,{timeout:60000}),page.click('#restart')]);
  await page.waitForFunction(()=>/Ολοκληρώθηκε/.test(document.querySelector('#status').textContent),{},{timeout:120000});
  const result=store.getFixtureProgress(b);
  assert.equal(result.state,'completed');assert.equal(result.completed,3);
  assert.equal(store.getFixtureProgress(a).state,'stopped');
  const again=await post('/api/restart');assert.equal(again.status,200);
  assert.equal(new URL((await again.json()).url).origin,new URL(page.url()).origin);
  assert.throws(()=>requireFixtureRestart(store,previous,next),/ALREADY_STARTED/);
 }finally{
  await browser?.close();await stopChild(child);await shop?.close();store.close();
  if(priorPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=priorPolicy;
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
