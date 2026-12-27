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
const rows=[...review.routes,...review.additional],groups=new Map();
for(const row of rows){
 const t=row.test;
 if(!groups.has(t.path))groups.set(t.path,{names:new Set(),rows:[]});
 const g=groups.get(t.path);g.names.add(t.name);g.rows.push(row);
}
const sha=b=>createHash('sha256').update(b).digest('hex');
function checkSources(){
 for(const row of rows){
  if(sha(fs.readFileSync(path.join(root,row.path)))!==row.sha256||
   sha(fs.readFileSync(path.join(root,row.test.path)))!==row.test.sha256)
   throw Error('OUTPUT_SOURCE_CHANGED '+row.id);
 }
}
checkSources();
const scratch=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-output-coverage-'));
const run=promisify(execFile),entries=[...groups],results=[],failures=[];
const escape=s=>s.replace(/[.*+?^\x24{}()|[\]\\]/g,'\\$&');
let cursor=0;
async function worker(){
 while(cursor<entries.length){
  const [file,g]=entries[cursor++];
  const dir=fs.mkdtempSync(path.join(scratch,'suite-'));
  const env={PATH:process.env.PATH,HOME:process.env.HOME,NODE_V8_COVERAGE:dir};
  for(const k of ['CI','LANG','LC_ALL','PLAYWRIGHT_BROWSERS_PATH','XDG_CACHE_HOME'])
   if(process.env[k]!==undefined)env[k]=process.env[k];
  const pattern='^(?:'+[...g.names].map(escape).join('|')+')$';
  try{
   const {stdout}=await run(process.execPath,['--test','--test-reporter=tap','--test-name-pattern='+pattern,file],
    {cwd:root,env,timeout:2700000,maxBuffer:16000000});
   const lines=stdout.split('\n');
   for(const name of g.names)
    if(!lines.some(line=>/^ok \d+ - /.test(line)&&line.replace(/^ok \d+ - /,'')===name))
     throw Error('MISSING_OR_SKIPPED_NAMED_TEST');
   const records=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>{
    const f=path.join(dir,n);if(fs.statSync(f).size>134217728)throw Error('COVERAGE_RECORD_TOO_LARGE');
    return JSON.parse(fs.readFileSync(f,'utf8'));
   });
   if(!records.length)throw Error('COVERAGE_RECORDS_MISSING');
   for(const row of g.rows)results.push({id:row.id,status:coverage.classifyOutputCoverage(records,
    {root,target:row.path,witness:row.test.witness})});
  }catch(error){failures.push({file,reason:String(error.code||error.message||'FAILED').slice(0,100)});}
  finally{fs.rmSync(dir,{recursive:true,force:true});}
 }
}
try{
 await Promise.all(Array.from({length:3},worker));
 if(failures.length)throw Error('OUTPUT_EXECUTION_FAILED '+JSON.stringify(failures));
 checkSources();
 const order=new Map(rows.map((r,i)=>[r.id,i]));results.sort((a,b)=>order.get(a.id)-order.get(b.id));
 const counts={'symbol-observed':0,'module-observed':0,unobserved:0};
 for(const r of results)counts[r.status]++;
 const report={version:1,scope:'suite-level coverage diagnostics only; no output approval or certification',
  namedTests:entries.reduce((n,[,g])=>n+g.names.size,0),counts,rows:results};
 console.log('LEGACY_OUTPUT_NAMED_TESTS '+report.namedTests+' across '+entries.length+' files');
 console.log('OUTPUT_EXECUTION_REPORT '+JSON.stringify(report));
 console.log('OUTPUT_EXECUTION_SHA256 '+sha(JSON.stringify(report)));
}finally{fs.rmSync(scratch,{recursive:true,force:true});}
