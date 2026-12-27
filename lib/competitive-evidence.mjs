import {createHash} from 'node:crypto';
import {cleanText,checkScope} from './phase-privacy.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
export function evidenceBundle({runKey,site,entries,secrets=[]}){
 if(!/^[a-f0-9]{64}$/.test(runKey)||typeof site!=='string'||!site.trim()||!Array.isArray(entries)||!Array.isArray(secrets)||secrets.some(s=>typeof s!=='string'||!s.length))throw Error('INVALID_EVIDENCE_SCOPE');
 const seen=new Set();
 const items=entries.map(e=>{
 if(!e||typeof e.id!=='string'||!e.id||seen.has(e.id)||typeof e.findingId!=='string'||!e.findingId||e.runKey!==runKey||e.site!==site||typeof e.text!=='string'||e.text.length>1000000)throw Error('INVALID_EVIDENCE_ENTRY');
 seen.add(e.id);
 let body=cleanText(e.text);
 for(const secret of [...secrets].sort((a,b)=>b.length-a.length))body=body.split(secret).join('[REDACTED]');
 body=body.replace(/(authorization\s*[:=]\s*)(?:bearer\s+)?[^\r\n]+/gi,'$1[REDACTED]').replace(/((?:token|password|api[_-]?key)\s*[:=]\s*)[^\s&,;]+/gi,'$1[REDACTED]');
 return {id:e.id,findingId:e.findingId,kind:'text',body,sha256:hash(body)};
 });
 return {version:1,site,runKey,items};
}

export function binaryEvidence({runKey,site,entries,scope}){
 if(typeof runKey!=='string'||!/^[a-f0-9]{64}$/.test(runKey)||typeof site!=='string'||!site.trim()||!Array.isArray(entries))throw Error('INVALID_EVIDENCE_SCOPE');
 const seen=new Set();
 return {version:1,runKey,site,...(scope?{tenantId:scope.tenantId,orderId:scope.orderId,runId:scope.runId}:{}),items:entries.map(e=>{
 if(scope)checkScope(e,scope,true);
 if(!e||e.runKey!==runKey||e.site!==site||!['screenshot','trace','video'].includes(e.kind)||typeof e.id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(e.id)||seen.has(e.id)||typeof e.findingId!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(e.findingId)||!Buffer.isBuffer(e.bytes)||!e.bytes.length||e.bytes.length>50000000)throw Error('INVALID_BINARY_EVIDENCE');
 seen.add(e.id);
 return {...(scope?{tenantId:e.tenantId,orderId:e.orderId,runId:e.runId,site,runKey}:{}),id:e.id,findingId:e.findingId,kind:e.kind,sha256:hash(e.bytes),size:e.bytes.length,exportStatus:'private-review-required'};
 })};
}
export function verifyBinary(item,bytes){
 return Buffer.isBuffer(bytes)&&item?.size===bytes.length&&item?.sha256===hash(bytes);
}
