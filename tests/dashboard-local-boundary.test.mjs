import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {spawn} from 'node:child_process';
import {dashboardAccess} from '../lib/dashboard-local-access.mjs';
import {createDashboardDraft,readDashboardPlan,saveDashboardPlan,readDashboardHistory,dashboardManifest} from '../lib/dashboard-client-records.mjs';

function temporary(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-dashboard-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;
}
const draft={slug:'tenant-a',name:'Example Shop',baseUrl:'https://shop.example.invalid'};
const checks=[{id:'C-001',title:'Review cart totals',status:'PASS'}];
test('dashboard rejects nonlocal, cross-origin and unconfirmed actions',()=>{
 const request={socket:{remoteAddress:'127.0.0.1'},method:'GET',headers:{host:'127.0.0.1:4173'}};
 assert.equal(dashboardAccess(request),true);
 assert.equal(dashboardAccess(request,{action:true}),false);
 for(const headers of [{host:'evil.invalid'},{...request.headers,origin:'https://evil.invalid'},
  {...request.headers,'sec-fetch-site':'cross-site'},{...request.headers,'sec-fetch-site':'same-site'}])
  assert.equal(dashboardAccess({...request,headers}),false);
 assert.equal(dashboardAccess({...request,socket:{remoteAddress:'192.0.2.1'}}),false);
 assert.equal(dashboardAccess({...request,headers:{...request.headers,'sec-fetch-site':'same-origin'}},{action:true}),true);
 assert.equal(dashboardAccess({...request,method:'POST',headers:{...request.headers,origin:'http://127.0.0.1:4173'}}),true);
 assert.equal(dashboardAccess({...request,method:'POST'}),false);
});
test('drafts and plans bind tenants, reject private data and preserve manifest hashes',t=>{
 const root=temporary(t);
 const cfg=createDashboardDraft(root,draft);
 assert.equal(cfg.executionAuthorized,false);assert.equal(cfg.hasApprovedPlan,false);
 assert.equal(fs.statSync(path.join(root,'tenant-a','client-config.json')).mode&0o777,0o600);
 assert.throws(()=>createDashboardDraft(root,draft),/EXISTS/);
 assert.throws(()=>createDashboardDraft(root,{...draft,slug:'../tenant-b'}));
 assert.throws(()=>createDashboardDraft(root,{...draft,slug:'tenant-b',executionAuthorized:true}));
 assert.throws(()=>createDashboardDraft(root,{...draft,slug:'tenant-b',baseUrl:'https:'+'//user:pass@example.invalid'}));
 assert.throws(()=>createDashboardDraft(root,{...draft,slug:'tenant-b',name:'qa.canary@example.invalid'}));
 assert.deepEqual(readDashboardPlan(root,'tenant-a'),{version:0,checks:[]});
 assert.throws(()=>saveDashboardPlan(root,'tenant-b',{checks}),/NOT_FOUND/);
 const first=saveDashboardPlan(root,'tenant-a',{checks});
 assert.equal(first.version,1);
 for(const bad of [{checks:[...checks,...checks]},{checks:[{id:'C-002',note:'password=CANARY_SECRET'}]},
  {checks:[{id:'C-003',email:'qa.canary@example.invalid'}]},{checks,approved:true}])
  assert.throws(()=>saveDashboardPlan(root,'tenant-a',bad));
 assert.equal(readDashboardPlan(root,'tenant-a').version,1);
 const manifest=dashboardManifest(root,'tenant-a'),bytes=fs.readFileSync(path.join(root,'tenant-a','test-plan.json'));
 assert.equal(manifest.planHash,createHash('sha256').update(bytes).digest('hex'));
 assert.deepEqual(readDashboardHistory(root,'tenant-a'),[]);
 const data={...manifest};delete data.manifestHash;
 assert.equal(manifest.manifestHash,createHash('sha256').update(JSON.stringify(data)).digest('hex'));
});
test('private paths and contaminated historical records fail closed',t=>{
 const root=temporary(t),outside=path.join(root,'outside');fs.mkdirSync(outside);
 const sentinel=path.join(outside,'sentinel');fs.writeFileSync(sentinel,'unchanged');
 fs.symlinkSync(outside,path.join(root,'redirect'),'dir');
 assert.throws(()=>createDashboardDraft(root,{...draft,slug:'redirect'}));
 createDashboardDraft(root,draft);
 const dir=path.join(root,'tenant-a'),plan=path.join(dir,'test-plan.json');
 fs.symlinkSync(sentinel,plan);assert.throws(()=>saveDashboardPlan(root,'tenant-a',{checks}));
 fs.unlinkSync(plan);fs.linkSync(sentinel,plan);assert.throws(()=>readDashboardPlan(root,'tenant-a'));
 assert.equal(fs.readFileSync(sentinel,'utf8'),'unchanged');
 fs.writeFileSync(path.join(dir,'history.json'),JSON.stringify([{note:'qa.canary@example.invalid'}]));
 assert.throws(()=>readDashboardHistory(root,'tenant-a'));assert.throws(()=>dashboardManifest(root,'tenant-a'));
});
function child(code,args){
 const p=spawn(process.execPath,['--input-type=module','-e',code,...args],
  {env:{...process.env,NODE_NO_WARNINGS:'1'},stdio:['ignore','pipe','pipe']});
 let stderr='';p.stderr.on('data',x=>stderr+=x);
 return new Promise((resolve,reject)=>{p.once('error',reject);p.once('exit',code=>resolve({code,stderr}));});
}
test('concurrent plan updates serialize and clean interrupted temporary files',{timeout:30000},async t=>{
 const root=temporary(t);createDashboardDraft(root,draft);
 const dir=path.join(root,'tenant-a'),orphan=path.join(dir,'.dashboard-'+randomUUID()+'.tmp');
 fs.writeFileSync(orphan,'interrupted',{mode:0o600});
 const url=new URL('../lib/dashboard-client-records.mjs',import.meta.url).href;
 const code='import {saveDashboardPlan} from '+JSON.stringify(url)+';'+
  "saveDashboardPlan(process.argv[1],'tenant-a',{checks:[{id:'C-'+process.argv[2]}]});";
 const runs=await Promise.all(Array.from({length:5},(_,i)=>child(code,[root,String(i)])));
 for(const run of runs)assert.equal(run.code,0,run.stderr);
 assert.equal(readDashboardPlan(root,'tenant-a').version,5);assert.equal(fs.existsSync(orphan),false);
});
test('dashboard enforces same-origin requests and saves only unapproved drafts',{timeout:30000},async t=>{
 const root=temporary(t),previous=process.env.QA_ENG_DIR;process.env.QA_ENG_DIR=root;
 let server;
 try{
  ({server}=await import('../dashboard/server.mjs'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const request=(url,method='GET',body,headers={})=>fetch(origin+url,{method,
   headers:{...(body!==undefined?{'content-type':'application/json'}:{}),...headers},
   ...(body!==undefined?{body:JSON.stringify(body)}:{})});
  assert.equal((await request('/api/clients','GET',undefined,{origin:'https://evil.invalid'})).status,403);
  assert.equal((await request('/api/run/verify')).status,403);
  assert.equal((await request('/api/run/audit/missing','GET',undefined,{origin})).status,404);
  assert.equal((await request('/api/run/intake','POST',draft)).status,403);
  assert.equal((await request('/api/run/intake','POST',{...draft,hasApprovedPlan:true},{origin})).status,400);
  const created=await request('/api/run/intake','POST',draft,{origin});
  assert.equal(created.status,200);assert.equal((await created.json()).client.executionAuthorized,false);
  assert.equal((await request('/api/run/intake','POST',draft,{origin})).status,409);
  const plan=await request('/api/clients/tenant-a/plan','PUT',{checks},{origin});assert.equal(plan.status,200);
  assert.equal((await (await request('/api/clients/tenant-a/plan')).json()).version,1);
  assert.equal((await (await request('/api/portal/tenant-a/manifest')).json()).tenantSlug,'tenant-a');
  assert.equal((await request('/api/clients/tenant-a/plan','PUT',{checks:[{id:'C-002',note:'token=CANARY_SECRET'}]},{origin})).status,400);
  assert.equal((await request('/api/run/intake','POST',{...draft,slug:'tenant-b',name:'x'.repeat(17000)},{origin})).status,413);
 }finally{
  if(server?.listening)await new Promise(resolve=>server.close(resolve));
  if(previous===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=previous;
 }
});
