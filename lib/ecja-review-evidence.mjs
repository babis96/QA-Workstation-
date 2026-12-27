import fs from 'node:fs';
import {createPublicKey,verify} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const hash=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
// Canonical JSON lets an independent reviewer sign the same bytes.
function canonical(value){
 if(Array.isArray(value))return value.map(canonical);
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
 return value;
}
export function ecjaReviewSigningBytes(payload){return Buffer.from(JSON.stringify(canonical(payload)));}
 // The trust file is operator-provisioned. Keys supplied by a review are never trusted.
export function verifyEcjaReview(evidence,expected,{now=Date.now()}={}){
 const file=process.env.ECJA_REVIEW_TRUST_PATH;
 if(!file)throw Error('ECJA_REVIEW_TRUST_REQUIRED');
 const trust=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(file),'utf8'));
 const p=evidence?.payload;
 if(!p||Object.keys(p).sort().join(',')!==
  'caseId,decision,evidenceSha256,expiresAt,issuedAt,project,reviewerId,scope,scopeRevision'||
  !validId(p.reviewerId)||!hash(p.evidenceSha256)||!hash(p.scopeRevision)||
  !['approved','rejected'].includes(p.decision)||
  !['caseId','project','scopeRevision','evidenceSha256'].every(k=>p[k]===expected?.[k])||
  !p.scope||Object.keys(p.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>validId(p.scope[k])&&p.scope[k]===expected?.scope?.[k])||
  !Number.isSafeInteger(p.issuedAt)||!Number.isSafeInteger(p.expiresAt)||
  p.issuedAt>now||p.expiresAt<=now||p.expiresAt<=p.issuedAt||
  typeof evidence.signature!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(evidence.signature))
  throw Error('ECJA_REVIEW_SCOPE_INVALID');
 const reviewer=Array.isArray(trust.reviewers)?trust.reviewers.find(r=>
  r.id===p.reviewerId&&r.role==='qa-reviewer'&&r.tenantId===p.scope.tenantId):null;
 if(!reviewer)throw Error('ECJA_REVIEWER_UNTRUSTED');
 let valid=false;
 try{
  const key=createPublicKey(reviewer.publicKey);
  if(key.asymmetricKeyType!=='ed25519')throw Error('invalid key');
  valid=verify(null,ecjaReviewSigningBytes(p),key,Buffer.from(evidence.signature,'base64'));
 }catch{}
 if(!valid)throw Error('ECJA_REVIEW_SIGNATURE_INVALID');
 return p.decision;
}
