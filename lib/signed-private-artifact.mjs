import path from 'node:path';
import {createHash,createPublicKey,sign,verify} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import receipts from './evidence-receipt.cjs';
import {projectClipboardText} from './dashboard-clipboard.mjs';
import {assertClientPdfPrivacy,assertClientArtifactText} from './client-artifact-privacy.mjs';
import {requirePrivateOutputDirectory,writePrivateExport,writePrivateReportPdfBundle} from './legacy-private-output.mjs';

const policies=Object.freeze({pdf:'client-pdf-privacy-v1',log:'status-lines-only-v1',
 'clipboard-output':'dashboard-clipboard-v1','clipboard-retest':'dashboard-clipboard-v1'});
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const fields=['scope','scopeRevision','caseId','engine','viewport','findingId','kind','maskPolicy'];
const keys=(value,names)=>value&&typeof value==='object'&&!Array.isArray(value)&&
 Object.keys(value).sort().join(',')===[...names].sort().join(',');
const fail=()=>{throw Error('PRIVATE_ARTIFACT_RECEIPT_INVALID');};
function metadata(value){
 if(!keys(value,fields)||!Object.hasOwn(policies,value.kind)||policies[value.kind]!==value.maskPolicy)fail();
 const common=receipts.validateEvidenceMetadata({...value,kind:'screenshot',maskPolicy:'fixture-private-fields-v1'});
 return {...common,kind:value.kind,maskPolicy:value.maskPolicy};
}
function bytesOf(bytes){
 if(!Buffer.isBuffer(bytes)||!bytes.length||bytes.length>16000000)fail();
 return bytes;
}
function textOf(bytes){
 try{return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes);}catch{fail();}
}
function publicKey(value){
 try{const key=value?.type==='public'?value:createPublicKey(value);
  if(key.asymmetricKeyType!=='ed25519')fail();return key;
 }catch{fail();}
}
export function sealPrivateArtifact(bytes,input,signer){
 bytesOf(bytes);
 const {signerId,privateKey}=receipts.validateEvidenceSigner(signer);
 const record={version:1,...metadata(input),signerId,issuedAt:new Date().toISOString(),
  size:bytes.length,sha256:sha(bytes)};
 return {record,signature:sign(null,Buffer.from(JSON.stringify(record)),privateKey).toString('base64')};
}
// Trust is supplied independently of the artifact. Verify bytes and policy again
// at the destination, including when a trusted signer signs unsafe content.
export function verifyPrivateArtifact(bytes,receipt,{tenantId,expected,trustedKeys,maxAgeMs,now=Date.now()}={}){
 bytesOf(bytes);
 if(!expected||tenantId!==expected.scope?.tenantId||!(trustedKeys instanceof Map)||
  !Number.isSafeInteger(now)||!Number.isSafeInteger(maxAgeMs)||maxAgeMs<0)fail();
 const wanted=metadata(expected);
 if(!keys(receipt,['record','signature'])||!keys(receipt.record,
  ['version',...fields,'signerId','issuedAt','size','sha256']))fail();
 const r=receipt.record;
 const actual=metadata(Object.fromEntries(fields.map(k=>[k,r[k]])));
 if(r.version!==1||!isDeepStrictEqual(actual,wanted)||typeof r.signerId!=='string'||
  !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(r.signerId)||typeof r.issuedAt!=='string'||
  !Number.isFinite(Date.parse(r.issuedAt))||new Date(Date.parse(r.issuedAt)).toISOString()!==r.issuedAt||
  !Number.isSafeInteger(r.size)||typeof r.sha256!=='string'||!/^[a-f0-9]{64}$/.test(r.sha256)||
  typeof receipt.signature!=='string')fail();
 const key=trustedKeys.get(r.signerId);
 if(!key)throw Error('PRIVATE_ARTIFACT_SIGNER_UNTRUSTED');
 const sig=Buffer.from(receipt.signature,'base64');
 if(sig.length!==64||sig.toString('base64')!==receipt.signature||
  !verify(null,Buffer.from(JSON.stringify(r)),publicKey(key),sig))throw Error('PRIVATE_ARTIFACT_SIGNATURE_INVALID');
 const age=now-Date.parse(r.issuedAt);
 if(age<0||age>maxAgeMs)throw Error('PRIVATE_ARTIFACT_EXPIRED');
 if(r.size!==bytes.length||r.sha256!==sha(bytes))throw Error('PRIVATE_ARTIFACT_BYTES_CHANGED');
 if(r.kind==='pdf')assertClientPdfPrivacy(bytes);
 else{
  const text=textOf(bytes),kind=r.kind==='clipboard-retest'?'retest':'output';
  if(projectClipboardText(text,kind)!==text)throw Error('PRIVATE_ARTIFACT_CONTENT_REJECTED');
  assertClientArtifactText(text);
 }
 return {...actual,signerId:r.signerId,issuedAt:r.issuedAt,sha256:r.sha256,size:r.size};
}
export function exportPrivateArtifact(file,bytes,receipt,trust,{root}={}){
 const verified=verifyPrivateArtifact(bytes,receipt,trust);
 const directory=requirePrivateOutputDirectory(path.dirname(file),{root});
 if(verified.kind==='pdf'&&path.basename(file)==='report.pdf'){
  writePrivateReportPdfBundle(directory,{'report.pdf':bytes});return verified;
 }
 if(verified.kind==='log'&&path.basename(file)==='audit-log.txt'){
  writePrivateExport(file,bytes,{root:directory});return verified;
 }
 throw Error('PRIVATE_ARTIFACT_OUTPUT_DENIED');
}
export function readSignedClipboardText(bytes,receipt,trust){
 const verified=verifyPrivateArtifact(bytes,receipt,trust);
 if(!['clipboard-output','clipboard-retest'].includes(verified.kind))throw Error('PRIVATE_ARTIFACT_OUTPUT_DENIED');
 return textOf(bytes);
}
