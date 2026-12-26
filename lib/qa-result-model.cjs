'use strict';
const {createHash}=require('node:crypto');
const hash=value=>createHash('sha256').update(value).digest('hex');
const digest=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
const label=value=>typeof value==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_.@:-]{0,127}$/.test(value);
const sources=['browser','api','manual','legacy'];
const statuses=['passed','failed','flaky','skipped','blocked','untested'];
const decisions=['confirmed','needs-retest','not-a-bug'];
const fail=()=>{throw Error('INVALID_QA_RESULT_MODEL');};
function canonical(value){
 if(Array.isArray(value))return value.map(canonical);
 if(value&&Object.getPrototypeOf(value)===Object.prototype)
  return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
 return value;
}
const encode=value=>JSON.stringify(canonical(value));
function descriptor(row){
 if(!row||!label(row.caseId)||!label(row.profile)||!sources.includes(row.source)||
  !Number.isSafeInteger(row.attempt)||row.attempt<1||row.attempt>1000)fail();
 return {caseId:row.caseId,attempt:row.attempt,profile:row.profile,source:row.source};
}
const key=row=>encode(descriptor(row));
const compare=(a,b)=>a<b?-1:a>b?1:0;
function reason(value){
 if(value==null)return null;
 if(typeof value!=='string'||!/^[A-Z][A-Z0-9_]{0,63}$/.test(value))fail();
 return value;
}
// A plan establishes expected identities. Missing observations remain untested.
// Findings are separate from execution outcomes and never increase pass counts.
function buildResultModel({scopeDigest,plan,observations=[],findings=[]}){
 if(!digest(scopeDigest)||!Array.isArray(plan)||!Array.isArray(observations)||
  !Array.isArray(findings)||plan.length>100000||findings.length>100000)fail();
 const entries=new Map();
 for(const item of plan){
  const d=descriptor(item),k=key(d);
  if(entries.has(k))fail();
  entries.set(k,{...d,status:'untested',reason:null});
 }
 const seen=new Set();
 for(const item of observations){
  const k=key(item),entry=entries.get(k);
  if(!entry||seen.has(k)||!statuses.includes(item.status))fail();
  seen.add(k);
  const why=reason(item.reason);
  if(item.status==='untested'&&why!==null)fail();
  entry.status=item.status;entry.reason=why;
 }
 const normalizedFindings=[],findingIds=new Set();
 for(const f of findings){
  if(!f||!digest(f.id)||findingIds.has(f.id)||!['ui','api','manual','legacy'].includes(f.origin)||
   !decisions.includes(f.decision))fail();
  const target=f.target==null?null:descriptor(f.target);
  if(target&&!entries.has(key(target)))fail();
  if(!target&&f.origin!=='manual'&&f.origin!=='legacy')fail();
  findingIds.add(f.id);
  normalizedFindings.push({id:f.id,origin:f.origin,decision:f.decision,target});
 }
 const rows=[...entries.entries()].sort(([a],[b])=>compare(a,b)).map(([,v])=>v);
 normalizedFindings.sort((a,b)=>compare(a.id,b.id));
 const counts=Object.fromEntries(statuses.map(s=>[s,rows.filter(r=>r.status===s).length]));
 const body={version:1,scopeDigest,entries:rows,findings:normalizedFindings,
  counts:{total:rows.length,...counts}};
 return {...body,digest:hash(encode(body))};
}
function assertResultModel(model){
 if(!model||model.version!==1||!Array.isArray(model.entries)||!Array.isArray(model.findings))fail();
 const rebuilt=buildResultModel({scopeDigest:model.scopeDigest,plan:model.entries,
  observations:model.entries,findings:model.findings});
 if(encode(rebuilt)!==encode(model))fail();
 return true;
}
function assertResultView(model,coverage){
 assertResultModel(model);
 if(!Array.isArray(coverage))fail();
 const expected=new Map(model.entries.filter(r=>['browser','legacy'].includes(r.source)).map(r=>[key(r),r]));
 const seen=new Set();
 for(const row of coverage){
  if(!Array.isArray(row.resultRefs)||!row.resultRefs.length)fail();
  for(const ref of row.resultRefs){
   const k=key(ref),entry=expected.get(k);
   if(!entry||seen.has(k))fail();
   if(entry.source==='browser'){
    const viewStatus=entry.status==='passed'?'expected':entry.status==='failed'?'unexpected':'skipped';
    if(row.status!==viewStatus)fail();
   }
   seen.add(k);
  }
 }
 if(seen.size!==expected.size)fail();
 return true;
}
module.exports={buildResultModel,assertResultModel,assertResultView,hash,descriptor,key};
