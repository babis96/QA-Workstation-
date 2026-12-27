import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {listScheduledClients,planScheduledRuns,runSchedulerOnce} from '../scripts/run-scheduler.mjs';
import {acquirePrivateArtifactLock} from '../lib/private-artifact-files.mjs';

function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-scheduler-boundary-'));
 const engagements=path.join(root,'engagements'),output=path.join(root,'output');
 for(const dir of [engagements,output])fs.mkdirSync(dir,{mode:0o700});
 const write=(file,value)=>fs.writeFileSync(file,JSON.stringify(value),{mode:0o600});
 for(const slug of ['alpha','beta']){
  const dir=path.join(engagements,slug);fs.mkdirSync(dir,{mode:0o700});
  write(path.join(dir,'client-config.json'),{slug});
  write(path.join(dir,'test-plan.json'),{version:1,checks:[]});
 }
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 return {root,engagements,output,write,options:{engagementsDir:engagements,outputRoot:output,
  now:new Date('2026-12-27T12:00:00Z')}};
}

test('scheduler plans private tenants and never executes legacy apply',t=>{
 const {engagements,output,write,options}=fixture(t);
 write(path.join(engagements,'beta','schedule.json'),{enabled:false});
 assert.deepEqual(listScheduledClients(engagements),['alpha','beta']);
 const plan=planScheduledRuns(engagements,{now:options.now});
 assert.equal(plan.queued.length,1);assert.equal(plan.queued[0].slug,'alpha');
 assert.match(plan.queued[0].planHash,/^[a-f0-9]{64}$/);
 assert.equal(plan.deferred[0].reason,'client-disabled');
 assert.equal(runSchedulerOnce(options).queued[0].status,'DRY_RUN_QUEUED');
 assert.equal(runSchedulerOnce({...options,dryRun:false}).queued[0].status,'BLOCKED_REQUIRES_RESERVED_EXECUTOR');
 const log=path.join(output,'scheduler-runs.jsonl');
 assert.equal(fs.statSync(log).mode&0o077,0);
 assert.equal(fs.readFileSync(log,'utf8').trim().split('\n').length,2);
});

test('scheduler rejects unsafe paths, mismatched tenants and corrupt records',t=>{
 const {root,engagements,output,write,options}=fixture(t);
 assert.throws(()=>runSchedulerOnce({...options,outputRoot:undefined}));
 assert.throws(()=>runSchedulerOnce({...options,logFile:path.join(root,'outside.jsonl')}));
 const file=path.join(engagements,'alpha','schedule.json');
 fs.symlinkSync(path.join(engagements,'beta','client-config.json'),file);
 assert.throws(()=>runSchedulerOnce(options));fs.unlinkSync(file);
 write(file,{budgetMinutes:-1});assert.throws(()=>planScheduledRuns(engagements));
 fs.unlinkSync(file);
 write(path.join(engagements,'alpha','client-config.json'),{slug:'beta'});
 assert.throws(()=>listScheduledClients(engagements),/SCOPE_MISMATCH/);
 assert.equal(fs.existsSync(path.join(output,'scheduler-runs.jsonl')),false);
});

test('concurrent scheduler runs use a kernel lock and preserve complete log lines', {timeout:30000},async t=>{
 const {engagements,output,options}=fixture(t);
 const lock=acquirePrivateArtifactLock(path.join(output,'.scheduler.lock'));
 try{assert.equal(runSchedulerOnce(options).status,'SKIPPED_LOCKED');}finally{lock.release();}
 const url=new URL('../scripts/run-scheduler.mjs',import.meta.url).href;
 const code='import {runSchedulerOnce} from '+JSON.stringify(url)+';'+
  "console.log(JSON.stringify(runSchedulerOnce({engagementsDir:process.argv[1],outputRoot:process.argv[2]})));";
 const results=await Promise.all(Array.from({length:5},()=>new Promise((resolve,reject)=>{
  const p=spawn(process.execPath,['--input-type=module','-e',code,engagements,output],
   {env:{...process.env,NODE_NO_WARNINGS:'1'},stdio:['ignore','pipe','pipe']});
  let stdout='',stderr='';p.stdout.on('data',d=>stdout+=d);p.stderr.on('data',d=>stderr+=d);
  p.once('error',reject);p.once('exit',code=>resolve({code,stdout,stderr}));
 })));
 for(const r of results){assert.equal(r.code,0,r.stderr);const value=JSON.parse(r.stdout);
  assert.ok(value.status==='SKIPPED_LOCKED'||value.queued.length===2);}
 const lines=fs.readFileSync(path.join(output,'scheduler-runs.jsonl'),'utf8').trim().split('\n');
 assert.ok(lines.length>=1&&lines.length<=5);for(const line of lines)assert.equal(JSON.parse(line).queued.length,2);
});
