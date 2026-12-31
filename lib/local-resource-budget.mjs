import fs from 'node:fs';
import {execFileSync,spawn} from 'node:child_process';

const MiB=1024**2,GiB=1024**3;
export const HUB_RESOURCE_BUDGET=Object.freeze({
 cpuSeconds:1800,addressSpaceBytes:24*GiB,residentBytes:2*GiB,paidCalls:0
});

function validBudget(b){
 return b&&Object.keys(b).sort().join(',')==='addressSpaceBytes,cpuSeconds,paidCalls,residentBytes'&&
  Number.isSafeInteger(b.cpuSeconds)&&b.cpuSeconds>=1&&b.cpuSeconds<=86400&&
  Number.isSafeInteger(b.addressSpaceBytes)&&b.addressSpaceBytes>=64*MiB&&b.addressSpaceBytes<=64*GiB&&
  Number.isSafeInteger(b.residentBytes)&&b.residentBytes>=32*MiB&&b.residentBytes<=64*GiB&&b.paidCalls===0;
}

function systemUnits(){
 if(process.platform!=='linux')throw Error('LOCAL_RESOURCE_LIMITS_UNAVAILABLE');
 fs.accessSync('/usr/bin/prlimit',fs.constants.X_OK);
 const unit=name=>Number(execFileSync('/usr/bin/getconf',[name],{encoding:'utf8',timeout:2000}).trim());
 const ticks=unit('CLK_TCK'),page=unit('PAGESIZE');
 if(!Number.isSafeInteger(ticks)||ticks<1||!Number.isSafeInteger(page)||page<1)throw Error('LOCAL_RESOURCE_LIMITS_UNAVAILABLE');
 return {ticks,page};
}

// Sum observed CPU for the process group. RSS is sampled and may count shared
// pages more than once. The kernel also enforces per-process CPU and address
// space limits through prlimit, inherited by children.
function sampleGroup(group,seen,units){
 let resident=0;
 for(const name of fs.readdirSync('/proc')){
  if(!/^\d+$/.test(name))continue;
  let stat;
  try{stat=fs.readFileSync('/proc/'+name+'/stat','utf8');}
  catch(error){if(['ENOENT','ESRCH','EACCES','EPERM'].includes(error.code))continue;throw error;}
  const end=stat.lastIndexOf(')');
  if(end<0)continue;
  const fields=stat.slice(end+2).trim().split(/\s+/);
  if(Number(fields[2])!==group)continue;
  const cpu=Number(fields[11])+Number(fields[12]),start=fields[19],rss=Number(fields[21]);
  if(!Number.isSafeInteger(cpu)||cpu<0||!Number.isSafeInteger(rss)||rss<0||!/^\d+$/.test(start))
   throw Error('LOCAL_RESOURCE_SAMPLE_INVALID');
  const key=name+':'+start;
  seen.set(key,Math.max(seen.get(key)||0,cpu));
  resident+=rss*units.page;
 }
 return {resident,cpuSeconds:[...seen.values()].reduce((a,b)=>a+b,0)/units.ticks};
}

// Execute a fixed local command without a shell. Unsupported hosts fail
// closed. Exit 125 denotes an unavailable or exceeded resource budget.
export function executeBudgeted(command,args,{cwd,env=process.env,deadline,signal,budget=HUB_RESOURCE_BUDGET}={}){
 if(!validBudget(budget)||typeof command!=='string'||!command||!Array.isArray(args)||
  !Number.isSafeInteger(deadline)||!signal||typeof signal.addEventListener!=='function')return Promise.resolve(125);
 if(signal.aborted)return Promise.resolve(130);
 if(Date.now()>=deadline)return Promise.resolve(124);
 let units;
 try{units=systemUnits();}catch{return Promise.resolve(125);}
 // Provider credentials never need to be inherited by these local QA jobs.
 const clean=Object.fromEntries(Object.entries(env).filter(([key])=>
  !/^(?:OPENAI|ANTHROPIC|GEMINI|GOOGLE|GROQ|OPENROUTER|CLOUDFLARE|COHERE|NVIDIA|AWS|AZURE|MISTRAL|HUGGINGFACE|HF)_/i.test(key)&&
  !/(?:API_?KEY|ACCESS_?TOKEN|SECRET|PASSWORD|CREDENTIAL)/i.test(key)));
 return new Promise(resolve=>{
  let child;
  try{child=spawn('/usr/bin/prlimit',[
   '--cpu='+budget.cpuSeconds+':'+(budget.cpuSeconds+1),
   '--as='+budget.addressSpaceBytes+':'+budget.addressSpaceBytes,'--',command,...args
  ],{cwd,env:clean,stdio:'inherit',detached:true});}catch{resolve(125);return;}
  let forced,finished=false;
  const stop=code=>{
   if(finished||forced!==undefined)return;
   forced=code;
   if(child.pid)try{process.kill(-child.pid,'SIGKILL');}catch{try{child.kill('SIGKILL');}catch{}}
  };
  const cancel=()=>stop(130),seen=new Map();
  const sample=()=>{
   if(!child.pid||forced!==undefined)return;
   try{
    const usage=sampleGroup(child.pid,seen,units);
    if(usage.resident>budget.residentBytes||usage.cpuSeconds>=budget.cpuSeconds)stop(125);
   }catch{stop(125);}
  };
  const timer=setTimeout(()=>stop(124),Math.min(2147483647,Math.max(1,deadline-Date.now())));
  const monitor=setInterval(sample,100);
  signal.addEventListener('abort',cancel,{once:true});
  if(signal.aborted)cancel();
  child.once('error',()=>{forced??=125;});
  child.once('close',(code,term)=>{
   finished=true;clearTimeout(timer);clearInterval(monitor);signal.removeEventListener('abort',cancel);
   // A command may exit while descendants remain in its process group.
   if(child.pid)try{process.kill(-child.pid,'SIGKILL');}catch{}
   resolve(forced??(term==='SIGXCPU'?125:code??2));
  });
 });
}
