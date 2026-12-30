import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createOperatorJobs} from '../lib/dashboard-operator-jobs.mjs';
import {createDashboardDraft} from '../lib/dashboard-client-records.mjs';

function fixture(t,code='setTimeout(()=>{},250)'){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-operator-'));
 const engDir=path.join(root,'private'),repoRoot=path.join(root,'repo');
 fs.mkdirSync(engDir,{mode:0o700});fs.mkdirSync(path.join(repoRoot,'scripts'),{recursive:true});
 for(const name of ['run-ops-pipeline.mjs','run-client-audit.mjs','init-visual-baseline.mjs'])
  fs.writeFileSync(path.join(repoRoot,'scripts',name),code);
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 return {root,engDir,repoRoot};
}
async function settled(jobs,id){
 for(let i=0;i<200;i++){
  const r=jobs.list().find(j=>j.id===id);
  if(r&&r.status!=='RUNNING')return r;
  await new Promise(resolve=>setTimeout(resolve,25));
 }
 throw Error('job did not finish');
}
test('only explicit fixed operations are accepted and output stays private',async t=>{
 const f=fixture(t,"console.log('password=CANARY_SECRET');console.error('CANARY_PRIVATE');setTimeout(()=>{},200)");
 const jobs=createOperatorJobs(f);
 assert.throws(()=>jobs.start({kind:'verify'}),/INVALID/);
 assert.throws(()=>jobs.start({kind:'verify',confirmed:true,command:'anything'}),/INVALID/);
 assert.throws(()=>jobs.start({kind:'audit',slug:'../x',confirmed:true}),/INVALID/);
 const j=jobs.start({kind:'verify',confirmed:true});
 assert.throws(()=>jobs.start({kind:'verify',confirmed:true}),/BUSY/);
 assert.equal(jobs.list()[0].canCancel,true);
 const done=await settled(jobs,j.id);assert.equal(done.status,'COMPLETED');
 assert.equal(done.exitCode,0);assert.doesNotMatch(JSON.stringify(done),/CANARY|password/);
 const dir=path.join(f.engDir,'.dashboard-jobs');
 assert.equal(fs.statSync(dir).mode&0o777,0o700);
 assert.doesNotMatch(fs.readFileSync(path.join(dir,j.id+'.json'),'utf8'),/CANARY|password/);
});
test('unapproved and external client execution fails closed',t=>{
 const f=fixture(t);const jobs=createOperatorJobs(f);
 const cfg=createDashboardDraft(f.engDir,{slug:'alpha',name:'Alpha',baseUrl:'https://example.invalid'});
 assert.throws(()=>jobs.start({kind:'audit',slug:'alpha',confirmed:true}),/APPROVAL/);
 const file=path.join(f.engDir,'alpha','client-config.json');
 fs.writeFileSync(file,JSON.stringify({...cfg,executionAuthorized:true,hasApprovedPlan:true}));
 assert.throws(()=>jobs.start({kind:'baseline',slug:'alpha',confirmed:true}),/EXTERNAL/);
 assert.deepEqual(jobs.list(),[]);
});
test('exit code 2 is incomplete and cancellation is never a pass',async t=>{
 const f=fixture(t,'process.exit(2)');const jobs=createOperatorJobs(f);
 const first=jobs.start({kind:'verify',confirmed:true});
 assert.equal((await settled(jobs,first.id)).status,'INCOMPLETE');
 fs.writeFileSync(path.join(f.repoRoot,'scripts','run-ops-pipeline.mjs'),'setTimeout(()=>{},10000)');
 const next=jobs.start({kind:'verify',confirmed:true});
 assert.equal(jobs.cancel(next.id).status,'CANCELLING');
 assert.equal((await settled(jobs,next.id)).status,'CANCELLED');
 assert.throws(()=>jobs.cancel(next.id),/NOT_ACTIVE/);
});
test('timeouts and recovered unfinished records remain non-passing',async t=>{
 const f=fixture(t,'setTimeout(()=>{},10000)');const jobs=createOperatorJobs({...f,timeoutMs:100});
 const j=jobs.start({kind:'verify',confirmed:true});
 assert.equal((await settled(jobs,j.id)).status,'TIMED_OUT');
 const file=path.join(f.engDir,'.dashboard-jobs',j.id+'.json');
 const old=JSON.parse(fs.readFileSync(file));old.status='RUNNING';old.finishedAt=null;old.exitCode=null;
 fs.writeFileSync(file,JSON.stringify(old));
 assert.equal(createOperatorJobs(f).list()[0].status,'INTERRUPTED');
});
test('child retains execution lock if the dashboard process dies',async t=>{
 const f=fixture(t,'setTimeout(()=>{},900)');
 const moduleUrl=new URL('../lib/dashboard-operator-jobs.mjs',import.meta.url).href;
 const code="import {createOperatorJobs} from "+JSON.stringify(moduleUrl)+";const j=createOperatorJobs(JSON.parse(process.argv[1])).start({kind:'verify',confirmed:true});console.log(j.id);setInterval(()=>{},10000)";
 const parent=spawn(process.execPath,['--input-type=module','-e',code,JSON.stringify(f)],{stdio:['ignore','pipe','pipe']});
 t.after(()=>{try{parent.kill('SIGKILL');}catch{}});
 const id=await new Promise((resolve,reject)=>{parent.stdout.once('data',b=>resolve(String(b).trim()));parent.once('error',reject);});
 parent.kill('SIGKILL');
 const jobs=createOperatorJobs(f);
 assert.equal(jobs.list().find(j=>j.id===id).status,'RUNNING');
 assert.throws(()=>jobs.start({kind:'verify',confirmed:true}),/BUSY/);
 assert.equal((await settled(jobs,id)).status,'INTERRUPTED');
});
test('HTTP dashboard serves console and rejects unsafe actions',async t=>{
 const f=fixture(t),previous=process.env.QA_ENG_DIR;
 process.env.QA_ENG_DIR=f.engDir;
 const {server}=await import('../dashboard/server.mjs');
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(async()=>{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  if(previous===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=previous;});
 const origin='http://127.0.0.1:'+server.address().port;
 const page=await fetch(origin);assert.equal(page.status,200);
 assert.match(page.headers.get('content-security-policy'),/script-src 'self'/);
 assert.match(await page.text(),/operator\.mjs/);
 assert.equal((await fetch(origin+'/advanced')).status,200);
 for(const asset of ['operator.mjs','operator.css'])assert.equal((await fetch(origin+'/'+asset)).status,200);
 const post=(body,headers={})=>fetch(origin+'/api/operator/jobs',{method:'POST',
  headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)});
 assert.equal((await post({kind:'verify',confirmed:true})).status,403);
 assert.equal((await post({kind:'verify',confirmed:true},{origin:'https://evil.invalid'})).status,403);
 assert.equal((await post({kind:'verify',confirmed:false},{origin})).status,400);
 assert.equal((await post({kind:'audit',slug:'missing',confirmed:true},{origin})).status,400);
 assert.equal((await fetch(origin+'/api/run/verify',{headers:{origin}})).status,410);
 assert.deepEqual((await (await fetch(origin+'/api/operator/jobs')).json()).jobs,[]);
});
