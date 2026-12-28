import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import recurring from '../lib/qbe-recurring.cjs';
import delivery from '../lib/qbe-delivery.cjs';
import stores from '../lib/qbe-store.cjs';
import fixture from './helpers/recurring-consent-fixture.cjs';

const scope={tenantId:'tenant',orderId:'order',runId:'initial'};
const config={target:'http://127.0.0.1:8123/'};
function setup(work){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-recurring-consent-'));
 const auth=fixture.recurringConsentFixture(root,scope,config),old=process.env.QBE_RECURRING_TRUST_PATH;
 process.env.QBE_RECURRING_TRUST_PATH=auth.trustPath;
 const scopeFile=path.join(root,'scope.json'),policyFile=path.join(root,'policy.json'),database=path.join(root,'store.sqlite');
 const policy={scope,storePath:database,testScopePath:scopeFile,recurringConsentPath:auth.proofPath};
 fs.writeFileSync(scopeFile,JSON.stringify(config),{mode:0o600});
 fs.writeFileSync(policyFile,JSON.stringify(policy),{mode:0o600});
 const run=(script,...args)=>spawnSync(process.execPath,[script,...args],{encoding:'utf8',timeout:15000,
  env:{...process.env,QBE_LOCAL_POLICY:policyFile}});
 try{return work({root,auth,policy,policyFile,database,run});}
 finally{if(old===undefined)delete process.env.QBE_RECURRING_TRUST_PATH;else process.env.QBE_RECURRING_TRUST_PATH=old;
  fs.rmSync(root,{recursive:true,force:true});}
}

test('QBE-060 subscription terms and scope require a trusted signed decision',()=>setup(({auth,policy})=>{
 const result=recurring.loadRecurringConsent(policy,config);
 assert.deepEqual(result,recurring.verifyRecurringConsent(auth.proof,scope,config,auth.trust));
 assert.deepEqual(result.terms,recurring.terms);
 for(const p of [
  auth.signed({...auth.proof.payload,decision:'cancel'}),
  auth.signed({...auth.proof.payload,terms:{...recurring.terms,costCents:9900}}),
  {...auth.proof,signature:Buffer.alloc(64).toString('base64')}
 ])assert.throws(()=>recurring.verifyRecurringConsent(p,scope,config,auth.trust),/RECURRING_/);
 assert.throws(()=>recurring.verifyRecurringConsent(auth.proof,{...scope,orderId:'other'},config,auth.trust),/INVALID/);
}));

test('QBE-061 scheduled consent expires and rejects changed or external targets',()=>setup(({auth})=>{
 const {payload}=auth.proof;
 const renewed=auth.signed({...payload,issuedAt:Date.now()-1,expiresAt:payload.expiresAt+60000});
 assert.equal(recurring.verifyRecurringConsent(renewed,scope,config,auth.trust).firstDue,payload.firstDue);
 assert.throws(()=>recurring.verifyRecurringConsent(auth.proof,scope,config,auth.trust,payload.expiresAt),/INVALID/);
 assert.throws(()=>recurring.verifyRecurringConsent(auth.proof,scope,{target:'http://127.0.0.1:8124/'},auth.trust),/INVALID/);
 const external={target:'https://example.invalid/'},proof=auth.signed({...payload,configDigest:delivery.canonicalScopeDigest(external)});
 assert.throws(()=>recurring.verifyRecurringConsent(proof,scope,external,auth.trust),/INVALID/);
 assert.throws(()=>recurring.verifyRecurringConsent(auth.proof,scope,config,{actors:[]}),/UNTRUSTED/);
}));

test('QBE-061 private consent loading rejects unsafe files',()=>setup(({auth,policy})=>{
 assert.equal(recurring.loadRecurringConsent(policy,config).configDigest,delivery.canonicalScopeDigest(config));
 fs.chmodSync(auth.proofPath,0o644);
 assert.throws(()=>recurring.loadRecurringConsent(policy,config),/PRIVATE_TRUST_INVALID/);
 fs.chmodSync(auth.proofPath,0o600);fs.chmodSync(auth.trustPath,0o644);
 assert.throws(()=>recurring.loadRecurringConsent(policy,config),/PRIVATE_TRUST_INVALID/);
}));

test('QBE-060 schedule creation and cancellation use the real local store',()=>setup(({run,database})=>{
 const created=run('scripts/qbe-schedule-recurring.mjs','create');
 assert.equal(created.status,0,created.stderr);assert.equal(JSON.parse(created.stdout).created,true);
 const repeated=run('scripts/qbe-schedule-recurring.mjs','create');
 assert.equal(JSON.parse(repeated.stdout).created,false);
 const cancelled=run('scripts/qbe-schedule-recurring.mjs','cancel');
 assert.equal(JSON.parse(cancelled.stdout).cancelled,true);
 const idle=run('scripts/qbe-scheduler-tick.mjs');
 assert.equal(idle.status,0,idle.stderr);assert.equal(JSON.parse(idle.stdout).status,'IDLE');
 const store=stores.openStore(database);try{assert.equal(store.recurringState(scope),'cancelled');}finally{store.close();}
}));

test('QBE-061 scheduler and executor refuse a due job without consent',()=>setup(({run,database,policy,policyFile})=>{
 const store=stores.openStore(database);
 try{assert.equal(store.createRecurring(scope,config,Date.now()-1000),true);}finally{store.close();}
 delete policy.recurringConsentPath;fs.writeFileSync(policyFile,JSON.stringify(policy),{mode:0o600});
 for(const [script,...args] of [['scripts/qbe-scheduler-tick.mjs'],
  ['scripts/qbe-execute-fixture.mjs',config.target,'--recurring']]){
  const result=run(script,...args);assert.notEqual(result.status,0);assert.match(result.stderr,/RECURRING_CONSENT_REQUIRED/);
 }
}));

test('QBE-061 distinct renewal occurrences use distinct durable claim identities',()=>setup(({database})=>{
 const store=stores.openStore(database),digest=delivery.canonicalScopeDigest(config),now=Date.now();
 try{
  const a=recurring.recurringRunId(scope,digest,now-1000),b=recurring.recurringRunId(scope,digest,now+1000);
  assert.notEqual(a,b);assert.equal(a,recurring.recurringRunId(scope,digest,now-1000));
  assert.equal(store.createRecurring(scope,config,now-1000),true);
  assert.equal(store.claimRecurring({...scope,runId:a},config),true);
  assert.equal(store.completeRecurring({...scope,runId:a},'PASS'),true);
  assert.equal(store.completeRecurring({...scope,runId:a},'PASS'),false);
  const originalNow=Date.now;
  try{
   Date.now=()=>now+30*86400000+5000;
   const due=store.dueRecurring(scope.tenantId)[0];
   assert.ok(due);
   const next=recurring.recurringRunId(scope,digest,due.due);
   assert.notEqual(next,a);
   assert.equal(store.claimRecurring({...scope,runId:next},config),true);
   assert.equal(store.completeRecurring({...scope,runId:next},'PASS'),true);
  }finally{Date.now=originalNow;}
  assert.equal(store.cancelRecurring(scope),true);
  assert.equal(store.claimRecurring({...scope,runId:b},config),false);
 }finally{store.close();}
}));
