import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import stores from '../lib/qbe-store.cjs';
import consent from '../lib/qbe-intake-consent.cjs';

const scope={tenantId:'tenant',orderId:'order',runId:'first'},digest='a'.repeat(64);
function setup(work){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-history-')),file=path.join(root,'store.sqlite');
 const trust=path.join(root,'trust.json'),keys=generateKeyPairSync('ed25519'),old=process.env.QBE_BASELINE_TRUST_PATH;
 fs.writeFileSync(trust,JSON.stringify({actors:[{id:'reviewer',role:'recurring-baseline-reviewer',
  tenantId:scope.tenantId,orderId:scope.orderId,publicKey:keys.publicKey.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 process.env.QBE_BASELINE_TRUST_PATH=trust;
 const signed=(s,d,version=0,overrides={})=>{
  const now=Date.now(),payload={version:1,purpose:'recurring-baseline',decision:'approve',scope:s,candidateDigest:d,
   expectedVersion:version,actorId:'reviewer',issuedAt:now-1000,expiresAt:now+60000,...overrides};
  return {payload,signature:sign(null,consent.signingBytes(payload),keys.privateKey).toString('base64')};
 };
 const a=stores.openStore(file),b=stores.openStore(file);
 try{return work({a,b,signed,trust,file});}finally{
  a.close();b.close();if(old===undefined)delete process.env.QBE_BASELINE_TRUST_PATH;else process.env.QBE_BASELINE_TRUST_PATH=old;
  fs.rmSync(root,{recursive:true,force:true});
 }
}
const pass=[{id:'smoke',status:'PASS'},{id:'api',status:'PASS'}];
test('QBE-062 versioned baselines require signed scoped approval and reject stale revisions',()=>setup(({a,b,signed})=>{
 const first=a.recordRecurringObservation(scope,digest,pass,true);
 assert.equal(first.comparison,'baseline_required');
 assert.deepEqual(a.reviewRecurringBaseline(scope).results,[{id:'api',status:'PASS'},{id:'smoke',status:'PASS'}]);
 assert.equal(a.reviewRecurringBaseline(scope).expectedVersion,0);
 assert.equal(a.recordRecurringObservation(scope,digest,[...pass].reverse(),true).created,false);
 assert.throws(()=>b.recordRecurringObservation(scope,digest,[{id:'api',status:'FAIL'}],true),/COLLISION/);
 const proof=signed(scope,first.digest);
 assert.throws(()=>a.approveRecurringBaseline({...scope,tenantId:'other'},proof),/INCOMPLETE/);
 assert.throws(()=>a.approveRecurringBaseline(scope,{...proof,signature:Buffer.alloc(64).toString('base64')}),/SIGNATURE/);
 assert.throws(()=>a.approveRecurringBaseline(scope,signed(scope,first.digest,0,{expiresAt:1})),/INVALID/);
 assert.deepEqual(a.approveRecurringBaseline(scope,proof),{version:1,digest:first.digest});
 assert.throws(()=>b.approveRecurringBaseline(scope,proof),/INVALID/);
 const second={...scope,runId:'second'},next=b.recordRecurringObservation(second,digest,[{id:'api',status:'FAIL'},{id:'smoke',status:'PASS'}],true);
 assert.equal(next.comparison,'results_changed');
 assert.deepEqual(b.approveRecurringBaseline(second,signed(second,next.digest,1)),{version:2,digest:next.digest});
 const third=a.recordRecurringObservation({...scope,runId:'third'},digest,[{id:'api',status:'FAIL'},{id:'smoke',status:'PASS'}],true);
 assert.equal(third.comparison,'unchanged');
}));
test('QBE-063 deduplicate monthly alerts while preserving repeated occurrences and isolation',()=>setup(({a,b,signed})=>{
 const first=a.recordRecurringObservation(scope,digest,pass,true);a.approveRecurringBaseline(scope,signed(scope,first.digest));
 const fail=[{id:'api',status:'FAIL'},{id:'smoke',status:'PASS'}];
 const r1=b.recordRecurringObservation({...scope,runId:'r1'},digest,fail,true);
 const r2=a.recordRecurringObservation({...scope,runId:'r2'},digest,fail,true);
 assert.equal(r1.alertKey,r2.alertKey);
 assert.equal(a.recordRecurringObservation({...scope,runId:'r2'},digest,fail,true).created,false);
 const month=new Date().toISOString().slice(0,7),summary=a.recurringMonthlySummary(scope,month);
 assert.deepEqual(summary,{month,uniqueAlerts:1,occurrences:2,byKind:{results_changed:1},sendAllowed:false});
 assert.equal(a.recurringMonthlySummary({...scope,tenantId:'other'},month).uniqueAlerts,0);
 assert.throws(()=>a.recurringMonthlySummary(scope,'2026-13'),/INVALID/);
 assert.equal(a.recordRecurringObservation({...scope,runId:'scopechange'},'b'.repeat(64),pass,true).comparison,'scope_changed');
}));
test('QBE-062 incomplete observations cannot be approved or treated as recovery',()=>setup(({a,signed,trust})=>{
 const first=a.recordRecurringObservation(scope,digest,pass,true);a.approveRecurringBaseline(scope,signed(scope,first.digest));
 const c={...scope,runId:'blocked'},r=a.recordRecurringObservation(c,digest,[{id:'api',status:'UNVERIFIED'}],false);
 assert.equal(r.comparison,'incomplete');
 assert.throws(()=>a.approveRecurringBaseline(c,signed(c,r.digest,1)),/INCOMPLETE/);
 assert.throws(()=>a.recordRecurringObservation({...scope,runId:'bad'},digest,[{id:'api',status:'UNVERIFIED'}],true),/INVALID/);
 fs.chmodSync(trust,0o644);
 assert.throws(()=>a.approveRecurringBaseline(scope,signed(scope,first.digest)),/PRIVATE_TRUST_INVALID/);
}));
test('QBE-062 altered baseline observations fail closed',()=>setup(({a,signed,file})=>{
 const first=a.recordRecurringObservation(scope,digest,pass,true);a.approveRecurringBaseline(scope,signed(scope,first.digest));
 const raw=new DatabaseSync(file);raw.exec("UPDATE recurring_observations SET results='[]' WHERE run='first'");raw.close();
 assert.throws(()=>a.recordRecurringObservation({...scope,runId:'next'},digest,pass,true),/CORRUPT/);
}));
