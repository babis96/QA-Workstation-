import {createHash} from 'node:crypto';
import {verifyEcjaReview,ecjaReviewSigningBytes} from './ecja-review-evidence.mjs';
import {fixtureViewports,viewportKey} from './fixture-viewports.mjs';
const hash=v=>createHash('sha256').update(v).digest('hex');
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const reasons=new Set(['NO_VARIANTS','NO_COUPON','NO_SHIPPING','NO_ACCOUNT','CONTRACT_NOT_APPLICABLE']);
// Non-applicability requires a separately signed review of the actual source bytes.
export function verifyEcjaApplicability(evidence,expected){
 const r=evidence?.record;
 if(!r||Object.keys(r).sort().join(',')!==
  'caseId,explanation,project,reasonCode,scope,scopeRevision,sourceSha256,viewport'||
  !['caseId','project','scopeRevision'].every(k=>r[k]===expected?.[k])||!digest(r.scopeRevision)||
  !r.scope||Object.keys(r.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>typeof r.scope[k]==='string'&&r.scope[k]===expected?.scope?.[k])||
  !reasons.has(r.reasonCode)||typeof r.explanation!=='string'||r.explanation.length<20||r.explanation.length>500||
  !Buffer.isBuffer(evidence.source)||!evidence.source.length||evidence.source.length>1000000||
  !digest(r.sourceSha256)||hash(evidence.source)!==r.sourceSha256||
  viewportKey(fixtureViewports([r.viewport])[0])!==viewportKey(fixtureViewports([expected?.viewport])[0]))
  throw Error('ECJA_APPLICABILITY_INVALID');
 const evidenceSha256=hash(ecjaReviewSigningBytes(r));
 const decision=verifyEcjaReview(evidence.review,{...expected,evidenceSha256});
 if(decision!=='approved')throw Error('ECJA_APPLICABILITY_REJECTED');
 return r.reasonCode;
}
