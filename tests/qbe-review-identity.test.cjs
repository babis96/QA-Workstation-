'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {generateKeyPairSync,sign}=require('node:crypto');
const {reviewIdentityNonce,verifyReviewIdentity}=require('../lib/qbe-review-identity.cjs');
const {verifyDeliveryReview,deliveryReviewSigningBytes}=require('../lib/qbe-delivery-reviews.cjs');
const pem=key=>key.export({format:'pem',type:'spki'});
const b64=v=>Buffer.from(JSON.stringify(v)).toString('base64url');
function fixture(t){
 const previous=process.env.QA_DELIVERY_REVIEW_TRUST_PATH;
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-review-identity-'));
 const file=path.join(dir,'trust.json'),reviewer=generateKeyPairSync('ed25519'),issuer=generateKeyPairSync('ed25519');
 const now=Date.now(),seconds=Math.floor(now/1000)-10;
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const expected={scope,digest:'a'.repeat(64),scopeDigest:'b'.repeat(64),previewSha256:'c'.repeat(64)};
 const payload={...expected,previewLanguage:'en',decision:'approve',reviewerId:'reviewer_a',
  reviewNonce:'d'.repeat(64),issuedAt:seconds*1000+100,expiresAt:now+600000};
 const trust={reviewers:[{id:'reviewer_a',tenantId:'tenant_a',role:'delivery-reviewer',publicKey:pem(reviewer.publicKey)}],
  identityProviders:[{issuer:'https://id.example.test',audience:'qa-delivery',humanAcr:['urn:human'],
   keys:[{kid:'id-key',publicKey:pem(issuer.publicKey)}]}],
  reviewerIdentities:[{issuer:'https://id.example.test',subject:'subject-1',tenantId:'tenant_a',
   reviewerId:'reviewer_a',role:'delivery-reviewer',enabled:true}]};
 const save=()=>fs.writeFileSync(file,JSON.stringify(trust),{mode:0o600});
 save();process.env.QA_DELIVERY_REVIEW_TRUST_PATH=file;
 t.after(()=>{if(previous===undefined)delete process.env.QA_DELIVERY_REVIEW_TRUST_PATH;
  else process.env.QA_DELIVERY_REVIEW_TRUST_PATH=previous;fs.rmSync(dir,{recursive:true,force:true});});
 const claims={iss:'https://id.example.test',sub:'subject-1',aud:'qa-delivery',acr:'urn:human',
  nonce:reviewIdentityNonce(payload),iat:seconds,auth_time:seconds,exp:seconds+300};
 const token=(c=claims,h={alg:'EdDSA',kid:'id-key',typ:'JWT'},key=issuer.privateKey)=>{
  const data=b64(h)+'.'+b64(c);
  return data+'.'+sign(null,Buffer.from(data),key).toString('base64url');
 };
 const proof=(p=payload,idToken=token())=>({payload:p,identityToken:idToken,
  signature:sign(null,deliveryReviewSigningBytes(p),reviewer.privateKey).toString('base64')});
 return {now,expected,payload,trust,claims,issuer,reviewer,save,token,proof};
}
test('delivery review requires a separately signed identity bound to the exact decision',t=>{
 const f=fixture(t),proof=f.proof();
 assert.deepEqual(verifyDeliveryReview(proof,f.expected),f.payload);
 assert.throws(()=>verifyDeliveryReview({...proof,identityToken:undefined},f.expected),/IDENTITY_INVALID/);
 const changed={...f.payload,decision:'reject'};
 assert.throws(()=>verifyDeliveryReview(f.proof(changed,proof.identityToken),f.expected),/IDENTITY_INVALID/);
 assert.throws(()=>verifyDeliveryReview({...proof,extra:true},f.expected),/IDENTITY_REQUIRED/);
});
test('identity rejects foreign issuer, audience, tenant, subject, role and machine authentication',t=>{
 const f=fixture(t);
 for(const patch of [{iss:'https://other.example.test'},{aud:'other'},{azp:'other'},
  {sub:'other'},{acr:'urn:service'},{nonce:'wrong'}]){
  assert.throws(()=>verifyDeliveryReview(f.proof(f.payload,f.token({...f.claims,...patch})),f.expected),/IDENTITY_INVALID/);
 }
 for(const patch of [{tenantId:'tenant_b'},{role:'worker'},{enabled:false},{reviewerId:'reviewer_b'}]){
  const original={...f.trust.reviewerIdentities[0]};
  Object.assign(f.trust.reviewerIdentities[0],patch);f.save();
  assert.throws(()=>verifyDeliveryReview(f.proof(),f.expected),/IDENTITY_INVALID/);
  f.trust.reviewerIdentities[0]=original;f.save();
 }
});
test('identity rejects invalid keys, algorithms, duplicate trust and token tampering',t=>{
 const f=fixture(t);
 for(const token of [
  f.token(f.claims,{alg:'none',kid:'id-key'}),
  f.token(f.claims,{alg:'EdDSA',kid:'unknown'}),
  f.token(f.claims,{alg:'EdDSA',kid:'id-key',jku:'https://evil.example.test'}),
  f.token(f.claims,undefined,f.reviewer.privateKey),
  f.token()+'.extra', 'not.a.token'
 ])assert.throws(()=>verifyDeliveryReview(f.proof(f.payload,token),f.expected),/IDENTITY_INVALID/);
 f.trust.identityProviders[0].keys.push({...f.trust.identityProviders[0].keys[0]});f.save();
 assert.throws(()=>verifyDeliveryReview(f.proof(),f.expected),/IDENTITY_INVALID/);
 f.trust.identityProviders[0].keys.pop();
 f.trust.identityProviders[0].keys[0].publicKey=pem(f.reviewer.publicKey);f.save();
 const sameKeyToken=f.token(f.claims,undefined,f.reviewer.privateKey);
 assert.throws(()=>verifyDeliveryReview(f.proof(f.payload,sameKeyToken),f.expected),/IDENTITY_INVALID/);
});
test('identity validates authentication freshness and expiry at the review time',t=>{
 const f=fixture(t);
 for(const patch of [{exp:f.claims.iat},{exp:f.claims.iat+601},{iat:f.claims.iat+20},
  {auth_time:f.claims.iat+1},{auth_time:f.claims.iat-301},{nbf:f.claims.iat+1}]){
  assert.throws(()=>verifyDeliveryReview(f.proof(f.payload,f.token({...f.claims,...patch})),f.expected),/IDENTITY_INVALID/);
 }
 assert.throws(()=>verifyReviewIdentity(f.token(),{...f.payload,scope:{...f.payload.scope,tenantId:'tenant_b'}},
  f.trust,f.reviewer.publicKey),/IDENTITY_INVALID/);
});
test('revoking the trusted human identity invalidates a previously signed decision',t=>{
 const f=fixture(t),proof=f.proof();
 assert.equal(verifyDeliveryReview(proof,f.expected).decision,'approve');
 f.trust.reviewerIdentities[0].enabled=false;f.save();
 assert.throws(()=>verifyDeliveryReview(proof,f.expected),/IDENTITY_INVALID/);
});
test('the durable review store refuses old submissions and rechecks revocation before publication',t=>{
 const f=fixture(t),storeModule=require('../lib/qbe-store.cjs');
 const db=storeModule.openStore(require('node:path').join(require('node:path').dirname(process.env.QA_DELIVERY_REVIEW_TRUST_PATH),'state.sqlite'));
 try{
  const {scope,digest,scopeDigest,previewSha256}=f.expected;
  const old={...f.payload,issuedAt:Date.now()-301000},seconds=Math.floor(old.issuedAt/1000);
  const oldToken=f.token({...f.claims,nonce:reviewIdentityNonce(old),iat:seconds,auth_time:seconds,exp:seconds+300});
  assert.throws(()=>db.recordSignedDeliveryReview(scope,digest,scopeDigest,previewSha256,f.proof(old,oldToken)),/SUBMISSION_EXPIRED/);
  assert.equal(db.getSignedDeliveryReview(scope,digest),null);
  assert.equal(db.recordSignedDeliveryReview(scope,digest,scopeDigest,previewSha256,f.proof()),true);
  f.trust.reviewerIdentities[0].enabled=false;f.save();
  assert.throws(()=>db.beginReviewedPublication(scope,digest,scopeDigest,previewSha256),/IDENTITY_INVALID/);
 }finally{db.close();}
});
