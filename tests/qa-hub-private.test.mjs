import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
import {acquirePrivateArtifactLock} from '../lib/private-artifact-files.mjs';
import {loadReport} from '../dashboard/report-view.mjs';

const hub=fileURLToPath(new URL('../scripts/qa-hub.mjs',import.meta.url));
const wrapper=fileURLToPath(new URL('../qa.ps1',import.meta.url));
const powershell=process.env.QA_HUB_TEST_POWERSHELL==='1';
test('hub confines drafts, reports and previews to private storage',{timeout:30000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-hub-private-'));
 const base=path.join(root,'engagements'),out=path.join(root,'output');
 for(const d of [base,out])fs.mkdirSync(d,{mode:0o700});
 let status=503,hits=0;
 const server=http.createServer((req,res)=>{hits++;res.writeHead(status);res.end('fixture');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const policy=path.join(root,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'alpha',orderId:'order_a',runId:'run_a'},
  targetOrigin:origin,storePath:path.join(root,'state.sqlite'),request:{requests:30,bytes:5000000,costCents:0,freeVerified:true},
  limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 const env={...process.env,QA_ENG_DIR:base,QA_PRIVATE_LEGACY_OUTPUT_ROOT:out,QBE_LOCAL_POLICY:policy,QA_TARGET_URL:'https://example.invalid'};
 function run(args,overrides={}){
  return new Promise((resolve,reject)=>{
   const command=powershell?'pwsh':process.execPath;
   const argv=powershell?['-NoProfile','-File',wrapper,...args,'-TimeoutSeconds','30']:[hub,args[0],'30',...args.slice(1)];
   const p=spawn(command,argv,{env:{...env,...overrides},stdio:['ignore','pipe','pipe']});
   let stdout='',stderr='';p.stdout.on('data',v=>stdout+=v);p.stderr.on('data',v=>stderr+=v);
   p.once('error',reject);p.once('close',code=>resolve({code,stdout,stderr}));
  });
 }
 async function check(code,...args){const r=await run(args);assert.equal(r.code,code,JSON.stringify(r));return r;}
 try{
  if(process.platform==='win32'){
   // The private writer lock requires Linux/WSL. Native Windows must fail closed.
   await check(2,'new','alpha',origin);assert.equal(hits,0);
   assert.equal(fs.existsSync(path.join(base,'alpha')),false);return;
  }
  assert.equal((await run(['new','alpha',origin],{QA_ENG_DIR:root+'/missing'})).code,2);
  assert.equal(hits,0);
  await check(0,'new','alpha',origin);
  await check(2,'new','alpha',origin);
  await check(2,'run','alpha');assert.equal(hits,0);
  const dir=path.join(base,'alpha'),cfg=path.join(dir,'client-config.json'),reports=path.join(dir,'reports');
  assert.equal(fs.statSync(dir).mode&0o077,0);assert.equal(fs.statSync(cfg).mode&0o077,0);
  const plan={...JSON.parse(fs.readFileSync(cfg)),approvedTargets:[origin+'/'],hasApprovedPlan:true,
   environment:'local-fixture',scopeRevision:1,build:'broken',
   plannedTotal:1,requiredIds:['ITEM'],apiChecks:[{name:'ITEM',path:'/item',expectedStatus:200}]};
  fs.writeFileSync(cfg,JSON.stringify(plan));
  const lock=acquirePrivateArtifactLock(path.join(out,'.qa-hub.lock'));
  try{assert.match((await check(2,'run','alpha')).stderr,/PRIVATE_ARTIFACT_BUSY/);assert.equal(hits,0);}
  finally{lock.release();}
  await check(1,'run','alpha');assert.equal(hits,1);
  const summary=()=>JSON.parse(fs.readFileSync(path.join(reports,'client-summary.json')));
  const id=summary().runId;
  await check(1,'preview','alpha');
  const preview=path.join(reports,'preview.html');
  assert.equal(fs.statSync(preview).mode&0o077,0);
  assert.ok(fs.readFileSync(preview,'utf8').includes('NO-GO'));
  await check(2,'retest','alpha','bad');
  status=200;
  await check(2,'retest','alpha',id);assert.equal(hits,2);
  assert.equal(summary().context.retests[0].state,'Not retested');
  fs.writeFileSync(cfg,JSON.stringify({...plan,build:'fixed'}));
  await check(0,'retest','alpha',id);assert.equal(hits,3);
  assert.equal(fs.existsSync(preview),false);
  await check(0,'preview','alpha');
  assert.ok(fs.readFileSync(preview,'utf8').includes('Passed on retest'));
  const saved=fs.readFileSync(cfg);
  fs.renameSync(cfg,cfg+'.saved');fs.symlinkSync(cfg+'.saved',cfg);
  await check(2,'run','alpha');assert.equal(hits,3);
  assert.equal(loadReport(base,'alpha',{privateOnly:true}),null);
  fs.unlinkSync(cfg);fs.renameSync(cfg+'.saved',cfg);assert.deepEqual(fs.readFileSync(cfg),saved);
  fs.chmodSync(path.join(reports,'client-summary.json'),0o644);
  assert.equal(loadReport(base,'alpha',{privateOnly:true}),null);
  await check(2,'preview','alpha');
 }finally{
  server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  fs.rmSync(root,{recursive:true,force:true});
 }
});
