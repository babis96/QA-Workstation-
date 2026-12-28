import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {createDashboardDraft,readDashboardClientConfig} from '../lib/dashboard-client-records.mjs';
import {digest,loadReport,renderPrivateReport} from '../dashboard/report-view.mjs';

test('dashboard rejects shared and Git storage before creating client records',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-dashboard-storage-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const shared=path.join(root,'shared'),git=path.join(root,'worktree');
 fs.mkdirSync(shared,{mode:0o755});fs.chmodSync(shared,0o755);fs.mkdirSync(git,{mode:0o700});fs.mkdirSync(path.join(git,'.git'));
 const draft={slug:'alpha',name:'Alpha',baseUrl:'http://127.0.0.1/'};
 for(const dir of [shared,git]){
  assert.throws(()=>createDashboardDraft(dir,draft));
  assert.equal(fs.existsSync(path.join(dir,'alpha')),false);
 }
});

test('dashboard never renders legacy incomplete or public client reports',{timeout:15000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-dashboard-private-'));
 const base=path.join(root,'engagements');fs.mkdirSync(base,{mode:0o700});
 const cfg=createDashboardDraft(base,{slug:'alpha',name:'Alpha',baseUrl:'http://127.0.0.1/'});
 const dir=path.join(base,'alpha'),reports=path.join(dir,'reports');fs.mkdirSync(reports,{mode:0o700});
 const runId=randomUUID();
 const save=(file,value)=>fs.writeFileSync(file,JSON.stringify(value),{mode:0o600});
 const summary=path.join(reports,'client-summary.json'),state=path.join(reports,'audit-state.json');
 const clean={slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,runId,timestamp:new Date().toISOString(),
  hasApprovedPlan:true,plannedTotal:1,requiredIds:['ITEM'],rows:[{id:'ITEM',status:'PASS',level:'HEALTHY'}]};
 save(summary,clean);
 const previous=process.env.QA_ENG_DIR;process.env.QA_ENG_DIR=base;
 let server;
 try{
  ({server}=await import('../dashboard/server.mjs'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const get=route=>fetch(origin+route);
  assert.equal((await get('/report?slug=alpha')).status,404);
  assert.equal(loadReport(base,'alpha',{privateOnly:true}),null);
  save(state,{version:1,status:'RUNNING',runId});
  assert.equal((await get('/api/clients/alpha/latest')).status,404);
  save(state,{version:1,status:'COMPLETE',runId});
  assert.equal((await get('/report?slug=alpha')).status,200);
  const postExport=()=>fetch(origin+'/api/clients/alpha/export',{method:'POST',headers:{origin}});
  assert.equal((await postExport()).status,200);
  const image=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
  const visual=path.join(dir,'visual-baseline');
  fs.mkdirSync(visual,{mode:0o700});
  fs.writeFileSync(path.join(visual,'desktop-home.png'),image,{mode:0o600});
  save(summary,{...clean,referenceHash:digest(image)});
  const visualResponse=await get('/report?slug=alpha');
  assert.equal(visualResponse.status,200);
  assert.match(await visualResponse.text(),/data:image\/png;base64,/);
  save(summary,clean);
  const report=loadReport(base,'alpha',{privateOnly:true});
  assert.throws(()=>renderPrivateReport({...report,context:{scope:'contact alice@private.invalid'}}),/PRIVACY_REVIEW_REQUIRED/);
  save(summary,{...clean,context:{scope:'contact alice@private.invalid'}});
  assert.equal(loadReport(base,'alpha',{privateOnly:true}),null);
  assert.equal((await get('/report?slug=alpha')).status,404);
  assert.equal((await postExport()).status,404);
  save(summary,clean);
  assert.equal((await (await get('/api/clients')).json()).clients.length,1);
  fs.chmodSync(summary,0o644);
  assert.equal((await get('/report?slug=alpha')).status,404);
  fs.chmodSync(path.join(dir,'client-config.json'),0o644);
  assert.throws(()=>readDashboardClientConfig(base,'alpha'));
  assert.equal((await (await get('/api/clients')).json()).clients.length,0);
  fs.chmodSync(base,0o755);
  assert.equal((await get('/api/clients')).status,503);
 }finally{
  if(server){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
  if(previous===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=previous;
  fs.rmSync(root,{recursive:true,force:true});
 }
});
