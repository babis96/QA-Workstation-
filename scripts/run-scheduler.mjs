import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {validSlug} from '../dashboard/report-contract.mjs';
import privatePath from '../lib/qbe-private-path.cjs';
import {acquirePrivateArtifactLock,privateArtifactDirectory,readPrivateArtifact}
 from '../lib/private-artifact-files.mjs';

const {scheduleClients,runReservedClient}=createRequire(import.meta.url)('../lib/client-scheduler.cjs');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function directory(root){
 if(typeof root!=='string'||!path.isAbsolute(root))throw Error('SCHEDULER_PRIVATE_ROOT_REQUIRED');
 return privateArtifactDirectory(root);
}
function readJson(file,required=false){
 const bytes=readPrivateArtifact(file,1000000);
 if(!bytes){if(required)throw Error('SCHEDULER_RECORD_REQUIRED');return null;}
 let value;try{value=JSON.parse(bytes.toString('utf8'));}catch{throw Error('SCHEDULER_RECORD_INVALID');}
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('SCHEDULER_RECORD_INVALID');
 return {value,bytes};
}
export function listScheduledClients(engagementsDir){
 const root=directory(engagementsDir),slugs=[];
 for(const entry of fs.readdirSync(root,{withFileTypes:true})){
  if(!entry.isDirectory()||!validSlug(entry.name))continue;
  const dir=directory(path.join(root,entry.name));
  const config=readJson(path.join(dir,'client-config.json'));
  if(!config)continue;
  if(config.value.slug!==entry.name)throw Error('SCHEDULER_SCOPE_MISMATCH');
  slugs.push(entry.name);
 }
 return slugs.sort();
}
export function planScheduledRuns(engagementsDir,{now=new Date()}={}){
 const root=directory(engagementsDir),hashes=new Map();
 const clients=listScheduledClients(root).map(slug=>{
  const dir=directory(path.join(root,slug));
  const cfg=readJson(path.join(dir,'client-config.json'),true).value;
  const schedule=readJson(path.join(dir,'schedule.json'))?.value??{};
  const plan=readJson(path.join(dir,'test-plan.json'));
  const tier=schedule.tier??schedule.priority??cfg.priority??'standard';
  const window=schedule.window??null,budget=schedule.budgetMinutes,tz=schedule.tz;
  if(!['critical','high','standard','normal'].includes(tier)||
   (schedule.enabled!==undefined&&typeof schedule.enabled!=='boolean')||
   (budget!==undefined&&(!Number.isSafeInteger(budget)||budget<1||budget>1440))||
   (window!==null&&(!window||typeof window!=='object'||
    !['fromHour','toHour'].every(k=>Number.isSafeInteger(window[k])&&window[k]>=0&&window[k]<=24)))||
   (tz!==undefined&&typeof tz!=='string'))
   throw Error('SCHEDULER_RECORD_INVALID');
  try{new Intl.DateTimeFormat('en-GB',{timeZone:window?.tz??tz??'UTC'});}
  catch{throw Error('SCHEDULER_RECORD_INVALID');}
  const planHash=plan?hash(plan.bytes):'no-plan';hashes.set(slug,planHash);
  return {id:slug,tier:tier==='normal'?'standard':tier,enabled:schedule.enabled,
   window:schedule.window??null,budgetMinutes:schedule.budgetMinutes,tz:schedule.tz};
 });
 const result=scheduleClients(clients,{now});
 result.queued=result.queued.map(row=>({...row,slug:row.clientId,planHash:hashes.get(row.clientId)}));
 return result;
}

// Execution remains behind the separately authorized reservation gateway.
export async function executeScheduledQbe({store,scope,token,request,limits,execute}){
 return runReservedClient({store,scope,token,request,limits,execute});
}
function appendRecord(file,entry){
 privatePath.assertPrivatePath(file);
 const fd=fs.openSync(file,fs.constants.O_WRONLY|fs.constants.O_APPEND|fs.constants.O_CREAT|
  (fs.constants.O_NOFOLLOW||0),0o600);
 try{
  const actual=fs.fstatSync(fd),named=fs.lstatSync(file);
  if(!actual.isFile()||actual.nlink!==1||actual.dev!==named.dev||actual.ino!==named.ino||
   (actual.mode&0o077)!==0||(typeof process.getuid==='function'&&actual.uid!==process.getuid()))
   throw Error('SCHEDULER_LOG_INVALID');
  fs.writeFileSync(fd,JSON.stringify(entry)+'\n');fs.fsyncSync(fd);
 }finally{fs.closeSync(fd);}
}
export function runSchedulerOnce({engagementsDir=process.env.QA_ENG_DIR,
 outputRoot=process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT,logFile,dryRun=true,now=new Date()}={}){
 if(!(now instanceof Date)||!Number.isFinite(now.getTime()))throw Error('SCHEDULER_TIME_INVALID');
 const root=directory(outputRoot),engagements=directory(engagementsDir);
 const log=logFile?path.resolve(logFile):path.join(root,'scheduler-runs.jsonl');
 if(path.dirname(log)!==root||!/^[-A-Za-z0-9_]+[.]jsonl$/.test(path.basename(log))||
  typeof dryRun!=='boolean')throw Error('SCHEDULER_LOG_INVALID');
 let lock;
 try{lock=acquirePrivateArtifactLock(path.join(root,'.scheduler.lock'));}
 catch(error){if(error.message==='PRIVATE_ARTIFACT_BUSY')return {status:'SKIPPED_LOCKED',dryRun};throw error;}
 try{
  const slot=now.toISOString().slice(0,13),{queued,deferred}=planScheduledRuns(engagements,{now});
  const runs=queued.map(client=>({
   slug:client.slug,idempotencyKey:hash([client.slug,slot,client.planHash].join(':')).slice(0,16),
   status:dryRun?'DRY_RUN_QUEUED':'BLOCKED_REQUIRES_RESERVED_EXECUTOR'
  }));
  const entry={ts:now.toISOString(),slot,dryRun,queued:runs,deferredCount:deferred.length};
  appendRecord(log,entry);return entry;
 }finally{lock.release();}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  const args=process.argv.slice(2);
  if(args.some(a=>a!=='--apply')||args.length>1)throw Error('SCHEDULER_ARGUMENTS_INVALID');
  const result=runSchedulerOnce({dryRun:!args.includes('--apply')});
  console.log(JSON.stringify({status:result.status??'PLANNED',dryRun:result.dryRun,
   queued:result.queued?.length??0,deferred:result.deferredCount??0}));
 }catch(error){
  console.error('Scheduler blocked:',/^[A-Z_]+$/.test(error.message)?error.message:'PRIVATE_STORAGE_REQUIRED');
  process.exitCode=2;
 }
}
