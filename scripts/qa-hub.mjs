import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {execute} from '../lib/gate-runner.mjs';
import {validSlug} from '../dashboard/report-contract.mjs';
import {loadReport,renderReport} from '../dashboard/report-view.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const [command,seconds,slug,value,...extra]=process.argv.slice(2);
const deadline=Date.now()+Number(seconds)*1000;
const controller=new AbortController();
for(const event of ['SIGINT','SIGTERM'])process.on(event,()=>controller.abort());
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^QA_/i.test(k)));
const opts={cwd:root,env,deadline,signal:controller.signal};
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const ensure=(ok,message)=>{if(!ok)throw Error(message)};
function node(script,...args){
  const file=path.join(root,'scripts',script+'.mjs');
  ensure(fs.existsSync(file),'Missing '+script);
  return execute(process.execPath,[file,...args],opts);
}
function profile(c){
  const url=new URL(c.baseUrl);
  ensure(['https:','http:'].includes(url.protocol)&&!url.username&&!url.password&&!url.search&&!url.hash,'Invalid target');
  ensure(c.slug===slug && c.name && c.hasApprovedPlan===true &&
    Array.isArray(c.approvedTargets) && c.approvedTargets.includes(c.baseUrl) && c.mode==='readonly','Confirm this profile and target first');
  ensure(!c.expiresAt || Date.parse(c.expiresAt)>Date.now(),'Expired approval');
  const ids=[],paths=[];
  const add=(id,p)=>{ids.push(id);paths.push(p)};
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
  const locks=path.join(root,'artifacts');
  fs.mkdirSync(locks,{recursive:true});
  const lock=path.join(locks,'qa-hub.lock');
  fs.mkdirSync(lock);
  try{
    fs.writeFileSync(path.join(lock,'pid'),String(process.pid));
    if(command==='verify'){
      ensure(!slug,'Unexpected verify arguments');
      return await node('run-ops-pipeline','--out-dir','artifacts/hub-self-test');
    }
    if(command==='sync'){
      ensure(!value && (!slug||slug==='--apply'),'Use sync [-Apply]');
      const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',timeout:Math.max(1,deadline-Date.now())}).trim();
      const branch=git('branch','--show-current');
      const dirty=git('status','--porcelain');
      console.log(branch,dirty);
      const upstream=git('rev-parse','@{upstream}');
      console.log(git('diff','--stat','HEAD',upstream));
      if(!slug)return 0;
      ensure(!dirty && branch && !['main','master'].includes(branch),'Require a clean non-main branch');
      return await execute('git',['merge','--ff-only',upstream],opts);
    }
    ensure(validSlug(slug),'Invalid slug');
    const base=path.join(root,'engagements'),dir=path.join(base,slug);
    const cfg=path.join(dir,'client-config.json'),reports=path.join(dir,'reports');
    if(command==='new'){
      const u=new URL(value);
      ensure(/^https?:$/.test(u.protocol)&&!u.username&&!u.password&&!u.search&&!u.hash,'Invalid URL');
      fs.mkdirSync(base,{recursive:true});
      fs.mkdirSync(dir);
      fs.writeFileSync(cfg,JSON.stringify({slug,name:slug,baseUrl:u.href,approvedTargets:[],mode:'readonly',
        hasApprovedPlan:false,apiChecks:[],plannedTotal:0,requiredIds:[]},null,2),{flag:'wx',mode:0o600});
      console.log(cfg);
      return 0;
    }
    if(command==='preview'){
      ensure(!value,'Preview takes a slug');
      const report=loadReport(base,slug);
      ensure(report,'No valid current report');
      const file=path.join(reports,'preview.html');
      fs.writeFileSync(file,renderReport(report),{mode:0o600});
      console.log(file);
      return report.contract.exitCode;
    }
    ensure(command==='run'||command==='retest','Unknown command');
    const c=read(cfg);
    profile(c);
    if(command==='retest'){
      ensure(/^[a-f0-9-]{36}$/.test(value),'Specify an archived run ID');
      const prior=read(path.join(reports,'runs',value+'.json'));
      ensure(prior.runId===value && prior.slug===slug && prior.baseUrl===c.baseUrl &&
        prior.client===c.name,'Wrong run');
    }else ensure(!value,'Unexpected run arguments');
    fs.rmSync(path.join(reports,'preview.html'),{force:true});
    const result=await node('run-client-audit',cfg,...(value?[value]:[]));
    if(![0,1,2,3].includes(result))return result;
    const report=loadReport(base,slug);
    if(!report || report.contract.exitCode!==result)return 2;
    console.log('Run',report.run);
    return result;
  }finally{fs.rmSync(lock,{recursive:true,force:true})}
}
try{process.exitCode=await main()}
catch(err){console.error(err.code==='EEXIST'?'Already running or profile exists':err.message);process.exitCode=err.code==='ETIMEDOUT'?124:2}
