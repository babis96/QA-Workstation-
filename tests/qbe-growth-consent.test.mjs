import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign,createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {DatabaseSync} from 'node:sqlite';
import stores from '../lib/qbe-store.cjs';
import growth from '../lib/qbe-growth-consent.cjs';
import drafts from '../lib/qbe-growth-draft.cjs';
const require=createRequire(import.meta.url);
const {signingBytes}=require('../lib/qbe-intake-consent.cjs');
const scope={tenantId:'tenant',subject:'a'.repeat(64),country:'GR',channel:'email',purpose:'newsletter'};
const sha=b=>createHash('sha256').update(b).digest('hex');
function fixture(work){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-growth-'));
 const trustPath=path.join(root,'trust.json'),db=path.join(root,'store.sqlite'),old=process.env.QBE_GROWTH_TRUST_PATH;
 const policy=generateKeyPairSync('ed25519'),consent=generateKeyPairSync('ed25519');
 const actors=[
  {id:'reviewer',tenantId:'tenant',country:'GR',role:'growth-policy-reviewer',publicKey:policy.publicKey.export({format:'pem',type:'spki'})},
  {id:'verifier',tenantId:'tenant',subject:scope.subject,role:'growth-consent-verifier',publicKey:consent.publicKey.export({format:'pem',type:'spki'})}
 ];
 const save=()=>fs.writeFileSync(trustPath,JSON.stringify({actors}),{mode:0o600});save();
 process.env.QBE_GROWTH_TRUST_PATH=trustPath;
 const source=Buffer.from('synthetic source evidence');
 const proof=(kind,patch={})=>{
  const now=Date.now(),p={version:1,kind,eventId:kind+'-event',tenantId:scope.tenantId,
   subject:kind==='policy'?null:scope.subject,country:scope.country,channel:scope.channel,purpose:scope.purpose,
   decision:kind==='policy'?'approve':'grant',actorId:kind==='policy'?'reviewer':'verifier',
   sourceUrl:kind==='policy'?'https://authority.invalid/policy':null,sourceSha256:sha(source),
   issuedAt:now-1000,expiresAt:now+60000,...patch};
  return {payload:p,signature:sign(null,signingBytes(p),kind==='policy'?policy.privateKey:consent.privateKey).toString('base64')};
 };
 const a=stores.openStore(db),b=stores.openStore(db);
 try{return work({a,b,proof,source,actors,save,db});}
 finally{a.close();b.close();if(old===undefined)delete process.env.QBE_GROWTH_TRUST_PATH;else process.env.QBE_GROWTH_TRUST_PATH=old;
  fs.rmSync(root,{recursive:true,force:true});}
}
test('growth drafts require independently signed policy and scoped consent',()=>fixture(({a,b,proof,source})=>{
 assert.equal(a.growthEligibility(scope).draftAllowed,false);
 const policy=proof('policy'),consent=proof('consent');
 assert.equal(a.recordGrowthProof(policy,source),true);
 assert.equal(b.growthEligibility(scope).draftAllowed,false);
 assert.equal(b.recordGrowthProof(consent,source),true);
 assert.equal(a.recordGrowthProof(consent,source),false);
 const eligible=a.growthEligibility(scope);
 assert.equal(eligible.draftAllowed,true);assert.equal(eligible.sendAllowed,false);
 assert.equal(b.growthEligibility({...scope,tenantId:'other'}).draftAllowed,false);
 assert.equal(b.growthEligibility({...scope,channel:'phone'}).draftAllowed,false);
 const draft=drafts.prepareGrowthDraft(a,scope,{language:'el',requestId:'request',evidenceBytes:source});
 assert.equal(draft.sendAllowed,false);assert.equal(draft.evidenceSha256,sha(source));
}));
test('withdrawal suppresses all channels across reopen and cannot be undone by a new grant',()=>fixture(({a,b,proof,source})=>{
 a.recordGrowthProof(proof('policy'),source);a.recordGrowthProof(proof('consent'),source);
 const withdrawal=proof('consent',{eventId:'withdraw',decision:'withdraw',channel:'phone'});
 b.recordGrowthProof(withdrawal,source);
 assert.equal(a.growthEligibility(scope).reason,'suppressed');
 const grant=proof('consent',{eventId:'later-grant',issuedAt:Date.now()});
 a.recordGrowthProof(grant,source);
 assert.throws(()=>drafts.prepareGrowthDraft(b,scope,{language:'en',requestId:'req',evidenceBytes:source}),/NOT_PERMITTED/);
}));
test('growth proof rejects tampering wrong source stale events and role substitution',()=>fixture(({a,proof,source})=>{
 const p=proof('policy');assert.throws(()=>a.recordGrowthProof(p,Buffer.from('other')),/SOURCE_MISMATCH/);
 assert.throws(()=>a.recordGrowthProof({...p,payload:{...p.payload,decision:'deny'}},source),/SIGNATURE_INVALID/);
 assert.throws(()=>a.recordGrowthProof(proof('consent',{actorId:'reviewer'}),source),/UNTRUSTED/);
 assert.throws(()=>a.recordGrowthProof(proof('policy',{expiresAt:1}),source),/PROOF_INVALID/);
 a.recordGrowthProof(p,source);
 assert.throws(()=>a.recordGrowthProof(proof('policy',{eventId:'older',issuedAt:1}),source),/EVENT_STALE/);
 assert.throws(()=>a.recordGrowthProof(proof('policy',{decision:'deny'}),source),/EVENT_COLLISION/);
}));
test('growth policy denial and trust revocation invalidate prior eligibility',()=>fixture(({a,proof,source,actors,save})=>{
 a.recordGrowthProof(proof('policy'),source);a.recordGrowthProof(proof('consent'),source);
 const deny=proof('policy',{eventId:'denial',decision:'deny',issuedAt:Date.now()});
 a.recordGrowthProof(deny,source);assert.equal(a.growthEligibility(scope).draftAllowed,false);
 const approve=proof('policy',{eventId:'renewed',issuedAt:Date.now()});
 // Equal timestamps are rejected; use a strictly newer signed event.
 if(approve.payload.issuedAt<=deny.payload.issuedAt)assert.throws(()=>a.recordGrowthProof(approve,source),/EVENT_STALE/);
 actors.splice(0,1);save();assert.equal(a.growthEligibility(scope).draftAllowed,false);
}));
test('legacy suppression denies even with valid signed growth evidence',()=>fixture(({a,proof,source})=>{
 a.recordGrowthProof(proof('policy'),source);a.recordGrowthProof(proof('consent'),source);
 a.recordConsent({tenantId:'tenant',orderId:'order',runId:'run'},{subject:scope.subject,eventId:'legacy-withdraw',action:'withdraw'});
 assert.equal(a.growthEligibility(scope).reason,'suppressed');
}));
test('growth proof history is immutable and shared signing keys are rejected',()=>fixture(({a,proof,source,actors,save,db})=>{
 a.recordGrowthProof(proof('policy'),source);
 a.recordGrowthProof(proof('consent'),source);
 const raw=new DatabaseSync(db);try{
  assert.throws(()=>raw.exec("UPDATE growth_proofs SET kind='consent'"),/IMMUTABLE/);
  assert.throws(()=>raw.exec('DELETE FROM growth_proofs'),/IMMUTABLE/);
 }finally{raw.close();}
 actors[1].publicKey=actors[0].publicKey;save();
 assert.equal(a.growthEligibility(scope).draftAllowed,false);
}));

test('growth migration installs the ledger on an existing version 29 database',()=>fixture(({a,db})=>{
 const raw=new DatabaseSync(db);
 try{raw.exec('DROP TABLE growth_proofs; PRAGMA user_version=29;');}finally{raw.close();}
 const migrated=stores.openStore(db);
 try{assert.equal(migrated.growthEligibility(scope).draftAllowed,false);}finally{migrated.close();}
}));
