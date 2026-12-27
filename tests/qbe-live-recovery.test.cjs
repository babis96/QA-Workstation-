'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const {DatabaseSync}=require('node:sqlite');
const {openStore}=require('../lib/qbe-store.cjs');
const scope={tenantId:'tenant',orderId:'order',runId:'run'},digest='a'.repeat(64),token='b'.repeat(64);
const event={completed:1,total:3,identity:'chromium:cart',caseId:'cart',engine:'chromium',
 viewport:{width:1280,height:720},status:'expected',outcomeKind:'passed',reason:'EXPECTED_OBSERVATIONS'};
function fixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-recovery-'));
 const file=path.join(dir,'state.sqlite'),store=openStore(file);
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});});
 return {file,store};
}
function grant(store,c){
 store.saveOnboardingResult(c,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:true,exceptions:[]});
 store.approveFixtureExecution(c,digest,'reviewer');
}
function age(file,c=scope){
 const db=new DatabaseSync(file);
 try{db.prepare('UPDATE fixture_live_progress SET updated_at=? WHERE tenant=? AND ord=? AND run=?')
  .run(new Date(Date.now()-120000).toISOString(),c.tenantId,c.orderId,c.runId);}
 finally{db.close();}
}
test('stale recovery rejects changed snapshots and fences the old grant',t=>{
 const {file,store}=fixture(t),other={...scope,tenantId:'other'};
 grant(store,scope);grant(store,other);
 store.beginFixtureProgress(scope,3,'worker',digest);
 assert.equal(store.getFixtureRecovery(scope),null);
 assert.throws(()=>store.recoverFixtureProgress(scope,'c'.repeat(64)),/NOT_AVAILABLE/);
 age(file);const first=store.getFixtureRecovery(scope).fingerprint;
 assert.equal(store.getFixtureRecovery(other),null);
 store.appendFixtureProgress(scope,'worker',event);
 assert.throws(()=>store.recoverFixtureProgress(scope,first),/NOT_AVAILABLE/);
 age(file);const second=store.getFixtureRecovery(scope).fingerprint;
 assert.notEqual(first,second);
 assert.throws(()=>store.recoverFixtureProgress(scope,first),/CHANGED/);
 assert.equal(store.recoverFixtureProgress(scope,second),true);
 assert.equal(store.getFixtureProgress(scope).state,'failed');
 assert.equal(store.getFixtureProgress(scope).reason,'WORKER_LOST');
 assert.equal(store.getFixtureProgress(scope).completed,1);
 assert.throws(()=>store.requireFixtureExecution(scope,digest),/approval_required/);
 assert.throws(()=>store.appendFixtureProgress(scope,'worker',{...event,completed:2,identity:'firefox:cart',engine:'firefox'}),/STOPPED/);
 assert.equal(store.finishFixtureProgress(scope,'worker','failed','WORKER_LOST'),false);
 assert.equal(store.requireFixtureExecution(other,digest),true);
 const reopened=openStore(file);
 try{assert.equal(reopened.getFixtureProgress(scope).reason,'WORKER_LOST');}
 finally{reopened.close();}
});
test('a killed worker can be recovered only through a scoped authenticated request',async t=>{
 const {file,store}=fixture(t);grant(store,scope);
 const code=`const {openStore}=require('./lib/qbe-store.cjs');const s=openStore(process.argv[1]);
 s.beginFixtureProgress({tenantId:'tenant',orderId:'order',runId:'run'},3,'worker','a'.repeat(64));
 console.log('ready');setInterval(()=>{},1000);`;
 const child=spawn(process.execPath,['-e',code,file]);
 try{const [out]=await once(child.stdout,'data');assert.match(out.toString(),/ready/);}
 finally{const done=once(child,'close');child.kill('SIGKILL');await done;}
 age(file);
 const {createFixtureLiveServer}=await import('../lib/fixture-live-server.mjs');
 const server=createFixtureLiveServer({store,scope,token,onRestart:async()=>{throw Error('not started');}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections();}));
 const origin='http://127.0.0.1:'+server.address().port,auth={Authorization:'Bearer '+token};
 const read=async()=>{const r=await fetch(origin+'/api/progress',{headers:auth});assert.equal(r.status,200);return r.json();};
 const initial=await read();assert.equal(initial.progress.stale,true);assert.ok(initial.recovery.fingerprint);
 const body=JSON.stringify(initial.recovery);
 const post=(headers,payload=body)=>fetch(origin+'/api/recover',{method:'POST',headers,body:payload});
 const headers={...auth,Origin:origin,'content-type':'application/json'};
 assert.equal((await post({'content-type':'application/json',Origin:origin})).status,401);
 assert.equal((await post({...headers,Origin:'https://example.invalid'})).status,403);
 assert.equal((await post(headers,'{"fingerprint":"bad"}')).status,400);
 assert.equal((await post(headers,JSON.stringify({fingerprint:'c'.repeat(64)}))).status,409);
 const assets=await fetch(origin+'/');assert.match(await assets.text(),/id="recover"/);
 const response=await post(headers);assert.equal(response.status,200);assert.equal((await response.json()).recovered,true);
 const after=await read();assert.equal(after.progress.state,'failed');assert.equal(after.recovery,null);
 assert.equal(after.restartAvailable,true);
 assert.equal((await post(headers)).status,409);
 assert.throws(()=>store.requireFixtureExecution(scope,digest),/approval_required/);
 const {requireFixtureRestart,validateFixtureRestartPair}=await import('../lib/fixture-live-restart.mjs');
 const previous={scope,target:'http://127.0.0.1:12345/',cases:[{id:'cart',path:'/cart',selector:'#total'}],
  permission:{environment:'local-fixture',scope,resourceGrants:[{methods:['GET']}]}};
 const nextScope={...scope,runId:'next'},next={...previous,scope:nextScope,restartOf:scope,
  permission:{...previous.permission,scope:nextScope}};
 assert.equal(requireFixtureRestart(store,previous,next),true);
 assert.throws(()=>store.requireFixtureExecution(nextScope,digest),/approval_required/);
 assert.throws(()=>validateFixtureRestartPair(previous,{...next,cases:[{...next.cases[0],cookieDecision:{decision:'accept'}}]}),/SCOPE_INVALID/);
});
test('recovery UI requires confirmation and submits the current fingerprint',async()=>{
 const source=fs.readFileSync('ui/fixture-live.js','utf8'),nodes=new Map(),calls=[];
 const element=id=>{
  if(!nodes.has(id))nodes.set(id,{textContent:'',hidden:false,disabled:false,replaceChildren(){},append(){}});
  return nodes.get(id);
 };
 let confirmed=false,recovered=false;
 const fetch=async(url,options)=>{
  calls.push({url,options});
  if(url==='/api/recover'){recovered=true;return {ok:true,json:async()=>({recovered:true})};}
  return {ok:true,json:async()=>({progress:{state:recovered?'failed':'running',stale:!recovered,
   total:3,completed:0,percent:0,events:[]},recovery:recovered?null:{fingerprint:'c'.repeat(64)},restartAvailable:recovered})};
 };
 const context={document:{getElementById:element,createElement:()=>({append(){}})},
  location:{hash:'',pathname:'/'},history:{replaceState(){}},sessionStorage:{getItem:()=>token,setItem(){}},
  URLSearchParams,fetch,confirm:()=>confirmed,setInterval(){}};
 await vm.runInNewContext('(async()=>{'+source+'})()',context);
 assert.equal(element('recover').hidden,false);
 await element('recover').onclick();assert.equal(calls.filter(c=>c.url==='/api/recover').length,0);
 confirmed=true;await element('recover').onclick();
 const call=calls.find(c=>c.url==='/api/recover');
 assert.equal(JSON.parse(call.options.body).fingerprint,'c'.repeat(64));
 assert.equal(element('recover').hidden,true);assert.equal(element('restart').hidden,false);
});
test('browser recovery screen revokes the stale local run',{timeout:60000},async t=>{
 const {file,store}=fixture(t);grant(store,scope);
 store.beginFixtureProgress(scope,3,'worker',digest);age(file);
 const {createFixtureLiveServer}=await import('../lib/fixture-live-server.mjs');
 const {chromium}=require('playwright');
 const server=createFixtureLiveServer({store,scope,token,onRestart:async()=>{throw Error('not started');}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch(process.env.QA_EH_CHROMIUM?{executablePath:process.env.QA_EH_CHROMIUM}:{});
  const page=await browser.newPage(),origin='http://127.0.0.1:'+server.address().port;
  await page.goto(origin+'/#token='+token);
  await page.locator('#recover').waitFor({state:'visible'});
  page.once('dialog',dialog=>dialog.accept());
  await page.locator('#recover').click();
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Αποτυχία'));
  assert.equal(await page.locator('#recover').isVisible(),false);
  assert.equal(await page.locator('#restart').isVisible(),true);
  assert.throws(()=>store.requireFixtureExecution(scope,digest),/approval_required/);
 }finally{
  await browser?.close();
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
 }
});
