'use strict';
const {createHash,createPrivateKey,createPublicKey,sign,verify}=require('node:crypto');
const {isDeepStrictEqual}=require('node:util');
const {inspectEvidencePng}=require('./evidence-png.cjs');
const sha=b=>createHash('sha256').update(b).digest('hex');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const digest=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const keys=(obj,names)=>obj&&typeof obj==='object'&&Object.keys(obj).sort().join(',')===[...names].sort().join(',');
const fail=()=>{throw Error('EVIDENCE_RECEIPT_INVALID');};
function metadata(value){
 if(!value||!keys(value.scope,['tenantId','orderId','runId'])||
  !['tenantId','orderId','runId'].every(k=>id(value.scope[k]))||!digest(value.scopeRevision)||
  !id(value.caseId)||!digest(value.findingId)||!['chromium','firefox','webkit'].includes(value.engine)||
  !keys(value.viewport,['width','height'])||![value.viewport.width,value.viewport.height]
   .every(n=>Number.isSafeInteger(n)&&n>=1&&n<=8192)||
  !((value.kind==='screenshot'&&value.maskPolicy==='fixture-private-fields-v1')||
   (value.kind==='trace'&&value.maskPolicy==='trace-counts-only-v1')))fail();
 return {scope:{tenantId:value.scope.tenantId,orderId:value.scope.orderId,runId:value.scope.runId},
  scopeRevision:value.scopeRevision,caseId:value.caseId,engine:value.engine,
  viewport:{width:value.viewport.width,height:value.viewport.height},findingId:value.findingId,
  kind:value.kind,maskPolicy:value.maskPolicy};
}
function bytesValid(bytes,kind){
 if(!Buffer.isBuffer(bytes)||bytes.length<8||bytes.length>16000000)return false;
 if(kind==='screenshot')return bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'));
 if(kind==='trace')return bytes.subarray(0,4).equals(Buffer.from('504b0304','hex'));
 return false;
}
function privateEd(key){
 const k=key?.type==='private'?key:createPrivateKey(key);
 if(k.asymmetricKeyType!=='ed25519')fail();return k;
}
function publicEd(key){
 const k=key?.type==='public'?key:createPublicKey(key);
 if(k.asymmetricKeyType!=='ed25519')fail();return k;
}
function validateEvidenceSigner(signer){
 if(!signer||!id(signer.signerId))fail();
 return {signerId:signer.signerId,privateKey:privateEd(signer.privateKey)};
}
function sealEvidenceReceipt(bytes,input,{privateKey,signerId}={}){
 if(!bytesValid(bytes,input?.kind)||!id(signerId))fail();
 if(input.kind==='screenshot')try{inspectEvidencePng(bytes);}catch{fail();}
 const record={version:1,...metadata(input),signerId,capturedAt:new Date().toISOString(),
  sha256:sha(bytes),size:bytes.length};
 const signature=sign(null,Buffer.from(JSON.stringify(record)),privateEd(privateKey)).toString('base64');
 return {record,signature};
}
function verifyEvidenceReceipt(bytes,receipt,{expected,trustedKeys,now=Date.now(),maxAgeMs}={}){
 if(!bytesValid(bytes,receipt?.record?.kind)||!keys(receipt,['record','signature'])||!(trustedKeys instanceof Map)||
  !Number.isSafeInteger(now)||!Number.isSafeInteger(maxAgeMs)||maxAgeMs<0)fail();
 const r=receipt.record;
 const fields=['scope','scopeRevision','caseId','engine','viewport','findingId','kind','maskPolicy'];
 if(!keys(r,['version',...fields,'signerId','capturedAt','sha256','size'])||r.version!==1||
  !id(r.signerId)||!digest(r.sha256)||!Number.isSafeInteger(r.size)||
  typeof r.capturedAt!=='string'||!Number.isFinite(Date.parse(r.capturedAt))||
  new Date(Date.parse(r.capturedAt)).toISOString()!==r.capturedAt)fail();
 const normalized={version:1,...metadata(r),signerId:r.signerId,capturedAt:r.capturedAt,sha256:r.sha256,size:r.size};
 if(!isDeepStrictEqual(normalized,r)||typeof receipt.signature!=='string')fail();
 const sig=Buffer.from(receipt.signature,'base64');
 if(sig.length!==64||sig.toString('base64')!==receipt.signature)fail();
 const key=trustedKeys.get(r.signerId);if(!key)throw Error('EVIDENCE_SIGNER_UNTRUSTED');
 if(!verify(null,Buffer.from(JSON.stringify(normalized)),publicEd(key),sig))throw Error('EVIDENCE_SIGNATURE_INVALID');
 if(!isDeepStrictEqual(metadata(r),metadata(expected)))throw Error('EVIDENCE_SCOPE_MISMATCH');
 const age=now-Date.parse(r.capturedAt);
 if(age<0||age>maxAgeMs)throw Error('EVIDENCE_EXPIRED');
 if(r.size!==bytes.length||r.sha256!==sha(bytes))throw Error('EVIDENCE_BYTES_CHANGED');
 if(r.kind==='screenshot')try{inspectEvidencePng(bytes);}catch{fail();}
 return normalized;
}
module.exports={validateEvidenceMetadata:metadata,validateEvidenceSigner,sealEvidenceReceipt,verifyEvidenceReceipt};
