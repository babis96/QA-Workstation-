// Human assessments are valid only for the exact finding and verified capture.
import fs from 'node:fs';
import {createHash,createPublicKey,verify} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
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
export function verifyFindingAssessment(evidence,expected,{now=Date.now()}={}){
 const file=process.env.QA_FINDING_REVIEW_TRUST_PATH;
 if(!file)throw Error('FINDING_REVIEW_TRUST_REQUIRED');
 const trust=JSON.parse(fs.readFileSync(privatePath.assertPrivatePath(file),'utf8')),p=evidence?.payload;
 if(!p||Object.keys(p).sort().join(',')!==
  'confidence,decision,evidenceSha256,expiresAt,findingId,impact,issuedAt,reviewerId,scope,scopeRevision,severity'||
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
 const reviewer=Array.isArray(trust.reviewers)?trust.reviewers.find(r=>
  r.id===p.reviewerId&&r.role==='qa-reviewer'&&r.tenantId===p.scope.tenantId):null;
 if(!reviewer)throw Error('FINDING_REVIEWER_UNTRUSTED');
 let valid=false;
 try{
  const key=createPublicKey(reviewer.publicKey);
  if(key.asymmetricKeyType==='ed25519')valid=verify(null,findingAssessmentSigningBytes(p),key,Buffer.from(evidence.signature,'base64'));
 }catch{}
 if(!valid)throw Error('FINDING_REVIEW_SIGNATURE_INVALID');
 return p.decision==='approved'?{verified:true,severity:p.severity,confidence:p.confidence,impact:{...p.impact},reviewerId:p.reviewerId}:null;
}
