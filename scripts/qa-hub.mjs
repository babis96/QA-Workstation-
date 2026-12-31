import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {execute} from '../lib/gate-runner.mjs';
import {executeBudgeted,HUB_RESOURCE_BUDGET} from '../lib/local-resource-budget.mjs';
import {validSlug} from '../dashboard/report-contract.mjs';
import {loadReport,renderReport} from '../dashboard/report-view.mjs';
import {acquirePrivateArtifactLock,privateArtifactDirectory,readPrivateArtifact,writePrivateArtifact}
 from '../lib/private-artifact-files.mjs';
import {uuid} from '../lib/private-record-store.mjs';
import {assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const [command,seconds,slug,value,...extra]=process.argv.slice(2);
const deadline=Date.now()+Number(seconds)*1000;
const controller=new AbortController();
for(const event of ['SIGINT','SIGTERM'])process.on(event,()=>controller.abort());
const ensure=(ok,message)=>{if(!ok)throw Error(message);};
function directory(value){
 ensure(typeof value==='string'&&path.isAbsolute(value),'HUB_PRIVATE_ROOT_REQUIRED');
 return privateArtifactDirectory(value);
}
function read(file){
 const bytes=readPrivateArtifact(file,1000000);
 ensure(bytes,'HUB_PRIVATE_RECORD_REQUIRED');
 return JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/,''));
}
function profile(c){
 const url=new URL(c.baseUrl);
 ensure(['https:','http:'].includes(url.protocol)&&!url.username&&!url.password&&!url.search&&!url.hash,'Invalid target');
 ensure(c.slug===slug && c.name && c.hasApprovedPlan===true &&
   Array.isArray(c.approvedTargets) && c.approvedTargets.includes(c.baseUrl) && c.mode==='readonly','Confirm this profile and target first');
 ensure(!c.expiresAt || Date.parse(c.expiresAt)>Date.now(),'Expired approval');
 const ids=[],paths=[];
 const add=(id,p)=>{ids.push(id);paths.push(p);};
 if(c.healthPath)add('HEALTH',c.healthPath);
 for(const [key,id] of [['product','API-PRODUCT'],['list','API-LIST'],['notFound','API-404']])
  if(c.checks?.[key])add(id,c.checks[key]);
 for(const check of c.apiChecks||[]){
  ensure((check.method??'GET')==='GET' && Number.isInteger(check.expectedStatus) &&
   check.expectedStatus>=100 && check.expectedStatus<=599,'Invalid API contract');
  add(check.name||check.path,check.path);
 }
 for(const p of paths){
  const target=new URL(p,url);
  ensure(typeof p==='string' && p.startsWith('/') && target.origin===url.origin &&
   !target.username&&!target.password&&!target.hash,'Invalid request path');
 }
 ensure(!c.includeHygiene && ids.length && c.plannedTotal===ids.length &&
  Array.isArray(c.requiredIds) && c.requiredIds.length===ids.length &&
  new Set(ids).size===ids.length && ids.every(id=>typeof id==='string'&&id.trim()&&c.requiredIds.includes(id)),
  'Incomplete or inconsistent read-only check plan');
}

async function main(){
 ensure(Number.isInteger(+seconds)&&+seconds>0&&+seconds<=86400&&!extra.length,'Invalid arguments');
 const output=directory(process.env.QA_PRIVATE_LEGACY_OUTPUT_ROOT);
 const base=directory(process.env.QA_ENG_DIR);
 const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^QA_/i.test(k)));
 env.QA_ENG_DIR=base;env.QA_PRIVATE_LEGACY_OUTPUT_ROOT=output;
 const opts={cwd:root,env,deadline,signal:controller.signal};
 const node=(script,...args)=>{
  const file=path.join(root,'scripts',script+'.mjs');
  ensure(fs.existsSync(file),'Missing '+script);
  return executeBudgeted(process.execPath,[file,...args],{...opts,budget:HUB_RESOURCE_BUDGET});
 };
 const lock=acquirePrivateArtifactLock(path.join(output,'.qa-hub.lock'));
 try{
  if(command==='verify'){
   ensure(!slug,'Unexpected verify arguments');
   return await node('run-ops-pipeline','--summary-only');
  }
  if(command==='sync'){
   ensure(!value && (!slug||slug==='--apply'),'Use sync [-Apply]');
   const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',timeout:Math.max(1,deadline-Date.now())}).trim();
   const branch=git('branch','--show-current'),dirty=git('status','--porcelain');
   console.log(branch,dirty);
   const upstream=git('rev-parse','@{upstream}');
   console.log(git('diff','--stat','HEAD',upstream));
   if(!slug)return 0;
   ensure(!dirty && branch && !['main','master'].includes(branch),'Require a clean non-main branch');
   return await execute('git',['merge','--ff-only',upstream],opts);
  }
  ensure(validSlug(slug),'Invalid slug');
  const dir=path.join(base,slug),cfg=path.join(dir,'client-config.json'),reports=path.join(dir,'reports');
  if(command==='new'){
   const u=new URL(value);
   ensure(/^https?:$/.test(u.protocol)&&!u.username&&!u.password&&!u.search&&!u.hash,'Invalid URL');
   fs.mkdirSync(dir,{mode:0o700});
   writePrivateArtifact(cfg,Buffer.from(JSON.stringify({slug,name:slug,baseUrl:u.href,approvedTargets:[],mode:'readonly',
    hasApprovedPlan:false,apiChecks:[],plannedTotal:0,requiredIds:[]},null,2)));
   console.log(cfg);return 0;
  }
  privateArtifactDirectory(dir);
  const c=read(cfg);
  ensure(c.slug===slug,'HUB_SCOPE_MISMATCH');
  if(command==='preview'){
   ensure(!value,'Preview takes a slug');
   const report=loadReport(base,slug,{privateOnly:true});
   ensure(report,'No valid private current report');
   const html=renderReport(report);
   assertClientArtifactText(html);
   const file=path.join(reports,'preview.html');
   writePrivateArtifact(file,Buffer.from(html));
   console.log(file);return report.contract.exitCode;
  }
  ensure(command==='run'||command==='retest','Unknown command');
  profile(c);
  if(command==='retest'){
   ensure(uuid(value),'Specify an archived run ID');
   const prior=read(path.join(reports,'runs',value+'.json'));
   ensure(prior.runId===value && prior.slug===slug && prior.baseUrl===c.baseUrl &&
    prior.client===c.name,'Wrong run');
  }else ensure(!value,'Unexpected run arguments');
  // A stale preview must never survive a new, possibly interrupted run.
  if(fs.existsSync(reports)){
   const preview=path.join(reports,'preview.html');
   if(readPrivateArtifact(preview,16000000))fs.unlinkSync(preview);
  }
  const result=await node('run-client-audit',cfg,...(value?[value]:[]));
  if(![0,1,2,3].includes(result))return result;
  const report=loadReport(base,slug,{privateOnly:true});
  if(!report || report.contract.exitCode!==result)return 2;
  console.log('Run',report.run);return result;
 }finally{lock.release();}
}
try{process.exitCode=await main();}
catch(err){
 const publicMessages=['Invalid arguments','Unexpected verify arguments','Use sync [-Apply]',
  'Require a clean non-main branch','Invalid slug','Invalid URL','Invalid target','Confirm this profile and target first',
  'Expired approval','Invalid API contract','Invalid request path','Incomplete or inconsistent read-only check plan',
  'Preview takes a slug','No valid private current report','Unknown command','Specify an archived run ID',
  'Wrong run','Unexpected run arguments'];
 console.error(err.code==='EEXIST'?'Already running or profile exists':
  (/^[A-Z_]+$/.test(err.message)||publicMessages.includes(err.message)?err.message:'HUB_PRIVATE_REVIEW_REQUIRED'));
 process.exitCode=err.code==='ETIMEDOUT'?124:2;
}
