import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import receipts from './evidence-receipt.cjs';
import {writePrivateExport} from './legacy-private-output.mjs';

const reader=fileURLToPath(new URL('../scripts/phase-trace.py',import.meta.url));
const events=new Set(['before','after','event','resource-snapshot','frame-snapshot','console','log','other']);

// The caller supplies the expected identity and independently trusted keys.
// Raw archives are never exported by this path.
export function summarizeSignedTrace(bytes,receipt,{tenantId,expected,trustedKeys,maxAgeMs,now}={}){
 if(!expected||tenantId!==expected.scope?.tenantId)throw Error('TRACE_TRUST_REQUIRED');
 const record=receipts.verifyEvidenceReceipt(bytes,receipt,{trustedKeys,maxAgeMs,
  ...(now===undefined?{}:{now}),expected:{...expected,kind:'trace',maskPolicy:'trace-counts-only-v1'}});
 let counts;
 try{
  counts=JSON.parse(execFileSync('python3',['-I',reader],{input:bytes,encoding:'utf8',
   timeout:15000,maxBuffer:16384,stdio:['pipe','pipe','pipe']}));
 }catch{throw Error('TRACE_REVIEW_REQUIRED');}
 if(!counts||typeof counts!=='object'||Array.isArray(counts)||!Object.keys(counts).length||
  Object.entries(counts).some(([key,value])=>!events.has(key)||!Number.isSafeInteger(value)||value<1||value>4000000))
  throw Error('TRACE_REVIEW_REQUIRED');
 return {version:1,kind:'trace-summary',scope:record.scope,scopeRevision:record.scopeRevision,
  caseId:record.caseId,engine:record.engine,viewport:record.viewport,findingId:record.findingId,
  capturedAt:record.capturedAt,sourceSha256:record.sha256,sourceBytes:record.size,
  signerId:record.signerId,policy:'trace-counts-only-v1',counts};
}

export function exportSignedTraceSummary(file,bytes,receipt,trust,{root}={}){
 if(typeof file!=='string'||path.extname(file)!=='.json')throw Error('TRACE_OUTPUT_INVALID');
 const summary=summarizeSignedTrace(bytes,receipt,trust);
 writePrivateExport(file,Buffer.from(JSON.stringify(summary,null,2)+'\n'),{root});
 return summary;
}
