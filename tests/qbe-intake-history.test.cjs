'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {DatabaseSync}=require('node:sqlite');
const {generateKeyPairSync,sign,createHash}=require('node:crypto');
const {openStore}=require('../lib/qbe-store.cjs');
const {signingBytes}=require('../lib/qbe-intake-consent.cjs');
const {fixtureDomainSource}=require('./helpers/domain-control-fixture.cjs');
const {verifyIntakeHistory}=require('../lib/qbe-intake-history.cjs');

const hash=b=>createHash('sha256').update(b).digest('hex');
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'intake'};
const details={domain:'https://shop.example/',urls:['https://shop.example/product'],skus:['SKU1'],
 journeys:['checkout'],language:'en',currency:'EUR',environment:'local-fixture',retests:1};
function setup(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-intake-history-'));
 const old=process.env.QBE_INTAKE_TRUST_PATH;
 const domain=generateKeyPairSync('ed25519'),rep=generateKeyPairSync('ed25519');
 const pub=k=>k.publicKey.export({type:'spki',format:'pem'});
 const trust=path.join(root,'trust.json'),database=path.join(root,'state.sqlite');
 const write=(file,value)=>fs.writeFileSync(file,typeof value==='string'?value:JSON.stringify(value),{mode:0o600});
 write(trust,{signers:[
  {id:'domain_check',role:'domain-verifier',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:pub(domain)},
  {id:'representative',role:'authorized-representative',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:pub(rep)}]});
 process.env.QBE_INTAKE_TRUST_PATH=trust;
 const store=openStore(database);
 t.after(()=>{store.close();fs.rmSync(root,{recursive:true,force:true});
  if(old===undefined)delete process.env.QBE_INTAKE_TRUST_PATH;else process.env.QBE_INTAKE_TRUST_PATH=old;});
 const signed=(payload,key)=>({payload,signature:sign(null,signingBytes(payload),key.privateKey).toString('base64')});
 function proofs(draft){
  const at=Date.now(),base={scope,digest:draft.digest,domain:draft.domain,revision:draft.revision,issuedAt:at-1000,expiresAt:at+60000};
  const source=fixtureDomainSource(base,'domain_check',domain.privateKey);
  const domainProof=signed({...base,actorId:'domain_check',decision:'verified',sourceSha256:hash(source)},domain);
  const representative=signed({...base,actorId:'representative',decision:'accept',sourceSha256:hash(signingBytes(domainProof.payload))},rep);
  return {domainSource:source,domainProof,representative};
 }
 function read(){
  const db=new DatabaseSync(database,{readOnly:true});
  try{return JSON.parse(db.prepare('SELECT payload FROM records WHERE tenant=? AND ord=? AND run=?')
   .get(scope.tenantId,scope.orderId,scope.runId).payload);}finally{db.close();}
 }
 return {root,store,database,trust,write,proofs,read,signed,rep};
}

test('historical proofs reject tampering, foreign scope and missing evidence',t=>{
 const {store,proofs,read,signed,rep}=setup(t);
 const first=store.saveIntakeDraft(scope,details),p=proofs(first);
 const accepted=store.acceptIntake(scope,p);
 assert.equal(accepted.signedProofs,undefined);
 const sources=new Map([[1,p.domainSource]]);
 const original=read(),result=verifyIntakeHistory(scope,original,sources);
 assert.equal(result.verified,true);assert.equal(result.effectiveState,'accepted');
 assert.equal(result.executionAuthorized,false);
 const clone=()=>structuredClone(original);
 const changed=clone();changed.events[0].signedProofs.representative.signature=Buffer.alloc(64).toString('base64');
 assert.throws(()=>verifyIntakeHistory(scope,changed,sources),/SIGNATURE_INVALID/);
 const missing=clone();delete missing.events[0].signedProofs;
 assert.throws(()=>verifyIntakeHistory(scope,missing,sources),/EVIDENCE_REQUIRED/);
 const revision=clone();revision.revisions[0].urls=['https://shop.example/other'];
 assert.throws(()=>verifyIntakeHistory(scope,revision,sources),/REVISION/);
 const metadata=clone();metadata.events[0].dueAt='2099-01-01T00:00:00.000Z';
 assert.throws(()=>verifyIntakeHistory(scope,metadata,sources),/EVENT_CHANGED/);
 assert.throws(()=>verifyIntakeHistory({...scope,tenantId:'tenant_b'},original,sources),/SCOPE_INVALID/);
 assert.throws(()=>verifyIntakeHistory(scope,original,new Map([[1,Buffer.from('changed')]])),/SOURCE_MISMATCH/);
 assert.equal(verifyIntakeHistory(scope,original,sources,{now:accepted.expiresAt+1}).effectiveState,'expired');
 const revoke=signed({...p.representative.payload,decision:'revoke'},rep);
 store.revokeIntake(scope,revoke);
 assert.equal(verifyIntakeHistory(scope,read(),sources).effectiveState,'revoked');
 const second=store.saveIntakeDraft(scope,{...details,retests:0},1);
 assert.equal(verifyIntakeHistory(scope,read(),sources).effectiveState,'draft');
 const next=proofs(second);store.acceptIntake(scope,next);sources.set(2,next.domainSource);
 const after=verifyIntakeHistory(scope,read(),sources);
 assert.equal(after.accepted,2);assert.equal(after.revoked,1);assert.equal(after.latestRevision,2);
});

test('read-only audit command requires private inputs and preserves the database',t=>{
 const {root,store,database,write,proofs,read}=setup(t);
 const draft=store.saveIntakeDraft(scope,details),p=proofs(draft);store.acceptIntake(scope,p);
 const source=path.join(root,'source.bin'),request=path.join(root,'request.json');
 fs.writeFileSync(source,p.domainSource,{mode:0o600});write(request,{database,scope,sources:{1:source}});
 const script=path.join(__dirname,'../scripts/audit-intake-history.mjs');
 const run=()=>spawnSync(process.execPath,[script,request],{encoding:'utf8',timeout:10000,env:process.env});
 const before=read(),ok=run();
 assert.equal(ok.status,0,ok.stderr);assert.equal(JSON.parse(ok.stdout).verified,true);
 assert.deepEqual(read(),before);
 fs.chmodSync(request,0o644);assert.equal(run().status,2);fs.chmodSync(request,0o600);
 fs.chmodSync(source,0o644);assert.equal(run().status,2);fs.chmodSync(source,0o600);
 fs.writeFileSync(source,'tampered');
 const bad=run();assert.equal(bad.status,2);assert.doesNotMatch(bad.stdout,/signature|shop\.example/);
 assert.deepEqual(read(),before);
 fs.symlinkSync(source,path.join(root,'linked'));
 write(request,{database,scope,sources:{1:path.join(root,'linked')}});
 assert.equal(run().status,2);
});
