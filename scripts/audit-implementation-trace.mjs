#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {traceSourcePaths,buildImplementationTrace} from '../lib/product-implementation-trace.mjs';

const [mode,...extra]=process.argv.slice(2);
if(!['--check','--print'].includes(mode)||extra.length)throw Error('Usage: audit-implementation-trace.mjs --check|--print');
const root=fs.realpathSync(fileURLToPath(new URL('..',import.meta.url)));
const tracked=new Set(execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0'));
function read(rel){
 if(!tracked.has(rel))throw Error('UNTRACKED_SOURCE '+rel);
 const file=fs.realpathSync(path.join(root,rel)),relative=path.relative(root,file);
 if(relative.startsWith('..'+path.sep)||relative==='..'||path.isAbsolute(relative)||!fs.statSync(file).isFile())
  throw Error('SOURCE_OUTSIDE_REPOSITORY '+rel);
 return fs.readFileSync(file);
}
const json=rel=>JSON.parse(read(rel).toString('utf8'));
const reviews={};
for(const phase of 'ABCDEF'){
 const review=json('.backlog/reviews/'+phase+'.json');
 if(review.phase!==phase)throw Error('REVIEW_PHASE_MISMATCH '+phase);
 for(const [id,item] of Object.entries(review.tasks)){
  if(reviews[id])throw Error('DUPLICATE_REVIEW '+id);
  reviews[id]=item;
 }
}
const trace=json('config/product-traceability.json'),gate=json('config/product-mandatory-gates.json'),
 inventory=json('config/phase-eh-export-register.json'),pkg=json('package.json'),scoped=json('config/product-scoped-gates.json');
const tasks={},phaseTasks={};
for(const r of trace.requirements){
 const task=json('.backlog/tasks/'+r.id+'.json');
 if(task.id!==r.id)throw Error('TASK_ID_MISMATCH '+r.id);
 tasks[r.id]=task;
}
for(let i=1;i<=6;i++){
 const id='QA-010'+i;
 phaseTasks[id]=json('.backlog/tasks/'+id+'.json');
}
const sources={};
for(const p of traceSourcePaths(reviews,gate,inventory,pkg,scoped)){
 const bytes=read(p);
 sources[p]={text:bytes.toString('utf8'),sha256:createHash('sha256').update(bytes).digest('hex')};
}
const report=buildImplementationTrace({requirements:trace.requirements,reviews,tasks,phaseTasks,sources});
const serialized=JSON.stringify(report,null,2)+'\n';
if(mode==='--print')process.stdout.write(serialized);
else{
 if(read('config/product-implementation-trace.json').toString('utf8')!==serialized)
  throw Error('STALE_IMPLEMENTATION_TRACE');
 console.log('IMPLEMENTATION_TRACE_CHECK '+JSON.stringify(report.summary));
}
