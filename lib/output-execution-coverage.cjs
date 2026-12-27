'use strict';
const path=require('node:path');
const {fileURLToPath}=require('node:url');

// A loaded module alone cannot establish that an output was produced or approved.
function classifyOutputCoverage(records,{root,target,witness}){
 if(!Array.isArray(records)||typeof root!=='string'||typeof target!=='string'||
  path.isAbsolute(target)||target.split('/').some(p=>!p||p==='.'||p==='..'))
  throw Error('OUTPUT_COVERAGE_INPUT_INVALID');
 const expected=path.resolve(root,target);
 const symbol=typeof witness==='string'&&/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(witness)?witness:null;
 let loaded=false,called=false;
 for(const record of records){
  if(!record||!Array.isArray(record.result))throw Error('OUTPUT_COVERAGE_RECORD_INVALID');
  for(const script of record.result){
   if(typeof script?.url!=='string'||!script.url.startsWith('file:'))continue;
   let file;try{file=fileURLToPath(script.url);}catch{continue;}
   if(path.resolve(file)!==expected||!Array.isArray(script.functions))continue;
   for(const fn of script.functions){
    if(!Array.isArray(fn.ranges)||!Number.isSafeInteger(fn.ranges[0]?.count)||fn.ranges[0].count<=0)continue;
    loaded=true;
    if(symbol&&fn.functionName===symbol)called=true;
   }
  }
 }
 return called?'symbol-observed':loaded?'module-observed':'unobserved';
}
// Group by the exact test name so one test cannot lend its execution coverage
// to another test in the same file.
function groupOutputTests(rows){
 if(!Array.isArray(rows)||!rows.length)throw Error('OUTPUT_COVERAGE_ROWS_INVALID');
 const groups=new Map(),ids=new Set();
 for(const row of rows){
  const t=row?.test;
  if(typeof row?.id!=='string'||ids.has(row.id)||typeof t?.path!=='string'||
   typeof t.name!=='string'||!t.name)throw Error('OUTPUT_COVERAGE_ROWS_INVALID');
  ids.add(row.id);
  const key=JSON.stringify([t.path,t.name]);
  if(!groups.has(key))groups.set(key,{file:t.path,name:t.name,rows:[]});
  groups.get(key).rows.push(row);
 }
 return [...groups.values()];
}
// Every reviewed path must be present in its passing named test's execution.
// Module coverage is diagnostic and does not establish privacy or approval.
function requireObservedOutputs(results,rows){
 if(!Array.isArray(results)||!Array.isArray(rows)||results.length!==rows.length)
  throw Error('OUTPUT_COVERAGE_INCOMPLETE');
 const expected=new Set(rows.map(r=>r.id)),seen=new Set();
 if(expected.size!==rows.length)throw Error('OUTPUT_COVERAGE_ROWS_INVALID');
 for(const result of results){
  if(!result||!expected.has(result.id)||seen.has(result.id)||
   !['symbol-observed','module-observed'].includes(result.status))
   throw Error('OUTPUT_COVERAGE_UNOBSERVED '+String(result?.id||'UNKNOWN'));
  seen.add(result.id);
 }
 return true;
}
function requirePinnedOutputReport(report,proof){
 if(proof===undefined)return true;
 const {createHash}=require('node:crypto');
 const digest=createHash('sha256').update(JSON.stringify(report)).digest('hex');
 if(!proof||proof.primaryReceipt!==digest||proof.independentReceipt!==digest||
  JSON.stringify(proof.report)!==JSON.stringify(report))throw Error('OUTPUT_PROOF_REPLAY_MISMATCH');
 return true;
}
module.exports={classifyOutputCoverage,groupOutputTests,requireObservedOutputs,requirePinnedOutputReport};

function classifyBehaviorWitness(records,entries,{root,target,witness}){
 if(!witness||!['entry','function'].includes(witness.kind)||
  (witness.kind==='entry'&&Object.keys(witness).length!==1)||
  (witness.kind==='function'&&(Object.keys(witness).length!==2||
   !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(witness.name||''))))
  throw Error('OUTPUT_BEHAVIOR_WITNESS_INVALID');
 if(witness.kind==='entry')return entries.includes(target)?'entry-executed':'unobserved';
 const status=classifyOutputCoverage(records,{root,target,witness:witness.name});
 return status==='symbol-observed'?'function-called':'unobserved';
}
function requireBehaviorWitnesses(results,rows,witnesses){
 if(!witnesses||Object.keys(witnesses).length!==rows.length||
  !Array.isArray(results)||results.length!==rows.length)throw Error('OUTPUT_BEHAVIOR_INCOMPLETE');
 const byId=new Map(results.map(r=>[r.id,r]));
 if(byId.size!==rows.length)throw Error('OUTPUT_BEHAVIOR_INCOMPLETE');
 const missing=rows.filter(row=>{
  const witness=witnesses[row.id],result=byId.get(row.id);
  return !witness||!result||result.status!==(witness.kind==='entry'?'entry-executed':'function-called');
 }).map(row=>row.id);
 if(missing.length)throw Error('OUTPUT_BEHAVIOR_UNOBSERVED '+missing.join(','));
 return true;
}
module.exports.classifyBehaviorWitness=classifyBehaviorWitness;
module.exports.requireBehaviorWitnesses=requireBehaviorWitnesses;
