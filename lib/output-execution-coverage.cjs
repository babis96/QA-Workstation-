'use strict';
const path=require('node:path');
const {fileURLToPath}=require('node:url');

// Coverage only establishes suite-level execution. A loaded module alone
// cannot establish that the reviewed output was produced or approved.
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
module.exports={classifyOutputCoverage};
