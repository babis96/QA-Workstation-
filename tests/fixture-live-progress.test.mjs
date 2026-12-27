import {checkFixtureLiveRestart} from './helpers/fixture-live-restart-check.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createShop} from '../fixtures/phase-eh-shops.mjs';
import {fixtureResourceGrants} from '../fixtures/fixture-resource-grants.mjs';
import {prepareFixtureOrder,executeFixtureOrder} from '../lib/phase-eh-service.mjs';
import {createFixtureLiveServer} from '../lib/fixture-live-server.mjs';
import storeModule from '../lib/qbe-store.cjs';
import {confirmTestFixtureReview} from './helpers/fixture-review.mjs';

const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},token='a'.repeat(64),owner='worker_a';
const event={completed:1,total:3,percent:33,identity:'chromium:cart',caseId:'cart',engine:'chromium',
 viewport:{width:1280,height:720},status:'expected',outcomeKind:'passed',reason:'EXPECTED_OBSERVATIONS'};
function database(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-live-progress-')),file=path.join(dir,'state.sqlite');
 const store=storeModule.openStore(file);
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});});
 return {dir,file,store};
}
function grant(store,c){
 const digest='b'.repeat(64);
 store.saveOnboardingResult(c,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:true,exceptions:[]});
 store.approveFixtureExecution(c,digest,'reviewer');
 return digest;
}
async function listen(t,store,c){
 const server=createFixtureLiveServer({store,scope:c,token});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();}));
 return 'http://127.0.0.1:'+server.address().port;
}

test('live progress persists and stop revokes only the scoped execution',{timeout:120000},async t=>{
 const {file,store}=database(t),other={...scope,tenantId:'tenant_b'};
 const digest=grant(store,scope),otherDigest=grant(store,other);
 assert.throws(()=>store.beginFixtureProgress(scope,3,owner,'c'.repeat(64)),/approval_required/);
 assert.equal(store.getFixtureProgress(scope),null);
 store.beginFixtureProgress(scope,3,owner,digest);
 assert.throws(()=>store.appendFixtureProgress(scope,'other',event),/OWNER_MISMATCH/);
 store.appendFixtureProgress(scope,owner,event);
 assert.throws(()=>store.appendFixtureProgress(scope,owner,event),/SEQUENCE_MISMATCH/);
 const origin=await listen(t,store,scope),headers={Authorization:'Bearer '+token};
 assert.equal((await fetch(origin+'/api/progress')).status,401);
 assert.equal((await fetch(origin+'/api/progress',{headers:{...headers,Origin:'https://evil.example'}})).status,403);
 assert.equal((await fetch(origin+'/api/stop',{method:'POST',headers:{...headers,'content-type':'application/json'},body:'{}'})).status,403);
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 t.after(()=>browser.close());
 const page=await browser.newPage();await page.goto(origin+'/#token='+token);
 await page.waitForFunction(()=>document.querySelector('#count').textContent.includes('1 / 3'));
 assert.equal(await page.locator('#events tr').count(),1);
 await page.click('#stop');
 await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Διακόπηκε'));
 assert.throws(()=>store.requireFixtureExecution(scope,digest),/approval_required/);
 assert.equal(store.requireFixtureExecution(other,otherDigest),true);
 assert.equal(store.finishFixtureProgress(scope,owner,'failed','EXECUTION_FAILED'),false);
 const reopened=storeModule.openStore(file);
 try{assert.equal(reopened.getFixtureProgress(scope).state,'stopped');assert.equal(reopened.getFixtureProgress(other),null);}
 finally{reopened.close();}
 await browser.close();
});

test('actual fixture execution reports successful and unavailable browser steps',{timeout:120000},async t=>{
 const {dir,file,store}=database(t),prior=process.env.QBE_LOCAL_POLICY,shop=await createShop(0);
 t.after(async()=>{await shop.close();if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const policy=path.join(dir,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:file,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
 const args={store,target:shop.url,scope,permission,cases:[{id:'cart',path:'/cart',selector:'#total'}],
  executablePaths:{...(process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}),
   firefox:path.join(dir,'missing-firefox'),webkit:path.join(dir,'missing-webkit')}};
 const review=await prepareFixtureOrder(args);
 store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer');
 store.beginFixtureProgress(scope,3,owner,review.authorizationDigest);
 const {audit}=await executeFixtureOrder({...args,onProgress:e=>store.appendFixtureProgress(scope,owner,e)});
 assert.equal(audit.complete,false);
 const progress=store.getFixtureProgress(scope);
 assert.equal(progress.completed,3);assert.equal(progress.percent,100);
 assert.deepEqual(progress.events.map(e=>e.status),['expected','skipped','skipped']);
 assert.deepEqual(progress.events.slice(1).map(e=>e.reason),['ENGINE_UNAVAILABLE','ENGINE_UNAVAILABLE']);
 assert.equal(store.finishFixtureProgress(scope,owner,'completed_with_gaps'),true);
 assert.equal(store.getFixtureProgress(scope).state,'completed_with_gaps');
});

test('live CLI run and watch restore the same persisted progress without new traffic',{timeout:300000},async t=>{
 await checkFixtureLiveRestart();
 const {dir,file,store}=database(t),prior=process.env.QBE_LOCAL_POLICY,shop=await createShop(0);
 t.after(async()=>{await shop.close();if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const policy=path.join(dir,'policy.json'),config=path.join(dir,'config.json');
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:file,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
 const args={store,target:shop.url,scope,permission,cases:[{id:'cart',path:'/cart',selector:'#total'}],
  executablePaths:process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}};
 const review=await prepareFixtureOrder(args);store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer');
 fs.writeFileSync(config,JSON.stringify({target:shop.url,scope,permission,cases:args.cases}),{mode:0o600});
 const script=fileURLToPath(new URL('../scripts/phase-eh-live.mjs',import.meta.url));
 async function launch(mode){
  const child=spawn(process.execPath,[script,mode,config],{env:process.env,stdio:['ignore','pipe','pipe']});
  let error='';child.stderr.on('data',v=>error+=v);
  const closed=new Promise(resolve=>child.once('close',(code,signal)=>resolve({code,signal})));
  t.after(()=>{if(child.exitCode===null&&child.signalCode===null)child.kill('SIGKILL');});
  const url=await new Promise((resolve,reject)=>{
   let out='';child.stdout.on('data',v=>{out+=v;const m=out.match(/http:\/\/127\.0\.0\.1:\d+\/#token=([a-f0-9]{64})/);
    if(m)resolve({origin:m[0].split('/#')[0],token:m[1]});});
   child.once('error',reject);child.once('close',code=>reject(Error('live CLI exited '+code+' '+error)));
  });
  return {child,closed,...url};
 }
 async function progress(session){
  const r=await fetch(session.origin+'/api/progress',{headers:{Authorization:'Bearer '+session.token}});
  assert.equal(r.status,200);return (await r.json()).progress;
 }
 const run=await launch('--run');
 let state;
 for(let i=0;i<150;i++){state=await progress(run);if(state&&state.state!=='running')break;await new Promise(r=>setTimeout(r,200));}
 assert.ok(['completed','completed_with_gaps'].includes(state?.state),JSON.stringify(state));
 assert.equal(state.completed,3);
 run.child.kill('SIGTERM');assert.equal((await run.closed).code,0);
 const hits=shop.hits.length,watch=await launch('--watch');
 assert.deepEqual(await progress(watch),state);assert.equal(shop.hits.length,hits);
 watch.child.kill('SIGTERM');assert.equal((await watch.closed).code,0);
});

test('a confirmed product failure is recorded in live progress',{timeout:180000},async t=>{
 const {dir,file,store}=database(t),prior=process.env.QBE_LOCAL_POLICY,shop=await createShop(0,{fault:true});
 t.after(async()=>{await shop.close();if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
 const policy=path.join(dir,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:file,request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 const permission={environment:'local-fixture',resourceGrants:fixtureResourceGrants('cart'),status:'ACTIVE',
  expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[new URL(shop.url).origin],scope,maxPages:10};
 const args={store,target:shop.url,scope,permission,cases:[{id:'cart',path:'/cart',selector:'#total',
  business:{oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
   uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'}}],
  executablePaths:{...(process.env.QA_EH_CHROMIUM?{chromium:process.env.QA_EH_CHROMIUM}:{}),
   firefox:path.join(dir,'missing-firefox'),webkit:path.join(dir,'missing-webkit')}};
 const review=await prepareFixtureOrder(args);
 confirmTestFixtureReview(store,scope,review,'reviewer');
 store.approveFixtureExecution(scope,review.authorizationDigest,'reviewer');
 store.beginFixtureProgress(scope,3,owner,review.authorizationDigest);
 const origin=await listen(t,store,scope);
 const browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
 try{
  const page=await browser.newPage();await page.goto(origin+'/#token='+token);
  await page.waitForFunction(()=>document.querySelector('#count').textContent.includes('0 / 3'));
  await executeFixtureOrder({...args,onProgress:e=>store.appendFixtureProgress(scope,owner,e)});
  const first=store.getFixtureProgress(scope).events[0];
  assert.equal(first.status,'unexpected');assert.equal(first.outcomeKind,'product-failure');
  assert.equal(first.reason,'FINANCIAL_FIELD_MISMATCH');
  await page.waitForFunction(()=>document.querySelector('#events').textContent.includes('FINANCIAL_FIELD_MISMATCH')&&
   document.querySelector('#summary').textContent.includes('Αποκλίσεις 1'));
  assert.equal(store.finishFixtureProgress(scope,owner,'completed_with_gaps'),true);
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Ολοκληρώθηκε με εκκρεμότητες'));
  assert.equal(await page.locator('#stop').isDisabled(),true);
 }finally{await browser.close();}
});
