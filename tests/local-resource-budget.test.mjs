import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {executeBudgeted,HUB_RESOURCE_BUDGET} from '../lib/local-resource-budget.mjs';

const MiB=1024**2;
const budget={cpuSeconds:2,addressSpaceBytes:256*MiB,residentBytes:128*MiB,paidCalls:0};
const linux={skip:process.platform!=='linux',timeout:15000};
const run=(code,options={})=>executeBudgeted('/usr/bin/python3',['-c',code],{
 deadline:Date.now()+10000,signal:new AbortController().signal,budget,...options
});

test('resource limits reject invalid budgets and paid calls before launch',async()=>{
 assert.equal(await run('raise SystemExit(99)',{budget:{...budget,paidCalls:1}}),125);
 assert.equal(await run('raise SystemExit(99)',{budget:{...budget,cpuSeconds:0}}),125);
 assert.equal(await run('raise SystemExit(99)',{signal:AbortSignal.abort()}),130);
 assert.equal(await run('raise SystemExit(99)',{deadline:Date.now()-1}),124);
 assert.equal(HUB_RESOURCE_BUDGET.paidCalls,0);
});

test('local jobs do not inherit provider credentials',linux,async()=>{
 const env={...process.env,OPENAI_API_KEY:'synthetic',GROQ_API_KEY:'synthetic',SAMPLE_SECRET:'synthetic',QA_FIXTURE:'ok'};
 assert.equal(await run("import os; assert all(k not in os.environ for k in ['OPENAI_API_KEY','GROQ_API_KEY','SAMPLE_SECRET']); assert os.environ['QA_FIXTURE']=='ok'",{env}),0);
});

test('kernel address space limit rejects an oversized allocation',linux,async()=>{
 const code="try:\n x=bytearray(128*1024**2)\nexcept MemoryError:\n raise SystemExit(42)\nraise SystemExit(99)";
 assert.equal(await run(code,{budget:{...budget,addressSpaceBytes:64*MiB}}),42);
});

test('CPU and sampled resident memory limits stop the process group',linux,async()=>{
 assert.equal(await run('while True: pass',{budget:{...budget,cpuSeconds:1}}),125);
 assert.equal(await run('import time; x=bytearray(80*1024**2); time.sleep(5)',{
  budget:{...budget,residentBytes:32*MiB}
 }),125);
});

test('wall deadline and cancellation terminate running local jobs',linux,async()=>{
 assert.equal(await run('import time; time.sleep(5)',{deadline:Date.now()+350}),124);
 const controller=new AbortController();
 const result=run('import time; time.sleep(5)',{signal:controller.signal});
 const timer=setTimeout(()=>controller.abort(),150);
 try{assert.equal(await result,130);}finally{clearTimeout(timer);}
});

test('exiting a local job cleans up remaining process group members',linux,async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-budget-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const file=path.join(dir,'pid');
 const code="import os,time,sys\npid=os.fork()\nif pid == 0: time.sleep(10)\nelse: open(sys.argv[1],'w').write(str(pid))";
 const result=await executeBudgeted('/usr/bin/python3',['-c',code,file],{
  deadline:Date.now()+10000,signal:new AbortController().signal,budget
 });
 assert.equal(result,0);
 const pid=Number(fs.readFileSync(file,'utf8'));
 assert.ok(Number.isInteger(pid)&&pid>1);
 for(let i=0;i<50;i++){
  try{const stat=fs.readFileSync('/proc/'+pid+'/stat','utf8');if(stat.slice(stat.lastIndexOf(')')+2).startsWith('Z'))return;}
  catch(error){if(error.code==='ENOENT')return;throw error;}
  await new Promise(resolve=>setTimeout(resolve,20));
 }
 assert.fail('descendant remained alive');
});
