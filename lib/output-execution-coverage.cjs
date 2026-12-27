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
module.exports={classifyOutputCoverage,groupOutputTests};
