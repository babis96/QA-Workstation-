// Human assessments are valid only for the exact finding and verified capture.
import {createHash,createPublicKey,verify} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import reviewIdentity from './qbe-review-identity.cjs';
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function canonical(v){
 if(Array.isArray(v))return v.map(canonical);
 if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));
 return v;
}
export const findingAssessmentSigningBytes=payload=>Buffer.from(JSON.stringify(canonical(payload)));
export function findingAssessmentDigest({scope,scopeRevision,findingId,finding,captureSha256}){
 if(!scope||Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>id(scope[k]))||
  ![scopeRevision,findingId,captureSha256,finding?.fingerprint].every(hex)||
  finding.confirmed!==true||!['ui','api'].includes(finding.source))throw Error('FINDING_EVIDENCE_INVALID');
 return createHash('sha256').update(findingAssessmentSigningBytes({scope,scopeRevision,findingId,finding,captureSha256})).digest('hex');
}
export function verifyFindingAssessment(evidence,expected,{now=Date.now(),producerPublicKey}={}){
 const file=process.env.QA_FINDING_REVIEW_TRUST_PATH;
 if(!file)throw Error('FINDING_REVIEW_TRUST_REQUIRED');
 const trust=privatePath.readPrivateTrustJson(file),p=evidence?.payload;
 const fields=p?Object.keys(p).sort().join(','):'';
 if(!p||!['confidence,decision,evidenceSha256,expiresAt,findingId,impact,issuedAt,reviewNonce,reviewerId,scope,scopeRevision,severity',
  'confidence,decision,evidenceSha256,expiresAt,findingId,impact,issuedAt,reviewerId,scope,scopeRevision,severity'].includes(fields)||
  !id(p.reviewerId)||!hex(p.findingId)||!hex(p.evidenceSha256)||!hex(p.scopeRevision)||
  !p.scope||Object.keys(p.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>id(p.scope[k])&&p.scope[k]===expected?.scope?.[k])||
  !['findingId','evidenceSha256','scopeRevision'].every(k=>p[k]===expected?.[k])||
  !['approved','rejected'].includes(p.decision)||!['low','medium','high','critical'].includes(p.severity)||
  !['low','medium','high'].includes(p.confidence)||!p.impact||Object.keys(p.impact).sort().join(',')!=='el,en'||
  !['el','en'].every(k=>typeof p.impact[k]==='string'&&p.impact[k].trim().length>=10&&p.impact[k].length<=500&&!/[\x00-\x1f]/.test(p.impact[k]))||
  !Number.isSafeInteger(p.issuedAt)||!Number.isSafeInteger(p.expiresAt)||p.issuedAt>now||p.expiresAt<=now||p.expiresAt<=p.issuedAt||
  typeof evidence.signature!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(evidence.signature))
  throw Error('FINDING_REVIEW_SCOPE_INVALID');
 const reviewers=Array.isArray(trust.reviewers)?trust.reviewers.filter(r=>
  r.id===p.reviewerId&&r.role==='qa-reviewer'&&r.tenantId===p.scope.tenantId):[];
 if(reviewers.length!==1)throw Error('FINDING_REVIEWER_UNTRUSTED');
 let valid=false,key;
 try{
  key=createPublicKey(reviewers[0].publicKey);
  if(producerPublicKey){
   const producer=producerPublicKey.type==='public'?producerPublicKey:createPublicKey(producerPublicKey);
   const der=k=>k.export({format:'der',type:'spki'});
   if(der(producer).equals(der(key)))throw Error('FINDING_REVIEW_SEPARATION_REQUIRED');
  }
  const signature=Buffer.from(evidence.signature,'base64');
  if(key.asymmetricKeyType==='ed25519'&&signature.length===64&&signature.toString('base64')===evidence.signature)
   valid=verify(null,findingAssessmentSigningBytes(p),key,signature);
 }catch(error){if(error.message==='FINDING_REVIEW_SEPARATION_REQUIRED')throw error;}
 if(!valid)throw Error('FINDING_REVIEW_SIGNATURE_INVALID');
 if(!hex(p.reviewNonce)||Object.keys(evidence).sort().join(',')!=='identityToken,payload,signature')
  throw Error('FINDING_REVIEW_IDENTITY_REQUIRED');
 reviewIdentity.verifyReviewIdentity(evidence.identityToken,p,trust,key,'qa-reviewer');
 // A low-confidence review can be recorded as a rejection, but cannot
 // authorize a severity or impact claim in the client report.
 if(p.decision==='approved'&&p.confidence==='low')throw Error('FINDING_REVIEW_CONFIDENCE_INSUFFICIENT');
 return p.decision==='approved'?{verified:true,severity:p.severity,confidence:p.confidence,impact:{...p.impact},reviewerId:p.reviewerId}:null;
}
