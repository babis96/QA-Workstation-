import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {withPrivateClientReports} from '../lib/private-client-reports.mjs';
import {loadReport} from '../dashboard/report-view.mjs';

test('interrupted and concurrent reports preserve prior data and block stale display',{timeout:20000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-private-report-'));
 const dir=path.join(root,'tenant_a');fs.mkdirSync(dir,{mode:0o700});
 const config=path.join(dir,'client-config.json'),cfg={slug:'tenant_a',name:'Fixture',baseUrl:'http://127.0.0.1:1234/'};
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 fs.writeFileSync(config,JSON.stringify(cfg),{mode:0o600});
 const reports=path.join(dir,'reports'),state=()=>JSON.parse(fs.readFileSync(path.join(reports,'audit-state.json')));
 const publish=()=>withPrivateClientReports(config,cfg,{scope},async({runId,publish})=>{
  publish({runId,slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,rows:[]},'# Fixture report\\n');
 });
 let child;
 try{
  await publish();assert.equal(state().status,'COMPLETE');
  const original=fs.readFileSync(path.join(reports,'client-summary.json'));
  const code='import {withPrivateClientReports} from '+JSON.stringify(new URL('../lib/private-client-reports.mjs',import.meta.url).href)+';'+
   'const [file,config,scope]=JSON.parse(process.argv[1]);await withPrivateClientReports(file,config,{scope},async()=>{'+
   'process.stdout.write("READY");await new Promise(()=>{setInterval(()=>{},1000);});});';
  child=spawn(process.execPath,['--input-type=module','-e',code,JSON.stringify([config,cfg,scope])],{stdio:['ignore','pipe','pipe']});
  const ready=await Promise.race([once(child.stdout,'data'),once(child,'exit').then(()=>{throw Error('WORKER_EXITED');})]);
  assert.match(String(ready[0]),/READY/);assert.equal(state().status,'RUNNING');
  await assert.rejects(publish(),/CLIENT_REPORT_BUSY/);
  assert.equal(loadReport(root,'tenant_a'),null);
  const closed=once(child,'close');child.kill('SIGKILL');await closed;child=null;
  assert.equal(state().status,'RUNNING');
  assert.deepEqual(fs.readFileSync(path.join(reports,'client-summary.json')),original);
  await publish();assert.equal(state().status,'COMPLETE');
  assert.equal(fs.readdirSync(path.join(reports,'runs')).length,2);
  assert.equal(fs.statSync(path.join(reports,'client-summary.json')).mode&0o077,0);
 }finally{if(child)child.kill('SIGKILL');fs.rmSync(root,{recursive:true,force:true});}
});

test('private report directories reject symlinks and untrusted scopes',async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-report-path-'));
 const other=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-report-other-'));
 const config=path.join(root,'client-config.json'),cfg={slug:'tenant_a',name:'Fixture',baseUrl:'http://127.0.0.1/'};
 fs.writeFileSync(config,JSON.stringify(cfg),{mode:0o600});
 try{
  await assert.rejects(withPrivateClientReports(config,cfg,{scope:{tenantId:'tenant_b'}},async()=>{}),/SCOPE_MISMATCH/);
  fs.symlinkSync(other,path.join(root,'reports'),'dir');
  await assert.rejects(withPrivateClientReports(config,cfg,{scope:{tenantId:'tenant_a'}},async()=>{}),/SYMLINK/);
  assert.deepEqual(fs.readdirSync(other),[]);
 }finally{fs.rmSync(root,{recursive:true,force:true});fs.rmSync(other,{recursive:true,force:true});}
});

test('late publication is rejected and interrupted replacement retains a private recovery copy',{timeout:20000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-report-recovery-'));
 const config=path.join(root,'client-config.json'),cfg={slug:'tenant_a',name:'Fixture',baseUrl:'http://127.0.0.1/'};
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 fs.writeFileSync(config,JSON.stringify(cfg),{mode:0o600});
 const reports=path.join(root,'reports');
 let late;
 try{
  await withPrivateClientReports(config,cfg,{scope},async({runId,publish})=>{
   publish({runId,slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,rows:[]},'# Original report');
  });
  const original=fs.readFileSync(path.join(reports,'client-summary.json'));
  await withPrivateClientReports(config,cfg,{scope},async({runId,publish})=>{
   late=()=>publish({runId,slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,rows:[]},'# Late report');
  });
  assert.throws(late,/SCOPE_MISMATCH/);
  const code='import fs from "node:fs";import path from "node:path";import {withPrivateClientReports} from '+
   JSON.stringify(new URL('../lib/private-client-reports.mjs',import.meta.url).href)+';'+
   'const [file,cfg,scope]=JSON.parse(process.argv[1]);const rename=fs.renameSync;'+
   'fs.renameSync=(a,b)=>{rename(a,b);if(b===path.join(path.dirname(file),"reports","client-summary.json"))process.kill(process.pid,"SIGKILL");};'+
   'await withPrivateClientReports(file,cfg,{scope},async({runId,publish})=>publish({runId,slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,rows:[]},"# Replacement"));';
  const child=spawn(process.execPath,['--input-type=module','-e',code,JSON.stringify([config,cfg,scope])],{stdio:'ignore'});
  const [exit,signal]=await once(child,'close');assert.equal(signal,'SIGKILL');
  assert.equal(loadReport(root,'tenant_a'),null);
  const snapshots=fs.readdirSync(path.join(reports,'recovery'));assert.equal(snapshots.length,1);
  assert.deepEqual(fs.readFileSync(path.join(reports,'recovery',snapshots[0],'client-summary.json')),original);
  assert.equal(fs.readFileSync(path.join(reports,'recovery',snapshots[0],'CLIENT_REPORT.md'),'utf8'),'# Original report');
  assert.equal(fs.statSync(path.join(reports,'recovery',snapshots[0],'client-summary.json')).mode&0o077,0);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('private records admit one concurrent writer and preserve existing bytes',{timeout:20000},async t=>{
 const {readPrivateBytes,writePrivateBytes}=await import('../lib/private-record-store.mjs');
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-record-race-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'record.json'),url=new URL('../lib/private-record-store.mjs',import.meta.url).href;
 const code=`import {writePrivateBytes} from ${JSON.stringify(url)};
 try{writePrivateBytes(process.argv[1],Buffer.from(process.argv[2]),1000);}
 catch(e){process.exitCode=e.message==='PRIVATE_RECORD_EXISTS'?10:20;}`;
 const children=Array.from({length:8},(_,i)=>spawn(process.execPath,['--input-type=module','-e',code,file,String(i)],{stdio:'ignore'}));
 const results=await Promise.all(children.map(p=>once(p,'close').then(([code])=>code)));
 assert.equal(results.filter(x=>x===0).length,1);
 assert.equal(results.filter(x=>x===10).length,7);
 const winner=String(results.indexOf(0));
 assert.equal(readPrivateBytes(file,1000).toString(),winner);
 assert.equal(fs.statSync(file).mode&0o077,0);
 assert.throws(()=>writePrivateBytes(file,Buffer.from('replacement'),1000),/PRIVATE_RECORD_EXISTS/);
 assert.equal(fs.readFileSync(file,'utf8'),winner);
 assert.deepEqual(fs.readdirSync(root),['record.json']);
});

test('private record publication refuses symlink destinations',async t=>{
 const {writePrivateBytes}=await import('../lib/private-record-store.mjs');
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-record-link-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const target=path.join(root,'target'),link=path.join(root,'link');
 fs.writeFileSync(target,'original',{mode:0o600});fs.symlinkSync(target,link);
 assert.throws(()=>writePrivateBytes(link,Buffer.from('replacement'),1000));
 assert.equal(fs.readFileSync(target,'utf8'),'original');
});
