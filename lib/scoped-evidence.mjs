import {createHash,createHmac,randomBytes,timingSafeEqual} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import receipts from './evidence-receipt.cjs';
import {inspectEvidencePng} from './evidence-png.mjs';

// Captures are authenticated for the lifetime of the local fixture process.
// A restarted process must capture again. This key is never exported.
const key=randomBytes(32);
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const mac=metadata=>createHmac('sha256',key).update(JSON.stringify(metadata)).digest();
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function metadata(input){
 const {scope,scopeRevision,caseId,engine,viewport,findingId,capturedAt,sha256,size,maskPolicy}=input||{};
 if(!scope||!['tenantId','orderId','runId'].every(k=>id(scope[k]))||
  !digest(scopeRevision)||!id(caseId)||!['chromium','firefox','webkit'].includes(engine)||
  !viewport||![viewport.width,viewport.height].every(n=>Number.isSafeInteger(n)&&n>0&&n<=8192)||
  maskPolicy!=='fixture-private-fields-v1'||!digest(findingId)||typeof capturedAt!=='string'||!Number.isFinite(Date.parse(capturedAt))||
  !digest(sha256)||!Number.isSafeInteger(size)||size<8||size>50000000)throw Error('INVALID_CAPTURE_METADATA');
 return {scope:{tenantId:scope.tenantId,orderId:scope.orderId,runId:scope.runId},scopeRevision,caseId,engine,
  viewport:{width:viewport.width,height:viewport.height},findingId,capturedAt,sha256,size,maskPolicy};
}
function png(bytes){
 return Buffer.isBuffer(bytes)&&bytes.length>=8&&bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'));
}
export function sealFixtureCapture({bytes,...input},signer){
 if(!png(bytes))throw Error('INVALID_CAPTURE_BYTES');
 try{inspectEvidencePng(bytes);}catch{throw Error('INVALID_CAPTURE_BYTES');}
 const signedReceipt=signer?receipts.sealEvidenceReceipt(bytes,{...input,kind:'screenshot'},signer):null;
 const record=metadata({...input,capturedAt:signedReceipt?.record.capturedAt??new Date().toISOString(),
  sha256:hash(bytes),size:bytes.length});
 return {record,bytes,signature:mac(record).toString('hex'),...(signedReceipt?{signedReceipt}:{})};
}
// This check can run after a recorder restart with independently supplied public keys.
export function verifySignedFixtureCapture(bytes,signedReceipt,expected,trust){
 if(!trust||trust.tenantId!==expected?.scope?.tenantId||!(trust.trustedKeys instanceof Map)||
  !Number.isSafeInteger(trust.maxAgeMs)||trust.maxAgeMs<0)throw Error('SIGNED_EVIDENCE_TRUST_REQUIRED');
 const signed=receipts.verifyEvidenceReceipt(bytes,signedReceipt,{expected:{...expected,kind:'screenshot',
  maskPolicy:'fixture-private-fields-v1'},trustedKeys:trust.trustedKeys,maxAgeMs:trust.maxAgeMs,
  ...(trust.now===undefined?{}:{now:trust.now})});
 const record=metadata(signed);
 if(expected.sha256!==undefined&&!isDeepStrictEqual(record,metadata(expected)))throw Error('CAPTURE_INTEGRITY_MISMATCH');
 return record;
}
export function verifyFixtureCapture(capture,expected,{requireSigned=false,trust}={}){
 if(!capture||!png(capture.bytes)||!digest(capture.signature))throw Error('INVALID_CAPTURE');
 const record=metadata(capture.record);
 const signature=Buffer.from(capture.signature,'hex');
 if(!timingSafeEqual(mac(record),signature)||record.sha256!==hash(capture.bytes)||record.size!==capture.bytes.length)
  throw Error('CAPTURE_INTEGRITY_MISMATCH');
 try{inspectEvidencePng(capture.bytes);}catch{throw Error('INVALID_CAPTURE_BYTES');}
 if(!expected||!['tenantId','orderId','runId'].every(k=>record.scope[k]===expected.scope?.[k])||
  !['scopeRevision','caseId','engine','findingId'].every(k=>record[k]===expected[k])||
  record.viewport.width!==expected.viewport?.width||record.viewport.height!==expected.viewport?.height)
  throw Error('CAPTURE_SCOPE_MISMATCH');
 if(requireSigned||capture.signedReceipt!==undefined)
  verifySignedFixtureCapture(capture.bytes,capture.signedReceipt,record,trust);
 return record;
}
