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
if(process.argv.length!==3||process.argv[2]!=='--run')throw Error('Usage: audit-output-execution.mjs --run');
execFileSync('python3',['scripts/audit_legacy_output_review.py'],{cwd:root,stdio:'inherit'});
const review=JSON.parse(fs.readFileSync(path.join(root,'config/legacy-output-review.json'),'utf8'));
const revalidation=JSON.parse(fs.readFileSync(path.join(root,'config/first-client-output-revalidation.json'),'utf8'));
const legacyRows=[...review.routes,...review.additional];
const overrides=new Map(revalidation.overrides.map(r=>[r.id,r.current_sha256]));
const rows=[...legacyRows,...revalidation.new_routes],groups=coverage.groupOutputTests(rows);
const legacyWitnesses=JSON.parse(fs.readFileSync(path.join(root,'config/legacy-output-witnesses.json'),'utf8'));
const witnesses={...legacyWitnesses,...Object.fromEntries(revalidation.new_routes.map(r=>[r.id,r.witness]))};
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
  }catch(error){failures.push({file,name,reason:String(error.code||error.message||'FAILED').slice(0,100)});}
  finally{fs.rmSync(dir,{recursive:true,force:true});}
 }
}
try{
 await Promise.all(Array.from({length:3},worker));
 if(failures.length)throw Error('OUTPUT_EXECUTION_FAILED '+JSON.stringify(failures));
 checkSources();
 const order=new Map(rows.map((r,i)=>[r.id,i]));results.sort((a,b)=>order.get(a.id)-order.get(b.id));
 coverage.requireBehaviorWitnesses(results,rows,witnesses);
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

}finally{fs.rmSync(scratch,{recursive:true,force:true});}
