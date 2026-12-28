import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {DatabaseSync} from 'node:sqlite';
import storeModule from '../lib/qbe-store.cjs';

const cli=fileURLToPath(new URL('../scripts/phase-eh-fixture.mjs',import.meta.url));
function execute(config,policy,command,digest){
 return new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[cli,command,config,'reviewer',digest],{
   env:{...process.env,QBE_LOCAL_POLICY:policy},stdio:['ignore','pipe','pipe']});
  let out='',err='';child.stdout.on('data',v=>out+=v);child.stderr.on('data',v=>err+=v);
  child.once('error',reject);child.once('close',(code,signal)=>resolve({code,signal,out,err}));
 });
}
test('concurrent CLI approval activates exactly once after preflight and exception resolution',async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-activation-race-'));
 const database=path.join(dir,'state.sqlite'),config=path.join(dir,'config.json'),policy=path.join(dir,'policy.json');
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},digest='a'.repeat(64);
 fs.writeFileSync(config,JSON.stringify({scope}),{mode:0o600});
 fs.writeFileSync(policy,JSON.stringify({scope,storePath:database}),{mode:0o600});
 let store=storeModule.openStore(database);
 t.after(()=>{try{store?.close()}catch{}fs.rmSync(dir,{recursive:true,force:true});});
 store.saveOnboardingResult(scope,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:true,exceptions:[{code:'review',status:'open'}]});
 store.close();store=null;
 const denied=await execute(config,policy,'approve-run',digest);
 assert.notEqual(denied.code,0);assert.match(denied.err,/exceptions_open/);
 store=storeModule.openStore(database);
 const noPreflight={...scope,runId:'no_preflight'};
 store.saveOnboardingResult(noPreflight,{state:'operator_review_required',liveAuthorized:false,executionAuthorized:false,
  authorizationDigest:digest,preflightVerified:false,exceptions:[]});
 assert.throws(()=>store.approveFixtureExecution(noPreflight,digest,'reviewer'),/review_required/);
 assert.throws(()=>store.requireFixtureExecution(noPreflight,digest),/approval_required/);
 assert.throws(()=>store.requireFixtureExecution(scope,digest),/approval_required/);
 assert.equal(store.resolveOnboardingException(scope,0,'reviewer'),true);
 store.close();store=null;
 const attempts=await Promise.all(Array.from({length:8},()=>execute(config,policy,'approve-run',digest)));
 assert.ok(attempts.every(r=>r.code===0&&!r.signal),JSON.stringify(attempts));
 const results=attempts.map(r=>JSON.parse(r.out).approved);
 assert.equal(results.filter(Boolean).length,1);assert.equal(results.filter(v=>v===false).length,7);
 store=storeModule.openStore(database);
 assert.equal(store.requireFixtureExecution(scope,digest),true);
 assert.throws(()=>store.requireFixtureExecution({...scope,tenantId:'other'},digest),/approval_required/);
 assert.throws(()=>store.requireFixtureExecution(scope,'b'.repeat(64)),/approval_required/);
 store.close();store=null;
 const db=new DatabaseSync(database,{readOnly:true});
 try{assert.equal(db.prepare('SELECT count(*) AS n FROM fixture_execution_grants').get().n,1);}finally{db.close();}
 store=storeModule.openStore(database);
 assert.equal(store.revokeFixtureExecution(scope),true);
 assert.throws(()=>store.requireFixtureExecution(scope,digest),/approval_required/);
 store.close();store=null;
 const revoked=await execute(config,policy,'approve-run',digest);
 assert.notEqual(revoked.code,0);assert.match(revoked.err,/collision/);
});
