#!/usr/bin/env node
import fs from 'node:fs';
import {execFile,execFileSync} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const [mode,...extra]=process.argv.slice(2);
if(!['--check','--run'].includes(mode)||extra.length)throw Error('Usage: audit-legacy-output-review.mjs --check|--run');
execFileSync('python3',['scripts/audit_legacy_output_review.py'],{cwd:root,stdio:'inherit'});
if(mode==='--run'){
 const review=JSON.parse(fs.readFileSync(path.join(root,'config/legacy-output-review.json'),'utf8'));
 const groups=new Map();
 for(const row of [...review.routes,...review.additional]){
  const t=row.test;
  if(!groups.has(t.path))groups.set(t.path,new Set());
  groups.get(t.path).add(t.name);
 }
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const run=promisify(execFile),env={PATH:process.env.PATH,HOME:process.env.HOME};
 for(const k of ['CI','LANG','LC_ALL','PLAYWRIGHT_BROWSERS_PATH','XDG_CACHE_HOME','TMPDIR'])
  if(process.env[k]!==undefined)env[k]=process.env[k];
 const entries=[...groups];let cursor=0,passed=0;
 async function worker(){
  while(cursor<entries.length){
   const [file,names]=entries[cursor++];
   const pattern='^(?:'+[...names].map(escape).join('|')+')$';
   const {stdout}=await run(process.execPath,['--test','--test-reporter=tap','--test-name-pattern='+pattern,file],
    {cwd:root,env,timeout:2700000,maxBuffer:16000000});
   const lines=stdout.split('\n');
   for(const name of names){
    if(!lines.some(line=>line.match(/^ok \d+ - /)&&line.replace(/^ok \d+ - /,'')===name))
     throw Error('MISSING_OR_SKIPPED_LEGACY_TEST '+file+' '+name);
    passed++;
   }
  }
 }
 await Promise.all(Array.from({length:3},worker));
 console.log('LEGACY_OUTPUT_NAMED_TESTS '+passed+' across '+groups.size+' files');
}
