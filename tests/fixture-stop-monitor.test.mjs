import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import storeModule from '../lib/qbe-store.cjs';
import scheduler from '../lib/client-scheduler.cjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';

const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const request={requests:30,bytes:5000000,costCents:0,freeVerified:true,pages:2,durationMs:30000};
const limits={requests:10000,bytes:1000000000,active:1};
const storeUrl=new URL('../lib/qbe-store.cjs',import.meta.url).href;
function setup(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-stop-'));
 const database=path.join(root,'state.sqlite'),policy=path.join(root,'policy.json');
 const previous=process.env.QBE_LOCAL_POLICY;
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:database,request,limits}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 const store=storeModule.openStore(database);
 t.after(()=>{
  store.close();fs.rmSync(root,{recursive:true,force:true});
  if(previous===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previous;
 });
 return {root,database,store};
}
function stopFromAnotherProcess(database){
 const code="const {openStore}=require("+JSON.stringify(fileURLToPath(storeUrl))+");"+
  "const s=openStore(process.argv[1]);s.setExecutionStop(true);s.setExecutionStop(false);s.close();";
 const child=spawn(process.execPath,['-e',code,database],{stdio:['ignore','ignore','pipe']});
 let stderr='';child.stderr.on('data',b=>stderr+=b);
 return new Promise((resolve,reject)=>{
  child.once('error',reject);child.once('exit',code=>code===0?resolve():reject(Error(stderr||'child failed')));
 });
}
async function serverFor(t,handler){
 const server=http.createServer(handler);
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>{server.closeAllConnections();server.close(resolve);}));
 return 'http://127.0.0.1:'+server.address().port;
}
test('stop before claim blocks execution and a resumed store retains its generation',async t=>{
 const x=setup(t);let calls=0;
 x.store.setExecutionStop(true);
 const blocked=await scheduler.runReservedClient({store:x.store,scope,token:'token_a',request,limits,execute:()=>calls++});
 assert.equal(blocked.status,'BLOCKED');assert.equal(calls,0);
 x.store.setExecutionStop(false);
 const reopened=storeModule.openStore(x.database);
 try{assert.deepEqual(reopened.getExecutionStopState(),{stopped:false,generation:1});}
 finally{reopened.close();}
 const fresh=await scheduler.runReservedClient({store:x.store,scope,token:'token_b',request,limits,execute:()=>++calls});
 assert.equal(fresh.result,1);
});
test('a restarted worker cannot claim while the persistent stop is set',async t=>{
 const x=setup(t);x.store.setExecutionStop(true);
 const schedulerUrl=fileURLToPath(new URL('../lib/client-scheduler.cjs',import.meta.url));
 const code="const {openStore}=require("+JSON.stringify(fileURLToPath(storeUrl))+");"+
  "const {runReservedClient}=require("+JSON.stringify(schedulerUrl)+");"+
  "const s=openStore(process.argv[1]);"+
  "runReservedClient({store:s,scope:"+JSON.stringify(scope)+",token:'restart_a',request:"+JSON.stringify(request)+
  ",limits:"+JSON.stringify(limits)+",execute:()=>{throw Error('UNEXPECTED_EXECUTION')}})"+
  ".then(r=>console.log(JSON.stringify(r))).finally(()=>s.close());";
 const child=spawn(process.execPath,['-e',code,x.database],{stdio:['ignore','pipe','pipe']});
 let stdout='',stderr='';child.stdout.on('data',b=>stdout+=b);child.stderr.on('data',b=>stderr+=b);
 const exit=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('exit',resolve);});
 assert.equal(exit,0,stderr);assert.equal(JSON.parse(stdout.trim()).status,'BLOCKED');
});
test('a stop and resume in another process aborts an in-flight HTTP response', {timeout:30000},async t=>{
 const x=setup(t);let entered, hits=0;
 const ready=new Promise(resolve=>entered=resolve);
 const origin=await serverFor(t,(req,res)=>{
  hits++;
  if(req.url==='/slow'){res.writeHead(200,{'content-type':'text/plain'});res.write('partial');entered();return;}
  res.end('fresh');
 });
 const pending=withReservedRunner(origin,runner=>runner.fetch(origin+'/slow'));
 const rejected=assert.rejects(pending,/QBE_EXECUTION_STOPPED/);
 await ready;await stopFromAnotherProcess(x.database);await rejected;
 assert.equal(hits,1);
 const result=await withReservedRunner(origin,async runner=>(await runner.fetch(origin+'/fresh')).text());
 assert.equal(result,'fresh');assert.equal(hits,2);
});
test('stopping during browser navigation closes the old context and prevents subsequent requests',
 {timeout:60000},async t=>{
 const x=setup(t);let entered,hits=0;
 const ready=new Promise(resolve=>entered=resolve);
 const origin=await serverFor(t,(req,res)=>{
  hits++;if(req.url==='/slow'){entered();return;}res.end('unexpected');
 });
 const pending=withReservedRunner(origin,async runner=>{
  const browser=await chromium.launch();
  try{
   const context=await browser.newContext({serviceWorkers:'block'});await runner.guard(context);
   const page=await context.newPage();await page.goto(origin+'/slow',{timeout:20000});
   await page.goto(origin+'/after-stop');
  }finally{await browser.close();}
 });
 const rejected=assert.rejects(pending,/QBE_EXECUTION_STOPPED/);
 await ready;await stopFromAnotherProcess(x.database);await rejected;
 assert.equal(hits,1);
});
test('a version 27 store migrates stop generation without losing its stop state',t=>{
 const x=setup(t);
 const legacy=path.join(x.root,'legacy.sqlite');
 const initial=storeModule.openStore(legacy);initial.setExecutionStop(true);initial.close();
 const db=new DatabaseSync(legacy);
 try{db.exec('DROP TRIGGER execution_stop_generation; ALTER TABLE execution_stop DROP COLUMN generation; PRAGMA user_version=27;');}
 finally{db.close();}
 const migrated=storeModule.openStore(legacy);
 try{
  assert.deepEqual(migrated.getExecutionStopState(),{stopped:true,generation:0});
  migrated.setExecutionStop(false);migrated.setExecutionStop(true);migrated.setExecutionStop(false);
  assert.deepEqual(migrated.getExecutionStopState(),{stopped:false,generation:1});
 }finally{migrated.close();}
});
