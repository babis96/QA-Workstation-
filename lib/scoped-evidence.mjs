import {createHash,createHmac,randomBytes,timingSafeEqual} from 'node:crypto';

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
export function sealFixtureCapture({bytes,...input}){
 if(!png(bytes))throw Error('INVALID_CAPTURE_BYTES');
 const record=metadata({...input,capturedAt:new Date().toISOString(),sha256:hash(bytes),size:bytes.length});
 return {record,bytes,signature:mac(record).toString('hex')};
}
export function verifyFixtureCapture(capture,expected){
 if(!capture||!png(capture.bytes)||!digest(capture.signature))throw Error('INVALID_CAPTURE');
 const record=metadata(capture.record);
 const signature=Buffer.from(capture.signature,'hex');
 if(!timingSafeEqual(mac(record),signature)||record.sha256!==hash(capture.bytes)||record.size!==capture.bytes.length)
  throw Error('CAPTURE_INTEGRITY_MISMATCH');
 if(!expected||!['tenantId','orderId','runId'].every(k=>record.scope[k]===expected.scope?.[k])||
  !['scopeRevision','caseId','engine','findingId'].every(k=>record[k]===expected[k])||
  record.viewport.width!==expected.viewport?.width||record.viewport.height!==expected.viewport?.height)
  throw Error('CAPTURE_SCOPE_MISMATCH');
 return record;
}
