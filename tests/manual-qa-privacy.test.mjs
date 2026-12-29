import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {recordManualQa,manualQaRequestStatus} from '../scripts/record-manual-qa.mjs';

function temporary(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-manual-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));return dir;
}
const item={id:'ECJA-T049',status:'PASS',note:'Cart total matches.'};
test('manual records are scoped, private and reject sensitive or malformed input',t=>{
 const root=temporary(t),first=recordManualQa(root,'tenant-a',item);
 assert.equal(first.status,'PASS');
 const file=path.join(root,'tenant-a','history.json'),before=fs.readFileSync(file,'utf8');
 assert.equal(JSON.parse(before).length,1);
 if(process.platform!=='win32')assert.equal(fs.statSync(file).mode&0o777,0o600);
 for(const bad of [{...item,note:'Contact qa.canary@example.invalid'},
  {...item,note:'password=CANARY_SECRET'}, {...item,note:'https://example.invalid/?token=CANARY_SECRET'},
  {...item,extra:{token:'CANARY_SECRET'}},{...item,status:'UNKNOWN'},{...item,id:'../escape'}])
  assert.throws(()=>recordManualQa(root,'tenant-a',bad));
 assert.throws(()=>recordManualQa(root,'../tenant-b',item),/SCOPE_INVALID/);
 assert.equal(fs.readFileSync(file,'utf8'),before);
 recordManualQa(root,'tenant-b',{...item,id:'ECJA-T050'});
 assert.equal(JSON.parse(fs.readFileSync(file,'utf8')).length,1);
 const contaminated=JSON.stringify([{note:'qa.canary@example.invalid'}]);
 fs.writeFileSync(file,contaminated);
 assert.throws(()=>recordManualQa(root,'tenant-a',item),/PRIVACY/);
 assert.equal(fs.readFileSync(file,'utf8'),contaminated);
});
test('symlink and hardlink paths cannot redirect manual history',t=>{
 const root=temporary(t),outside=path.join(root,'outside');
 fs.mkdirSync(outside);const marker=path.join(outside,'marker');fs.writeFileSync(marker,'untouched');
 fs.symlinkSync(outside,path.join(root,'redirect'),'dir');
 assert.throws(()=>recordManualQa(root,'redirect',item));
 const dir=path.join(root,'tenant-a');fs.mkdirSync(dir,{mode:0o700});
 fs.symlinkSync(marker,path.join(dir,'history.json'));
 assert.throws(()=>recordManualQa(root,'tenant-a',item),/HISTORY_INVALID/);
 fs.unlinkSync(path.join(dir,'history.json'));fs.linkSync(marker,path.join(dir,'history.json'));
 assert.throws(()=>recordManualQa(root,'tenant-a',item),/HISTORY_INVALID/);
 assert.equal(fs.readFileSync(marker,'utf8'),'untouched');
});
test('manual records refuse Git worktrees and shared directories',t=>{
 const root=temporary(t),shared=path.join(root,'shared');
 fs.mkdirSync(shared,{mode:0o755});fs.chmodSync(shared,0o755);
 const worktree=fileURLToPath(new URL('../',import.meta.url));
 assert.throws(()=>recordManualQa(worktree,'tenant-a',item));
 assert.throws(()=>recordManualQa(shared,'tenant-a',item));
 assert.throws(()=>recordManualQa('relative','tenant-a',item));
 assert.equal(fs.existsSync(path.join(shared,'tenant-a')),false);
});
test('request admission rejects cross-origin, rebinding, oversized and non-JSON writes',()=>{
 const good={host:'127.0.0.1:4173',origin:'http://127.0.0.1:4173','content-type':'application/json; charset=utf-8'};
 assert.equal(manualQaRequestStatus(good),0);
 for(const bad of [{...good,origin:'https://evil.invalid'},{...good,host:'evil.invalid'},
  {...good,'sec-fetch-site':'cross-site'},{...good,origin:'null'}])assert.equal(manualQaRequestStatus(bad),403);
 assert.equal(manualQaRequestStatus({...good,'content-type':'text/plain'}),415);
 assert.equal(manualQaRequestStatus({...good,'content-length':'16385'}),413);
});
function child(code,args=[]){
 const p=spawn(process.execPath,['--input-type=module','-e',code,...args],
  {env:{...process.env,NODE_NO_WARNINGS:'1'},stdio:['ignore','pipe','pipe']});
 let stdout='',stderr='';p.stdout.on('data',x=>stdout+=x);p.stderr.on('data',x=>stderr+=x);
 const done=new Promise((resolve,reject)=>{p.once('error',reject);p.once('exit',(code,signal)=>resolve({code,signal,stdout,stderr}));});
 return {p,done};
}
test('concurrent writers preserve all records and a killed lock holder releases the lock',{timeout:30000},async t=>{
 const root=temporary(t),moduleUrl=new URL('../scripts/record-manual-qa.mjs',import.meta.url).href;
 const code='import {recordManualQa} from '+JSON.stringify(moduleUrl)+';'+
  "recordManualQa(process.argv[1],'tenant-a',{id:'case-'+process.argv[2],status:'PASS',note:'Safe observation.'});";
 const runs=await Promise.all(Array.from({length:6},(_,i)=>child(code,[root,String(i)]).done));
 for(const r of runs)assert.equal(r.code,0,r.stderr);
 const dir=path.join(root,'tenant-a'),file=path.join(dir,'history.json');
 assert.equal(new Set(JSON.parse(fs.readFileSync(file,'utf8')).map(r=>r.id)).size,6);
 const lock=path.join(dir,'.manual-qa-lock.sqlite');
 const holder=child("import {DatabaseSync} from 'node:sqlite';const d=new DatabaseSync(process.argv[1]);"+
  "d.exec('BEGIN IMMEDIATE');process.stdout.write('READY');setInterval(()=>{},1000);",[lock]);
 try{
  await new Promise((resolve,reject)=>{
   holder.p.stdout.once('data',resolve);holder.p.once('error',reject);
   holder.p.once('exit',()=>reject(Error('LOCK_HOLDER_EXITED')));
  });
 }finally{holder.p.kill('SIGKILL');await holder.done;}
 const abandoned=path.join(dir,'.manual-qa-'+randomUUID()+'.tmp');fs.writeFileSync(abandoned,'temporary',{mode:0o600});
 recordManualQa(root,'tenant-a',{id:'after-kill',status:'PASS'});
 assert.equal(JSON.parse(fs.readFileSync(file,'utf8')).length,7);
 assert.equal(fs.existsSync(abandoned),false);
});
test('dashboard endpoint enforces scope, body size and privacy',{timeout:30000},async t=>{
 const root=temporary(t),previous=process.env.QA_ENG_DIR;process.env.QA_ENG_DIR=root;
 let server;
 try{
  ({server}=await import('../dashboard/server.mjs'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port,url=origin+'/api/clients/tenant-a/manual-qa';
  const post=(body,headers={})=>fetch(url,{method:'POST',headers:{'content-type':'application/json',origin,...headers},body});
  assert.equal((await post(JSON.stringify(item),{origin:'https://evil.invalid'})).status,403);
  assert.equal((await post(JSON.stringify({...item,note:'token=CANARY_SECRET'}))).status,400);
  assert.equal((await post('x'.repeat(17000))).status,413);
  const response=await post(JSON.stringify(item));assert.equal(response.status,200);
  assert.equal((await response.json()).entry.id,item.id);
  assert.equal(JSON.parse(fs.readFileSync(path.join(root,'tenant-a','history.json'),'utf8')).length,1);
 }finally{
  if(server?.listening)await new Promise(resolve=>server.close(resolve));
  if(previous===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=previous;
 }
});
