import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {spawn,spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {formatClientHandoff,projectControlPanelState} from '../lib/control-panel-state.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const payload={generatedAt:'2026-12-27T12:00:00.000Z',commit:'abcdef0',verdict:'INCOMPLETE',
 secretsStatus:'PASS',pipelineStatus:'INCOMPLETE',readiness:'INCOMPLETE',
 counts:{total:2,passed:1,skipped:1,failed:0}};
const pipeline={overallStatus:'INCOMPLETE',total:2,passed:1,skipped:1,failed:0,gates:[
 {id:'TB-OPS',status:'PASS',durationMs:5,name:'PRIVATE_MARKER',artifacts:['PRIVATE_MARKER']},
 {id:'TB-040',status:'SKIP_ENV',durationMs:0,reason:'PRIVATE_MARKER'}]};
const state=()=>({commit:'abcdef0',timestamp:payload.generatedAt,pipeline,handoff:payload,
 handoffMd:formatClientHandoff(payload),staging:{gate:'TB-053-staging-check',overallStatus:'GO',detail:'PRIVATE_MARKER'}});

test('control panel projects closed status fields and rejects altered handoff text',()=>{
 const input=state(),safe=projectControlPanelState(input);
 assert.equal(safe.handoffMd,input.handoffMd);
 assert.equal(safe.handoffReviewRequired,false);
 assert.equal(safe.pipeline.gates[0].name,'ops');
 assert.doesNotMatch(JSON.stringify(safe),/PRIVATE_MARKER/);
 const changed=projectControlPanelState({...input,handoffMd:input.handoffMd+'PRIVATE_MARKER'});
 assert.equal(changed.handoff,null);assert.equal(changed.handoffMd,'');
 assert.equal(changed.handoffReviewRequired,true);
 assert.equal(projectControlPanelState({...input,handoff:{...payload,extra:'PRIVATE_MARKER'}}).handoff,null);
 assert.throws(()=>formatClientHandoff({...payload,verdict:'GO'}),/REVIEW_REQUIRED/);
 assert.equal(projectControlPanelState({...input,pipeline:{...pipeline,overallStatus:'GO'}}).pipeline,null);
});

test('control panel API refuses unreviewed files and cross-origin actions',{timeout:30000},async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-panel-'));
 const write=(name,value)=>fs.writeFileSync(path.join(dir,name),value,{mode:0o600});
 write('summary.json',JSON.stringify(pipeline));write('handoff.json',JSON.stringify(payload));
 write('HANDOFF.md',formatClientHandoff(payload));
 const child=spawn(process.execPath,['scripts/serve-control-panel.mjs'],{cwd:root,
  env:{...process.env,QA_UI_PORT:'0',QA_PRIVATE_LEGACY_OUTPUT_ROOT:dir},stdio:['ignore','pipe','pipe']});
 t.after(()=>{child.kill('SIGKILL');fs.rmSync(dir,{recursive:true,force:true});});
 const origin=await new Promise((resolve,reject)=>{
  let out='';const timer=setTimeout(()=>reject(Error('PANEL_START_TIMEOUT')),10000);
  child.stdout.on('data',v=>{out+=v;const m=out.match(/http:\/\/127\.0\.0\.1:\d+/);
   if(m){clearTimeout(timer);resolve(m[0]);}});
  child.once('error',reject);child.once('exit',code=>{clearTimeout(timer);reject(Error('PANEL_EXIT '+code));});
 });
 const read=async()=>await (await fetch(origin+'/api/state')).json();
 const initial=await read();assert.equal(initial.handoffMd,formatClientHandoff(payload));
 assert.doesNotMatch(JSON.stringify(initial),/PRIVATE_MARKER/);
 write('HANDOFF.md',formatClientHandoff(payload)+'PRIVATE_MARKER');
 const changed=await read();assert.equal(changed.handoffMd,'');assert.equal(changed.handoffReviewRequired,true);
 assert.doesNotMatch(JSON.stringify(changed),/PRIVATE_MARKER/);
 fs.unlinkSync(path.join(dir,'HANDOFF.md'));
 fs.symlinkSync(path.join(dir,'summary.json'),path.join(dir,'HANDOFF.md'));
 assert.equal((await read()).handoffMd,'');
 const denied=await fetch(origin+'/api/run/handoff',{method:'POST',
  headers:{origin:'https://outside.example','content-type':'application/json'},body:'{}'});
 assert.equal(denied.status,403);
 const unknown=await fetch(origin+'/api/run/constructor',{method:'POST',
  headers:{origin,'content-type':'application/json'},body:'{}'});
 assert.equal(unknown.status,400);
});

test('control panel clipboard copies only the reviewed handoff',async()=>{
 const html=fs.readFileSync(path.join(root,'ui/index.html'),'utf8');
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const nodes=new Map();const el=id=>{if(!nodes.has(id))nodes.set(id,{textContent:'PRIVATE_MARKER'});return nodes.get(id);};
 let copies=[],next={handoff:null,handoffMd:'',handoffReviewRequired:true};
 const context={document:{getElementById:el},navigator:{clipboard:{writeText:async text=>copies.push(text)}},
  fetch:async()=>({json:async()=>next})};
 vm.createContext(context);vm.runInContext(script,context);
 await new Promise(resolve=>setImmediate(resolve));
 await vm.runInContext('copyHandoff()',context);assert.deepEqual(copies,[]);
 next=projectControlPanelState(state());
 await vm.runInContext('loadState()',context);
 await vm.runInContext('copyHandoff()',context);
 assert.deepEqual(copies,[formatClientHandoff(payload)]);
});

test('generated private handoff round trips through the control panel',{timeout:150000},()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-panel-handoff-'));
 try{
  const write=(name,value)=>fs.writeFileSync(path.join(dir,name),JSON.stringify(value),{mode:0o600});
  write('summary.json',{overallStatus:'INCOMPLETE',total:2,passed:1,skipped:1,failed:0,gates:[]});
  write('readiness.json',{readiness:'INCOMPLETE',secretsOk:true,missingFiles:[]});
  const result=spawnSync(process.execPath,['scripts/build-client-handoff.mjs','--out-dir',dir],{
   cwd:root,env:{PATH:process.env.PATH,HOME:process.env.HOME,QA_PRIVATE_LEGACY_OUTPUT_ROOT:dir},
   encoding:'utf8',timeout:140000});
  assert.ok([1,2].includes(result.status),result.stderr);
  const handoff=JSON.parse(fs.readFileSync(path.join(dir,'handoff.json'),'utf8'));
  const handoffMd=fs.readFileSync(path.join(dir,'HANDOFF.md'),'utf8');
  assert.equal(projectControlPanelState({handoff,handoffMd}).handoffMd,formatClientHandoff(handoff));
  assert.equal(projectControlPanelState({handoff,handoffMd}).handoffReviewRequired,false);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

test('staging checks require a private destination and use local fixture outputs',{timeout:60000},()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-staging-panel-'));
 const env={PATH:process.env.PATH,HOME:process.env.HOME,QA_PRIVATE_LEGACY_OUTPUT_ROOT:dir,
  QA_TARGET_URL:'https://outside.example/'};
 try{
  const blocked=spawnSync(process.execPath,['scripts/run-staging-check.mjs','--out-dir',path.join(dir,'missing')],{cwd:root,env,encoding:'utf8'});
  assert.equal(blocked.status,2);assert.equal(fs.existsSync(path.join(dir,'missing')),false);
  const run=spawnSync(process.execPath,['scripts/run-staging-check.mjs','--out-dir',dir],{cwd:root,env,encoding:'utf8',timeout:55000});
  assert.equal(run.status,0,run.stderr);
  assert.equal(JSON.parse(run.stdout).scope,'local fixture');
  for(const name of ['api-contracts.json','perf-budget.json'])assert.ok(fs.statSync(path.join(dir,name)).size>0);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
