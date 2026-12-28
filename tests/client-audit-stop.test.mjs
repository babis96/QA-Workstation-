import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {spawn} from 'node:child_process';
import storeModule from '../lib/qbe-store.cjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';

test('client audit and hygiene use the reserved scope and stop before additional requests',{timeout:30000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-audit-stop-'));
 const db=path.join(root,'state.sqlite'),policy=path.join(root,'policy.json'),cfg=path.join(root,'client-config.json');
 let entered,slow=true,hits=[];
 const ready=new Promise(resolve=>entered=resolve);
 const server=http.createServer((req,res)=>{
  hits.push(req.url);
  if(req.url==='/slow'&&slow){res.writeHead(200);res.write('partial');entered();return;}
  res.setHeader('content-type','text/html');res.end('<title>Fixture</title><meta name="description" content="Fixture">');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const request={requests:30,bytes:5000000,costCents:0,freeVerified:true};
 fs.writeFileSync(policy,JSON.stringify({scope,targetOrigin:origin,storePath:db,request,limits:{requests:10000,bytes:1000000000,active:1}}),{mode:0o600});
 const input={slug:'tenant_a',name:'Fixture A',baseUrl:origin,hasApprovedPlan:true,plannedTotal:2,
  requiredIds:['SLOW','NEXT'],apiChecks:[{name:'SLOW',path:'/slow',expectedStatus:200},{name:'NEXT',path:'/next',expectedStatus:200}]};
 fs.writeFileSync(cfg,JSON.stringify(input));
 const store=storeModule.openStore(db);
 const run=(script,arg,policyFile=policy)=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,['scripts/'+script+'.mjs',arg],{env:{...process.env,QBE_LOCAL_POLICY:policyFile},stdio:['ignore','pipe','pipe']});
  let stdout='',stderr='';child.stdout.on('data',b=>stdout+=b);child.stderr.on('data',b=>stderr+=b);
  child.once('error',reject);child.once('exit',code=>resolve({code,stdout,stderr}));
 });
 try{
  assert.equal((await run('run-hygiene-check','http://127.0.0.1:1')).code,2);assert.deepEqual(hits,[]);
  assert.equal((await run('run-client-audit',cfg,'')).code,2);assert.deepEqual(hits,[]);
  fs.writeFileSync(cfg,JSON.stringify({...input,slug:'tenant_b'}));
  assert.equal((await run('run-client-audit',cfg)).code,2);assert.deepEqual(hits,[]);
  fs.writeFileSync(cfg,JSON.stringify(input));
  const pending=run('run-client-audit',cfg);
  await Promise.race([ready,pending.then(r=>{throw Error('Audit exited before request: '+r.stderr);})]);
  store.setExecutionStop(true);store.setExecutionStop(false);
  assert.equal((await pending).code,2);assert.deepEqual(hits,['/slow']);
  store.setExecutionStop(true);
  assert.equal((await run('run-client-audit',cfg)).code,2);
  assert.equal((await run('run-hygiene-check',origin)).code,2);assert.deepEqual(hits,['/slow']);
  store.setExecutionStop(false);slow=false;
  const fresh=await run('run-client-audit',cfg);assert.equal(fresh.code,0,fresh.stderr);
  assert.deepEqual(hits,['/slow','/slow','/next']);
  const hygiene=await run('run-hygiene-check',origin);assert.equal(hygiene.code,0,hygiene.stderr);
  const report=JSON.parse(hygiene.stdout);assert.equal(report.checks[0].id,'TLS-SSL');
  assert.equal(report.checks[0].status,'WARN');assert.equal(report.checks[1].status,'PASS');
  assert.deepEqual(hits.slice(-3),['/','/robots.txt','/sitemap.xml']);
  const oldPolicy=process.env.QBE_LOCAL_POLICY;process.env.QBE_LOCAL_POLICY=policy;
  try{
   await assert.rejects(withReservedRunner(origin,async runner=>{
    await runner.fetch(origin+'/policy-before');
    const changed=JSON.parse(fs.readFileSync(policy,'utf8'));changed.request.requests++;
    fs.writeFileSync(policy,JSON.stringify(changed));
    await assert.rejects(runner.fetch(origin+'/policy-after'),/QBE_POLICY_CHANGED/);
   }),/QBE_POLICY_CHANGED/);
   assert.equal(hits.at(-1),'/policy-before');
  }finally{if(oldPolicy===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=oldPolicy;}
 }finally{
  store.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  fs.rmSync(root,{recursive:true,force:true});
 }
});
