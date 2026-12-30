import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {spawn} from 'node:child_process';
import {acquirePrivateArtifactLock,privateArtifactDirectory,readPrivateArtifact,writePrivateArtifact} from './private-artifact-files.mjs';
import {readDashboardClientConfig} from './dashboard-client-records.mjs';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';
import {validSlug} from '../dashboard/report-contract.mjs';

const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const kinds=['verify','audit','baseline'];
const states=['RUNNING','COMPLETED','INCOMPLETE','FAILED','INTERRUPTED','CANCELLED','TIMED_OUT'];
const safeRecord=r=>r&&r.version===1&&uuid.test(r.id)&&kinds.includes(r.kind)&&
 (r.kind==='verify'?r.slug===null:validSlug(r.slug))&&states.includes(r.status)&&
 Number.isFinite(Date.parse(r.startedAt))&&(r.finishedAt===null||Number.isFinite(Date.parse(r.finishedAt)))&&
 (r.exitCode===null||Number.isSafeInteger(r.exitCode));
const serialize=r=>Buffer.from(JSON.stringify(r)+'\n');

// Only fixed, repository-owned commands can be launched. Output is drained and
// discarded because it may contain private data or credentials.
export function createOperatorJobs({engDir,repoRoot,spawnProcess=spawn,timeoutMs=1200000}={}){
 const active=new Map();
 function directory(){
  if(!engDir||!path.isAbsolute(engDir))throw Error('PRIVATE_STORAGE_REQUIRED');
  const root=privateArtifactDirectory(engDir);
  return privateArtifactDirectory(path.join(root,'.dashboard-jobs'),{create:true});
 }
 function file(dir,id){if(!uuid.test(id))throw Error('JOB_INVALID');return path.join(dir,id+'.json');}
 function save(dir,r){writePrivateArtifact(file(dir,r.id),serialize(r));}
 function read(dir,id){
  const bytes=readPrivateArtifact(file(dir,id),4096);
  if(!bytes)throw Error('JOB_NOT_FOUND');
  const r=JSON.parse(bytes.toString('utf8'));
  if(!safeRecord(r)||r.id!==id)throw Error('JOB_REVIEW_REQUIRED');
  return r;
 }
 function list(){
  const dir=directory(), ids=fs.readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>n.slice(0,-5));
  if(ids.length>5000)throw Error('JOB_REVIEW_REQUIRED');
  let lock;
  try{lock=acquirePrivateArtifactLock(path.join(dir,'.execution.lock'));}
  catch(e){if(e.message!=='PRIVATE_ARTIFACT_BUSY')throw e;}
  try{
   return ids.map(id=>{
    const r=read(dir,id);
    if(lock&&r.status==='RUNNING'){
     r.status='INTERRUPTED';r.finishedAt=new Date().toISOString();save(dir,r);
    }
    return {...r,canCancel:active.has(r.id)};
   }).sort((a,b)=>b.startedAt.localeCompare(a.startedAt));
  }finally{lock?.release();}
 }
 function start(input){
  if(!input||typeof input!=='object'||Array.isArray(input)||
   Object.keys(input).some(k=>!['kind','slug','confirmed'].includes(k))||
   !kinds.includes(input.kind)||input.confirmed!==true||
   (input.kind==='verify'?input.slug!=null:!validSlug(input.slug)))throw Error('JOB_REQUEST_INVALID');
  let cfg;
  if(input.kind!=='verify'){
   cfg=readDashboardClientConfig(engDir,input.slug);
   if(cfg.executionAuthorized!==true||cfg.hasApprovedPlan!==true)throw Error('EXECUTION_APPROVAL_REQUIRED');
   assertFixtureTarget(cfg.baseUrl);
  }
  const dir=directory();
  let lock;
  try{lock=acquirePrivateArtifactLock(path.join(dir,'.execution.lock'));}
  catch(e){if(e.message==='PRIVATE_ARTIFACT_BUSY')throw Error('JOB_BUSY');throw e;}
  const r={version:1,id:randomUUID(),kind:input.kind,slug:input.kind==='verify'?null:input.slug,
   status:'RUNNING',startedAt:new Date().toISOString(),finishedAt:null,exitCode:null};
  try{
   save(dir,r);
   const script={verify:'run-ops-pipeline.mjs',audit:'run-client-audit.mjs',baseline:'init-visual-baseline.mjs'}[r.kind];
   const args=[path.join(repoRoot,'scripts',script),...(r.kind==='verify'?['--summary-only']:[path.join(engDir,r.slug,'client-config.json')])];
   // Inherit the locked descriptor so a server crash cannot admit another job
   // while this child is still running. The kernel releases it on child exit.
   const child=spawnProcess(process.execPath,args,{cwd:repoRoot,detached:true,shell:false,
    stdio:['ignore','pipe','pipe',lock.fd],env:{...process.env,QA_ENG_DIR:engDir}});
   const entry={child,requested:null};active.set(r.id,entry);
   child.stdout?.resume();child.stderr?.resume();
   const stop=reason=>{
    if(entry.requested)return;
    entry.requested=reason;
    try{process.kill(-child.pid,'SIGKILL');}catch{try{child.kill('SIGKILL');}catch{}}
   };
   entry.stop=stop;
   const timer=setTimeout(()=>stop('TIMED_OUT'),timeoutMs);timer.unref();
   let done=false;
   const finish=code=>{
    if(done)return;done=true;clearTimeout(timer);
    r.exitCode=Number.isSafeInteger(code)?code:null;
    r.status=entry.requested??(code===0?'COMPLETED':code===2?'INCOMPLETE':'FAILED');
    r.finishedAt=new Date().toISOString();
    try{save(dir,r);}catch{/* A later read recovers an interrupted record. */}
    active.delete(r.id);lock.release();
   };
   child.once('error',()=>finish(null));child.once('close',finish);
   return r;
  }catch(error){lock.release();throw error;}
 }
 function cancel(id){
  if(!uuid.test(id))throw Error('JOB_INVALID');
  const entry=active.get(id);
  if(!entry)throw Error('JOB_NOT_ACTIVE');
  entry.stop('CANCELLED');
  return {id,status:'CANCELLING'};
 }
 return {list,start,cancel};
}
