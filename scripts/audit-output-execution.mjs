#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFile,execFileSync} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import coverage from '../lib/output-execution-coverage.cjs';

const root=fs.realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const mode=process.argv[2];
if(process.argv.length!==3||!['--run','--run-current'].includes(mode))
 throw Error('Usage: audit-output-execution.mjs --run|--run-current');
execFileSync('python3',['scripts/audit_legacy_output_review.py'],{cwd:root,stdio:'inherit'});
const review=JSON.parse(fs.readFileSync(path.join(root,'config/legacy-output-review.json'),'utf8'));
const revalidation=JSON.parse(fs.readFileSync(path.join(root,'config/first-client-output-revalidation.json'),'utf8'));
const currentReview=JSON.parse(fs.readFileSync(path.join(root,'config/first-client-export-reviews.json'),'utf8'));
const legacyRows=[...review.routes,...review.additional];
const overrides=new Map(revalidation.overrides.map(r=>[r.id,r.current_sha256]));
const proposed=currentReview.paths.filter(r=>r.status==='scoped-review'&&r.executionWitness)
 .map(r=>({id:r.reviewId,path:r.path,sha256:r.sha256,test:r.test,witness:r.executionWitness}));
const rows=mode==='--run-current'?proposed:[...legacyRows,...revalidation.new_routes,...proposed];
const groups=coverage.groupOutputTests(rows);
const legacyWitnesses=JSON.parse(fs.readFileSync(path.join(root,'config/legacy-output-witnesses.json'),'utf8'));
const allWitnesses={...legacyWitnesses,...Object.fromEntries([...revalidation.new_routes,...proposed].map(r=>[r.id,r.witness]))};
const witnesses=Object.fromEntries(rows.map(r=>[r.id,allWitnesses[r.id]]));
const preload=path.join(root,'tests/helpers/output-entry-witness.cjs');
const sha=b=>createHash('sha256').update(b).digest('hex');
function checkSources(){
 for(const row of rows){
  if(sha(fs.readFileSync(path.join(root,row.path)))!==(overrides.get(row.id)||row.sha256)||
   sha(fs.readFileSync(path.join(root,row.test.path)))!==row.test.sha256)
   throw Error('OUTPUT_SOURCE_CHANGED '+row.id);
 }
}
checkSources();
const scratch=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-output-coverage-'));
const run=promisify(execFile),entries=groups,results=[],failures=[];
function failureKind(error){
 const output=String(error.stdout||'')+'\n'+String(error.stderr||'');
 if(/Executable doesn't exist|browserType\.launch.*executable/i.test(output))return 'BROWSER_UNAVAILABLE';
 if(/Host system is missing dependencies|error while loading shared libraries/i.test(output))return 'BROWSER_DEPENDENCIES';
 if(/working tree|worktree|not clean|dirty/i.test(output))return 'WORKTREE_NOT_CLEAN';
 if(error.killed)return 'TEST_TIMEOUT';
 if(error.code==='ERR_CHILD_PROCESS_STDIO_MAXBUFFER')return 'OUTPUT_LIMIT';
 if(typeof error.message==='string'&&/^[A-Z_]+$/.test(error.message))return error.message;
 return 'NAMED_TEST_FAILED';
}
function failureSignals(error){
 const output=String(error.stdout||'')+'\n'+String(error.stderr||'');
 const rules=[
  ['ASSERTION',/AssertionError|ERR_ASSERTION/],
  ['BROWSER_EXECUTABLE',/Executable doesn't exist/],
  ['BROWSER_CLOSED',/Target.*closed|Browser.*closed/i],
  ['BROWSER_TIMEOUT',/TimeoutError|timed out|timeout of \d+ms/i],
  ['RESOURCE_LIMIT',/EAGAIN|ENOMEM|ENOSPC|No space left|Out of memory|SIGKILL/i],
  ['PRIVATE_POLICY',/\b(?:QBE|PRIVATE|FIXTURE|READINESS)_[A-Z_]+\b/],
  ['CHILD_PROCESS',/ERR_CHILD_PROCESS|Command failed/],
  ['MODULE_MISSING',/ERR_MODULE_NOT_FOUND|MODULE_NOT_FOUND/]
 ];
 const signals=rules.filter(([,pattern])=>pattern.test(output)).map(([label])=>label);
 const codes=['QBE_TARGET_BINDING_REQUIRED','QBE_RESERVATION_POLICY_REQUIRED','QBE_RESERVATION_DENIED',
  'QBE_HTTP_REDIRECT_BLOCKED','QBE_REDIRECT_BLOCKED','PRIVATE_TRUST_INVALID','QBE_PRIVATE_GIT_WORKTREE_BLOCKED',
  'LEGACY_PRIVATE_OUTPUT_ROOT_REQUIRED','INVALID_REPORT_METADATA','QBE_EXECUTION_STOPPED',
  'ONBOARDING_PREFLIGHT_FAILED','QBE_PRIVATE_ABSOLUTE_PATH_REQUIRED','ERR_ASSERTION'];
 return [...signals,...codes.filter(code=>output.includes(code))];
}
const escape=s=>s.replace(/[.*+?^\x24{}()|[\]\\]/g,'\\$&');
let cursor=0;
async function worker(){
 while(cursor<entries.length){
  const g=entries[cursor++],{file,name}=g;
  const dir=fs.mkdtempSync(path.join(scratch,'suite-'));
  const env={PATH:process.env.PATH,HOME:process.env.HOME,NODE_V8_COVERAGE:dir,
   NODE_OPTIONS:'--require='+JSON.stringify(preload)};
  for(const k of ['CI','LANG','LC_ALL','PLAYWRIGHT_BROWSERS_PATH','XDG_CACHE_HOME'])
   if(process.env[k]!==undefined)env[k]=process.env[k];
  const pattern='^'+escape(name)+'$';
  try{
   const {stdout}=await run(process.execPath,['--test','--test-reporter=tap','--test-name-pattern='+pattern,file],
    {cwd:root,env,timeout:2700000,maxBuffer:16000000});
   const lines=stdout.split('\n');
   if(!lines.some(line=>/^ok \d+ - /.test(line)&&line.replace(/^ok \d+ - /,'')===name))
    throw Error('MISSING_OR_SKIPPED_NAMED_TEST');
   const names=fs.readdirSync(dir);
   const entries=names.filter(n=>n.endsWith('.entry')).map(n=>fs.readFileSync(path.join(dir,n),'utf8'));
   const records=names.filter(n=>n.endsWith('.json')).map(n=>{
    const f=path.join(dir,n);if(fs.statSync(f).size>134217728)throw Error('COVERAGE_RECORD_TOO_LARGE');
    return JSON.parse(fs.readFileSync(f,'utf8'));
   });
   if(!records.length)throw Error('COVERAGE_RECORDS_MISSING');
   for(const row of g.rows)results.push({id:row.id,status:coverage.classifyBehaviorWitness(records,entries,
    {root,target:row.path,witness:witnesses[row.id]})});
  }catch(error){failures.push({file,name,reason:failureKind(error),signals:failureSignals(error)});}
  finally{fs.rmSync(dir,{recursive:true,force:true});}
 }
}
try{
 // Browser-heavy historical suites spawn their own workers. Serial execution
 // avoids competing browser sessions and makes the evidence reproducible.
 await worker();
 if(failures.length){
  for(const failure of failures)console.error('OUTPUT_WITNESS_FAILED '+JSON.stringify(failure));
  throw Error('OUTPUT_EXECUTION_FAILED');
 }
 checkSources();
 const order=new Map(rows.map((r,i)=>[r.id,i]));results.sort((a,b)=>order.get(a.id)-order.get(b.id));
 coverage.requireBehaviorWitnesses(results,rows,witnesses);
 if(mode==='--run-current'){
  console.log('CURRENT_OUTPUT_WITNESSES '+JSON.stringify({scope:'scoped execution only',rows:results}));
 }else{
 const counts={'entry-executed':0,'function-called':0,unobserved:0};
 for(const r of results)counts[r.status]++;
 const legacyIds=new Set(legacyRows.map(r=>r.id));
 const legacyResults=results.filter(r=>legacyIds.has(r.id));
 const legacyCounts={'entry-executed':0,'function-called':0,unobserved:0};
 for(const r of legacyResults)legacyCounts[r.status]++;
 const report={version:3,scope:'named-test entrypoint and function execution only; no external output approval',
  namedTests:coverage.groupOutputTests(legacyRows).length,counts:legacyCounts,rows:legacyResults};
 const proofs=JSON.parse(fs.readFileSync(path.join(root,'config/product-scoped-ci-proofs.json'),'utf8'));
 coverage.requirePinnedOutputReport(report,proofs.outputProof);
 console.log('LEGACY_OUTPUT_NAMED_TESTS '+report.namedTests+' across '+new Set(coverage.groupOutputTests(legacyRows).map(g=>g.file)).size+' files');
 console.log('OUTPUT_EXECUTION_REPORT '+JSON.stringify(report));
 console.log('OUTPUT_EXECUTION_SHA256 '+sha(JSON.stringify(report)));
 const current=results.filter(r=>!legacyIds.has(r.id));
 console.log('FIRST_CLIENT_OUTPUT_WITNESSES '+JSON.stringify({scope:'observed execution only',rows:current}));
 }

}catch(error){
 const code=/^[A-Z_]+/.test(error.message||'')?error.message.match(/^[A-Z_]+/)[0]:'OUTPUT_AUDIT_FAILED';
 console.error('OUTPUT_AUDIT_FAILED '+code);
 process.exitCode=1;
}finally{fs.rmSync(scratch,{recursive:true,force:true});}
