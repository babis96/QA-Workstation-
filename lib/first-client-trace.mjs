import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {verifyProductAttestation} from './product-gate-attestation.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
const assert=(v,code)=>{if(!v)throw Error(code);};
function unique(rows,pattern,expected,code){
 assert(Array.isArray(rows)&&rows.length===expected,code);
 const ids=rows.map(r=>r.id);
 assert(ids.every(id=>typeof id==='string'&&pattern.test(id))&&new Set(ids).size===ids.length,code);
 return new Set(ids);
}
export function validateTraceIndex({trace,implementation,reuse,crosswalk,bindings,mandatory}){
 const requirements=unique(trace.requirements,/^(QBE|APQA|UEA|RIE|ECJA)-\d{3}$/,200,'REQUIREMENT_IDS');
 const cases=unique(trace.cases,/^ECJA-T\d{3}$/,121,'CASE_IDS');
 const impl=unique(implementation.rows,/^(QBE|APQA|UEA|RIE|ECJA)-\d{3}$/,200,'IMPLEMENTATION_IDS');
 const reused=unique(reuse.cases,/^ECJA-T\d{3}$/,121,'CASE_REUSE_IDS');
 const fixes=unique(crosswalk.fixes,/^FIX-\d{3}-\d{2}$/,92,'FIX_IDS');
 unique(crosswalk.packages,/^[A-Z]-\d{2}$/,53,'PACKAGE_IDS');
 assert([...requirements].every(id=>impl.has(id))&&[...cases].every(id=>reused.has(id)),'INDEX_MISMATCH');
 for(const f of crosswalk.fixes)assert(Array.isArray(f.relatedRequirements)&&
  f.relatedRequirements.every(id=>requirements.has(id)),'FIX_REQUIREMENT_MISMATCH');
 const seen=new Set();
 for(const b of bindings){
  const key=JSON.stringify([b.id,b.artifact,b.symbol,b.test?.path,b.test?.name]);
  assert(requirements.has(b.id)&&typeof b.artifact==='string'&&typeof b.symbol==='string'&&
   typeof b.test?.path==='string'&&typeof b.test?.name==='string'&&!seen.has(key),'BINDING_INVALID');
  seen.add(key);
 }
 assert(Array.isArray(mandatory.suites)&&new Set(mandatory.suites.map(s=>s.file)).size===mandatory.suites.length,
  'MANDATORY_SUITES_INVALID');
 for(const s of mandatory.suites)assert(Array.isArray(s.requiredNames)&&s.requiredNames.length&&
  new Set(s.requiredNames).size===s.requiredNames.length,'MANDATORY_NAMES_INVALID');
 return {requirements,cases,fixes};
}
export function buildFirstClientTrace(root=process.cwd()){
 root=fs.realpathSync(root);
 const cache=new Map();
 function read(rel){
  assert(typeof rel==='string'&&/^[a-zA-Z0-9._/-]+$/.test(rel)&&
   !rel.split('/').some(s=>!s||s==='.'||s==='..')&&!path.isAbsolute(rel),'TRACE_PATH_INVALID');
  if(!cache.has(rel)){
   const full=fs.realpathSync(path.join(root,rel));
   assert(full.startsWith(root+path.sep)&&fs.statSync(full).isFile(),'TRACE_PATH_OUTSIDE');
   const bytes=fs.readFileSync(full);cache.set(rel,{bytes,sha256:sha(bytes)});
  }
  return cache.get(rel);
 }
 const json=p=>JSON.parse(read(p).bytes.toString());
 const trace=json('config/product-traceability.json'),implementation=json('config/product-implementation-trace.json'),
  reuse=json('config/product-ecja-reuse.json'),crosswalk=json('config/product-legacy-crosswalk.json'),
  mandatory=json('config/product-mandatory-gates.json');
 const bindings=[...json('config/product-executed-test-evidence.json').rows,
  ...json('config/product-supplemental-test-evidence.json').rows];
 validateTraceIndex({trace,implementation,reuse,crosswalk,bindings,mandatory});
 const names=new Set(mandatory.suites.flatMap(s=>s.requiredNames.map(n=>JSON.stringify([s.file,n]))));
 const byId=new Map();
 for(const b of bindings){
  const paths=[b.artifact,b.caller?.path,b.test.path];
  const evidence=paths.map(p=>({path:p,sha256:read(p).sha256}));
  const row={symbol:b.symbol,scope:b.scope,artifact:evidence[0],caller:evidence[1],
   test:{...evidence[2],name:b.test.name,mandatory:names.has(JSON.stringify([b.test.path,b.test.name])),
    namePresent:read(b.test.path).bytes.toString().includes(b.test.name)},
   symbolPresent:read(b.artifact).bytes.toString().includes(b.symbol),
   disposition:'STATIC_CANDIDATE'};
  if(!byId.has(b.id))byId.set(b.id,[]);byId.get(b.id).push(row);
 }
 const impl=new Map(implementation.rows.map(r=>[r.id,r]));
 const requirements=trace.requirements.map(r=>{
  const task=json('.backlog/tasks/'+r.id+'.json');
  assert(task.id===r.id&&Array.isArray(task.acceptance)&&task.acceptance.length,'TASK_CONTRACT_INVALID');
  const review=impl.get(r.id);
  return {id:r.id,acceptance:task.acceptance.map(a=>({id:a.id,statement:a.statement,
   disposition:'SEMANTIC_REVIEW_REQUIRED'})),staticDisposition:review.disposition,
   remaining:review.remaining,bindings:byId.get(r.id)||[],certified:false};
 });
 const reuseById=new Map(reuse.cases.map(c=>[c.id,c]));
 const caseTests=new Map(trace.cases.map(c=>[c.id,[]]));
 for(const suite of mandatory.suites)for(const name of suite.requiredNames){
  for(const id of new Set(name.match(/\bECJA-T\d{3}\b/g)||[]))
   if(caseTests.has(id))caseTests.get(id).push({path:suite.file,name});
 }
 const cases=trace.cases.map(c=>({id:c.id,title:c.title,sourceSha256:sha(JSON.stringify(c.specificationFields)),
  reuse:reuseById.get(c.id).disposition,components:reuseById.get(c.id).components,
  reason:reuseById.get(c.id).reason,namedMandatoryCandidates:caseTests.get(c.id),disposition:'EXECUTION_AND_REVIEW_REQUIRED'}));
 const checkpointHistory=json('config/product-checkpoint-evidence.json');
 const fixes=crosswalk.fixes.map(f=>{
  const task=json('.backlog/tasks/'+f.id+'.json');
  const historical=checkpointHistory.verified[f.id]?'historical-verified':
   checkpointHistory.partial[f.id]?'historical-partial':checkpointHistory.blocked[f.id]?'historical-blocked':'unrecorded';
  return {id:f.id,relatedRequirements:f.relatedRequirements,taskStatus:task.status,historical,
   disposition:'CURRENT_VERIFICATION_REQUIRED'};
 });
 return {version:1,scope:'Static routing only. No test execution or independent acceptance is asserted.',
  counts:{requirements:requirements.length,cases:cases.length,fixes:fixes.length,packages:crosswalk.packages.length,
   candidateBindings:bindings.length,requirementsWithBindings:byId.size},
  requirements,cases,fixes,packages:crosswalk.packages.map(p=>({id:p.id,
   mentionedRequirements:p.mentionedRequirements,disposition:'PLANNING_REFERENCE_ONLY'}))};
}
// Receipt anchors must be obtained independently. A verified receipt establishes
// named executions only, and never approves the corresponding acceptance criteria.
export function executedTraceNames(root,env){
 const keys=['PRODUCT_GATE_DIRECTORY','PRODUCT_MANIFEST_SHA','PRODUCT_SOURCE_SHA','PRODUCT_RECEIPT_SHA'];
 if(!keys.some(k=>env[k]))return new Set();
 assert(keys.every(k=>env[k]),'TRUST_ANCHORS_REQUIRED');
 verifyProductAttestation({root,directory:env.PRODUCT_GATE_DIRECTORY,manifestSha:env.PRODUCT_MANIFEST_SHA,
  sourceSha:env.PRODUCT_SOURCE_SHA,receiptSha:env.PRODUCT_RECEIPT_SHA});
 const receipt=JSON.parse(fs.readFileSync(path.join(env.PRODUCT_GATE_DIRECTORY,'receipt.json')));
 return new Set(receipt.reports.flatMap(r=>r.names.map(n=>JSON.stringify([r.file,n]))));
}
