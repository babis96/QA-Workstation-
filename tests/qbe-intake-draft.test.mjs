import domainFixture from './helpers/domain-control-fixture.cjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign,createHash} from 'node:crypto';
import consent from '../lib/qbe-intake-consent.cjs';
import storeModule from '../lib/qbe-store.cjs';
import intake from '../lib/qbe-intake.cjs';
import {checkFixtureBilling} from './helpers/fixture-billing-check.mjs';
const details={domain:'https://shop.example/',urls:['https://shop.example/product'],
 skus:['T42'],journeys:['checkout'],language:'el',currency:'EUR',environment:'staging',retests:1,secretReference:'secret:demo'};
test('intake derives quote from exact scope and rejects excess or mixed domains',()=>{
 const draft=intake.draftIntake(details);
 assert.equal(draft.quote.priceCents,9900);assert.equal(draft.quote.currency,'EUR');
 assert.equal(draft.quote.scope.urls,1);assert.equal(draft.deadline.dueAt,null);assert.equal(draft.saleEnabled,false);
 for(const bad of [{...details,urls:Array.from({length:31},(_,i)=>'https://shop.example/p'+i)},
  {...details,skus:Array.from({length:6},(_,i)=>'sku'+i)},
  {...details,journeys:['a','b','c','d']},{...details,urls:['https://other.example/product']},
  {...details,secretReference:'actual password'},{...details,currency:'USD'}])assert.throws(()=>intake.draftIntake(bad),/INTAKE/);
});
test('draft revisions persist per tenant and stale updates cannot overwrite',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-intake-')),file=path.join(dir,'state.sqlite');
 const store=storeModule.openStore(file),scope={tenantId:'tenant_a',orderId:'order_a',runId:'intake'};
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});});
 const first=store.saveIntakeDraft(scope,details,0);
 assert.equal(first.revision,1);
 assert.throws(()=>store.put(scope,{state:'override'}),/INTAKE_RECORD_PROTECTED/);
 assert.throws(()=>store.put({...scope,runId:'other'},{kind:'order-intake'}),/invalid_payload/);
 assert.throws(()=>store.saveIntakeDraft(scope,details,0),/REVISION_CONFLICT/);
 const second=store.saveIntakeDraft(scope,{...details,retests:0},1);
 assert.equal(second.revision,2);assert.notEqual(first.digest,second.digest);
 assert.equal(store.getIntakeDraft({...scope,tenantId:'tenant_b'}),null);
 assert.equal(store.getIntakeDraft(scope).digest,second.digest);
});
test('signed consent expires or revokes and a changed scope requires new approval',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-consent-')),old=process.env.QBE_INTAKE_TRUST_PATH;
 const store=storeModule.openStore(path.join(dir,'state.sqlite'));
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'intake'};
 const rep=generateKeyPairSync('ed25519'),dns=generateKeyPairSync('ed25519');
 const publicPem=k=>k.publicKey.export({type:'spki',format:'pem'});
 const file=path.join(dir,'trust.json');
 fs.writeFileSync(file,JSON.stringify({signers:[
  {id:'representative',role:'authorized-representative',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:publicPem(rep)},
  {id:'domain_check',role:'domain-verifier',tenantId:scope.tenantId,domain:'https://shop.example',publicKey:publicPem(dns)}
 ]}),{mode:0o600});process.env.QBE_INTAKE_TRUST_PATH=file;
 t.after(()=>{store.close();fs.rmSync(dir,{recursive:true,force:true});if(old===undefined)delete process.env.QBE_INTAKE_TRUST_PATH;else process.env.QBE_INTAKE_TRUST_PATH=old;});
 const sha=b=>createHash('sha256').update(b).digest('hex');
 const signed=(payload,key)=>({payload,signature:sign(null,consent.signingBytes(payload),key.privateKey).toString('base64')});
 function proofs(draft,current=scope){
  const now=Date.now(),base={scope:current,digest:draft.digest,domain:draft.domain,revision:draft.revision,issuedAt:now-1,expiresAt:now+60000};
  const source=domainFixture.fixtureDomainSource(base,'domain_check',dns.privateKey);
  const domain=signed({...base,actorId:'domain_check',decision:'verified',sourceSha256:sha(source)},dns);
  const representative=signed({...base,actorId:'representative',decision:'accept',sourceSha256:sha(consent.signingBytes(domain.payload))},rep);
  return {domainSource:source,domainProof:domain,representative};
 }
 const draft=store.saveIntakeDraft(scope,{...details,environment:'local-fixture'});
 assert.throws(()=>store.requireIntakeConsent(scope,draft.digest),/CONSENT_REQUIRED/);
 const p=proofs(draft);assert.equal(consent.verifyAcceptance(scope,draft,p).kind,'accepted');
 const opaque=Buffer.from('opaque signed source');
 const opaqueDomain=signed({...p.domainProof.payload,sourceSha256:sha(opaque)},dns);
 const opaqueRepresentative=signed({...p.representative.payload,sourceSha256:sha(consent.signingBytes(opaqueDomain.payload))},rep);
 assert.throws(()=>store.acceptIntake(scope,{domainSource:opaque,domainProof:opaqueDomain,representative:opaqueRepresentative}),/DOMAIN_CONTROL_INVALID/);
 assert.throws(()=>store.acceptIntake(scope,{...p,domainSource:Buffer.from('changed')}),/SOURCE_MISMATCH/);
 const expired=signed({...p.representative.payload,issuedAt:Date.now()-2000,expiresAt:Date.now()-1000},rep);
 assert.throws(()=>store.acceptIntake(scope,{...p,representative:expired}),/SCOPE_INVALID/);
 const accepted=store.acceptIntake(scope,p);assert.ok(accepted.dueAt);assert.equal(store.requireIntakeConsent(scope,draft.digest).revision,1);
 const plan=store.planAcceptedIntake(scope,draft.digest);
 assert.deepEqual(plan.urls,details.urls);assert.equal(plan.scope.orderId,scope.orderId);
 assert.equal(plan.quote.scope.urls,1);assert.equal(plan.executionAuthorized,false);assert.equal(plan.dueAt,accepted.dueAt);
 assert.throws(()=>store.planAcceptedIntake(scope,'wrong'),/CONSENT_REQUIRED/);
 checkFixtureBilling({store,scope,draft,dir,makeAccepted(other){
  const next=store.saveIntakeDraft(other,{...details,environment:'local-fixture'});
  store.acceptIntake(other,proofs(next,other));return next;
 }});
 const clock=t.mock.method(Date,'now',()=>accepted.expiresAt);
 assert.throws(()=>store.requireIntakeConsent(scope,draft.digest),/CONSENT_REQUIRED/);clock.mock.restore();
 const reopen=storeModule.openStore(path.join(dir,'state.sqlite'));
 assert.equal(reopen.requireIntakeConsent(scope,draft.digest).revision,1);reopen.close();
 const revoke=signed({...p.representative.payload,decision:'revoke'},rep);assert.equal(consent.verifyRevocation(scope,draft,revoke).kind,'revoked');
 store.revokeIntake(scope,revoke);
 assert.throws(()=>store.requireIntakeConsent(scope,draft.digest),/CONSENT_REQUIRED/);
 const next=store.saveIntakeDraft(scope,{...details,retests:0},1);
 assert.throws(()=>store.acceptIntake(scope,p),/SCOPE_INVALID/);
 store.acceptIntake(scope,proofs(next));
 assert.equal(store.requireIntakeConsent(scope,next.digest).revision,2);const revised=store.saveIntakeDraft(scope,{...details,environment:'local-fixture'},2);assert.throws(()=>store.requireIntakeConsent(scope,next.digest),/CONSENT_REQUIRED/);assert.notEqual(revised.digest,next.digest);
});
