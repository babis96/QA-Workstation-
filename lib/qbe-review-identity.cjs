'use strict';
// Verify an independently issued OIDC ID token for this exact review. The
// operator provisions issuer keys and the subject-to-role mapping separately.
const {createHash,createPublicKey,verify}=require('node:crypto');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const nonempty=s=>typeof s==='string'&&s.length>0&&s.length<=512;
const fail=()=>{throw Error('DELIVERY_REVIEW_IDENTITY_INVALID');};
function canonical(v){
 if(Array.isArray(v))return v.map(canonical);
 if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));
 return v;
}
function reviewIdentityNonce(payload){
 const {issuedAt,...challenge}=payload;
 return createHash('sha256').update(JSON.stringify(canonical(challenge))).digest('base64url');
}
function decode(part){
 if(typeof part!=='string'||!part||!/^[A-Za-z0-9_-]+$/.test(part))fail();
 const bytes=Buffer.from(part,'base64url');
 if(bytes.toString('base64url')!==part)fail();
 try{const parsed=JSON.parse(bytes.toString('utf8'));if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))fail();return parsed;}
 catch{fail();}
}
function verifyReviewIdentity(token,payload,trust,reviewerKey,role='delivery-reviewer'){
 if(!['delivery-reviewer','qa-reviewer'].includes(role)||typeof token!=='string'||token.length>16384||!id(payload?.reviewerId)||!id(payload?.scope?.tenantId)||
  !Number.isSafeInteger(payload.issuedAt)||!(/^[a-f0-9]{64}$/).test(payload.reviewNonce||'')||
  !Array.isArray(trust?.identityProviders)||
  !Array.isArray(trust?.reviewerIdentities))fail();
 const parts=token.split('.');if(parts.length!==3)fail();
 const header=decode(parts[0]),claims=decode(parts[1]);
 if(Object.keys(header).some(k=>!['alg','kid','typ'].includes(k))||header.alg!=='EdDSA'||
  (header.typ!==undefined&&header.typ!=='JWT')||!nonempty(header.kid)||
  !nonempty(claims.iss)||!nonempty(claims.sub))fail();
 const providers=trust.identityProviders.filter(p=>p&&p.issuer===claims.iss);
 if(providers.length!==1)fail();
 const provider=providers[0],keys=Array.isArray(provider.keys)?provider.keys.filter(k=>k?.kid===header.kid):[];
 if(keys.length!==1||!nonempty(provider.audience)||!Array.isArray(provider.humanAcr)||!provider.humanAcr.length||
  !provider.humanAcr.every(nonempty))fail();
 const identities=trust.reviewerIdentities.filter(i=>i&&i.issuer===claims.iss&&i.subject===claims.sub&&
  i.tenantId===payload.scope.tenantId&&i.reviewerId===payload.reviewerId&&i.role===role&&i.enabled===true);
 if(identities.length!==1||claims.aud!==provider.audience||
  (claims.azp!==undefined&&claims.azp!==provider.audience)||!provider.humanAcr.includes(claims.acr)||
  claims.nonce!==reviewIdentityNonce(payload)||
  ![claims.iat,claims.exp,claims.auth_time].every(n=>Number.isSafeInteger(n)&&n>=0)||
  claims.exp<=claims.iat||claims.exp-claims.iat>600||claims.auth_time>claims.iat||
  claims.iat*1000>payload.issuedAt||claims.exp*1000<=payload.issuedAt||
  payload.issuedAt-claims.auth_time*1000>300000||
  (claims.nbf!==undefined&&(!Number.isSafeInteger(claims.nbf)||claims.nbf*1000>payload.issuedAt)))fail();
 let key,signature;
 try{
  key=createPublicKey(keys[0].publicKey);
  const reviewerPublic=reviewerKey?.type==='public'?reviewerKey:createPublicKey(reviewerKey);
  if(key.export({format:'der',type:'spki'}).equals(reviewerPublic.export({format:'der',type:'spki'})))fail();
  signature=Buffer.from(parts[2],'base64url');
  if(key.asymmetricKeyType!=='ed25519'||signature.length!==64||signature.toString('base64url')!==parts[2]||
   !verify(null,Buffer.from(parts[0]+'.'+parts[1]),key,signature))fail();
 }catch{fail();}
 return {issuer:claims.iss,subject:claims.sub,reviewerId:payload.reviewerId};
}
module.exports={reviewIdentityNonce,verifyReviewIdentity};
