'use strict';
const {createHash,createPublicKey,verify,sign}=require('node:crypto');
const {isDeepStrictEqual}=require('node:util');
const {validateEvidenceSigner}=require('./evidence-receipt.cjs');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const digest=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
const id=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(value);
const keys=(value,names)=>value&&typeof value==='object'&&!Array.isArray(value)&&
 Object.keys(value).sort().join(',')===[...names].sort().join(',');
const fail=()=>{throw Error('SIGNED_PACKAGE_ATTESTATION_INVALID');};
function scopeOf(value){
 if(!keys(value,['tenantId','orderId','runId'])||!['tenantId','orderId','runId'].every(k=>id(value[k])))fail();
 return {tenantId:value.tenantId,orderId:value.orderId,runId:value.runId};
}
function signerIdentity(signer){
 const {signerId,privateKey}=validateEvidenceSigner(signer);
 return {signerId,publicKeySha256:sha(createPublicKey(privateKey).export({format:'der',type:'spki'}))};
}
// The signature covers the complete manifest, including every output's digest,
// scope, capture receipts and review data. Only the signature itself is excluded.
function manifestDigest(manifest){
 if(!manifest||typeof manifest!=='object'||Array.isArray(manifest)||
  manifest.signedEvidencePolicy!=='ed25519-v2'||!digest(manifest.scopeRevision)||
  !manifest.files||typeof manifest.files!=='object'||Array.isArray(manifest.files)||
  !Object.keys(manifest.files).length||!Object.values(manifest.files).every(digest))fail();
 const {signedPackageReceipt,...unsigned}=manifest;
 return sha(JSON.stringify(unsigned));
}
function sealPackageAttestation(manifest,signer){
 if(Object.hasOwn(manifest,'signedPackageReceipt'))fail();
 const {signerId,privateKey}=validateEvidenceSigner(signer);
 const record={version:1,kind:'fixture-package',scope:scopeOf(manifest.scope),
  scopeRevision:manifest.scopeRevision,manifestSha256:manifestDigest(manifest),signerId,
  issuedAt:new Date().toISOString()};
 return {record,signature:sign(null,Buffer.from(JSON.stringify(record)),privateKey).toString('base64')};
}
function verifyPackageAttestation(manifest,{expectedScope,trust}={}){
 if(!trust||trust.tenantId!==expectedScope?.tenantId||!(trust.trustedKeys instanceof Map)||
  !trust.trustedKeys.size||!Number.isSafeInteger(trust.maxAgeMs)||trust.maxAgeMs<0)
  throw Error('SIGNED_PACKAGE_TRUST_REQUIRED');
 const receipt=manifest?.signedPackageReceipt;
 if(!keys(receipt,['record','signature']))fail();
 const r=receipt.record;
 if(!keys(r,['version','kind','scope','scopeRevision','manifestSha256','signerId','issuedAt'])||
  r.version!==1||r.kind!=='fixture-package'||!id(r.signerId)||!digest(r.manifestSha256)||
  !digest(r.scopeRevision)||typeof r.issuedAt!=='string'||!Number.isFinite(Date.parse(r.issuedAt))||
  new Date(Date.parse(r.issuedAt)).toISOString()!==r.issuedAt||
  typeof receipt.signature!=='string')fail();
 const scope=scopeOf(r.scope);
 if(!isDeepStrictEqual(scope,scopeOf(expectedScope))||!isDeepStrictEqual(scope,manifest.scope)||
  r.scopeRevision!==manifest.scopeRevision)throw Error('SIGNED_PACKAGE_SCOPE_MISMATCH');
 if(r.manifestSha256!==manifestDigest(manifest))throw Error('SIGNED_PACKAGE_MANIFEST_CHANGED');
 const key=trust.trustedKeys.get(r.signerId);
 if(!key)throw Error('SIGNED_PACKAGE_SIGNER_UNTRUSTED');
 let publicKey;
 try{publicKey=key.type==='public'?key:createPublicKey(key);}catch{fail();}
 if(publicKey.asymmetricKeyType!=='ed25519')fail();
 const signature=Buffer.from(receipt.signature,'base64');
 if(signature.length!==64||signature.toString('base64')!==receipt.signature||
  !verify(null,Buffer.from(JSON.stringify(r)),publicKey,signature))
  throw Error('SIGNED_PACKAGE_SIGNATURE_INVALID');
 const now=trust.now===undefined?Date.now():trust.now;
 if(!Number.isSafeInteger(now))fail();
 const age=now-Date.parse(r.issuedAt);
 if(age<0||age>trust.maxAgeMs)throw Error('SIGNED_PACKAGE_EXPIRED');
 return r;
}
module.exports={signerIdentity,sealPackageAttestation,verifyPackageAttestation};
