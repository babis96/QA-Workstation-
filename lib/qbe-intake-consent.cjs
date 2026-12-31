'use strict';
const fs=require('node:fs');
const {createHash,createPublicKey,verify}=require('node:crypto');
const {readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {validateDomainSource}=require('./qbe-domain-control.cjs');
const canonical=v=>v&&typeof v==='object'&&!Array.isArray(v)?
 Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):Array.isArray(v)?v.map(canonical):v;
const signingBytes=v=>Buffer.from(JSON.stringify(canonical(v)));
const sha=b=>createHash('sha256').update(b).digest('hex');
function verifyProof(proof,expected,role,now){
 const file=process.env.QBE_INTAKE_TRUST_PATH;
 if(!file)throw Error('INTAKE_TRUST_REQUIRED');
 const trust=readPrivateTrustJson(file),p=proof?.payload;
 if(!p||Object.keys(p).sort().join(',')!=='actorId,decision,digest,domain,expiresAt,issuedAt,revision,scope,sourceSha256'||
  !['decision','digest','domain','revision'].every(k=>p[k]===expected[k])||
  !p.scope||Object.keys(p.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>p.scope[k]===expected.scope[k])||
  typeof p.actorId!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(p.actorId)||
  !Number.isSafeInteger(p.issuedAt)||!Number.isSafeInteger(p.expiresAt)||p.issuedAt>now||p.expiresAt<=now||
  p.expiresAt<=p.issuedAt||typeof p.sourceSha256!=='string'||!/^[a-f0-9]{64}$/.test(p.sourceSha256)||
  typeof proof.signature!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(proof.signature))throw Error('INTAKE_PROOF_SCOPE_INVALID');
 const actors=Array.isArray(trust.signers)?trust.signers.filter(a=>a.id===p.actorId&&a.role===role&&
  a.tenantId===p.scope.tenantId&&a.domain===p.domain):[];
 if(actors.length!==1)throw Error('INTAKE_SIGNER_UNTRUSTED');
 const actor=actors[0];
 let valid=false;
 try{const key=createPublicKey(actor.publicKey),signature=Buffer.from(proof.signature,'base64');
  valid=key.asymmetricKeyType==='ed25519'&&signature.length===64&&
   signature.toString('base64')===proof.signature&&verify(null,signingBytes(p),key,signature);}catch{}
 if(!valid)throw Error('INTAKE_SIGNATURE_INVALID');
 return p;
}
function verifyAcceptance(scope,draft,{representative,domainProof,domainSource,scopeDigest},now=Date.now()){
 if(scopeDigest!==undefined&&(typeof scopeDigest!=='string'||!/^[a-f0-9]{64}$/.test(scopeDigest)))
  throw Error('INTAKE_SCOPE_DIGEST_INVALID');
 if(!Buffer.isBuffer(domainSource)||!domainSource.length||domainSource.length>1000000)throw Error('INTAKE_DOMAIN_SOURCE_REQUIRED');
 const expected={scope,digest:draft.digest,domain:draft.domain,revision:draft.revision};
 const domain=verifyProof(domainProof,{...expected,decision:'verified'},'domain-verifier',now);
 if(domain.sourceSha256!==sha(domainSource))throw Error('INTAKE_DOMAIN_SOURCE_MISMATCH');
 const signers=readPrivateTrustJson(process.env.QBE_INTAKE_TRUST_PATH).signers;
 const actors=signers.filter(a=>a.id===domain.actorId&&a.role==='domain-verifier'&&
  a.tenantId===scope.tenantId&&a.domain===draft.domain);
 if(actors.length!==1)throw Error('INTAKE_SIGNER_UNTRUSTED');
 validateDomainSource(domainSource,domain,actors[0].publicKey);
 const consent=verifyProof(representative,{...expected,decision:'accept'},'authorized-representative',now);
 const representatives=signers.filter(a=>a.id===consent.actorId&&a.role==='authorized-representative'&&
  a.tenantId===scope.tenantId&&a.domain===draft.domain);
 if(representatives.length!==1||domain.actorId===consent.actorId)throw Error('INTAKE_SIGNER_INDEPENDENCE_REQUIRED');
 try{
  const keyBytes=a=>createPublicKey(a.publicKey).export({format:'der',type:'spki'});
  if(keyBytes(actors[0]).equals(keyBytes(representatives[0])))throw Error('shared key');
 }catch{throw Error('INTAKE_SIGNER_INDEPENDENCE_REQUIRED');}
 const source=scopeDigest===undefined?domain:{domainProof:domain,scopeDigest};
 if(consent.sourceSha256!==sha(signingBytes(source)))throw Error('INTAKE_CONSENT_DOMAIN_MISMATCH');
 return {kind:'accepted',at:now,expiresAt:Math.min(domain.expiresAt,consent.expiresAt),
  digest:draft.digest,revision:draft.revision,domainProofSha256:sha(signingBytes(domain)),
  representativeId:consent.actorId,consentSha256:sha(signingBytes(consent)),
  ...(scopeDigest?{scopeDigest}:{})};
}
function verifyRevocation(scope,draft,proof,now=Date.now()){
 const p=verifyProof(proof,{scope,digest:draft.digest,domain:draft.domain,revision:draft.revision,decision:'revoke'},
  'authorized-representative',now);
 return {kind:'revoked',at:now,digest:draft.digest,revision:draft.revision,representativeId:p.actorId,proofSha256:sha(signingBytes(p))};
}
module.exports={signingBytes,verifyAcceptance,verifyRevocation};
