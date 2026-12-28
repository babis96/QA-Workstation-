import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {spawn,spawnSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
const cli=fileURLToPath(new URL('../scripts/qbe-host-stop.mjs',import.meta.url));
function run(...args){return spawnSync(process.execPath,[cli,...args],{encoding:'utf8',timeout:10000});}

test('central fixture stop aborts separate processes with different stores', {timeout:30000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-host-stop-'));
 const host=path.join(dir,'host.sqlite'),hits=[],children=[],old=process.env.QBE_LOCAL_POLICY;
 const server=http.createServer((req,res)=>{
  hits.push(req.url);if(req.url.startsWith('/slow')){res.writeHead(200);res.write('partial');return;}res.end('fresh');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 t.after(()=>{for(const child of children)child.kill();server.closeAllConnections();server.close();
  if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
  fs.rmSync(dir,{recursive:true,force:true});});
 assert.equal(run('initialize',host).status,0);assert.notEqual(run('initialize',host).status,0);
 const policies=[1,2].map(n=>{
  const file=path.join(dir,'policy'+n+'.json');
  fs.writeFileSync(file,JSON.stringify({scope:{tenantId:'tenant_'+n,orderId:'order_a',runId:'run_a'},
   storePath:path.join(dir,'data'+n+'.sqlite'),hostStopStorePath:host,targetOrigin:origin,
   request:{requests:3,bytes:1000,costCents:0,freeVerified:true},limits:{requests:30,bytes:10000,active:3}}),{mode:0o600});return file;
 });
 const runner=pathToFileURL(fileURLToPath(new URL('../lib/qbe-reserved-runner.mjs',import.meta.url))).href;
 const code="import {withReservedRunner} from "+JSON.stringify(runner)+";"+
  "const base=process.argv[1],id=process.argv[2];"+
  "try{await withReservedRunner(base,async r=>{await r.fetch(base+'/slow'+id);await r.fetch(base+'/after'+id)});process.exitCode=2;}"+
  "catch(e){if(e.message!=='QBE_EXECUTION_STOPPED'){console.error(e.message);process.exitCode=3}else console.log('STOPPED');}";
 const waits=policies.map((policy,index)=>{
  const child=spawn(process.execPath,['--input-type=module','-e',code,origin,String(index)],
   {env:{...process.env,QBE_LOCAL_POLICY:policy},stdio:['ignore','pipe','pipe']});children.push(child);
  return new Promise((resolve,reject)=>{let out='',err='';child.stdout.on('data',v=>out+=v);child.stderr.on('data',v=>err+=v);
   child.once('error',reject);child.once('close',(code,signal)=>resolve({code,signal,out,err}));});
 });
 const deadline=Date.now()+10000;
 while(hits.filter(s=>s.startsWith('/slow')).length<2&&Date.now()<deadline)await new Promise(r=>setTimeout(r,20));
 assert.equal(hits.filter(s=>s.startsWith('/slow')).length,2,'both subprocesses started');
 assert.equal(run('stop',host).status,0);assert.equal(run('resume',host).status,0);
 for(const r of await Promise.all(waits)){assert.equal(r.code,0,r.err);assert.match(r.out,/STOPPED/);}
 assert.equal(hits.some(s=>s.startsWith('/after')),false);
 process.env.QBE_LOCAL_POLICY=policies[0];
 assert.equal(await withReservedRunner(origin,async r=>(await r.fetch(origin+'/fresh')).text()),'fresh');
 assert.equal(run('stop',host).status,0);
 await assert.rejects(withReservedRunner(origin,()=>{throw Error('MUST_NOT_RUN');}),/QBE_EXECUTION_STOPPED/);
 assert.equal(hits.filter(s=>s==='/fresh').length,1);
});

test('central stop rejects missing, linked and non-private control stores',async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-host-stop-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const target=path.join(dir,'host.sqlite'),link=path.join(dir,'link.sqlite');
 assert.notEqual(run('status',target).status,0);
 assert.equal(run('initialize',target).status,0);
 fs.symlinkSync(target,link);assert.notEqual(run('stop',link).status,0);
 fs.chmodSync(target,0o644);assert.notEqual(run('stop',target).status,0);
});

test('replacing the central stop store aborts an active fixture request', {timeout:30000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-host-replace-'));
 const host=path.join(dir,'host.sqlite'),policy=path.join(dir,'policy.json'),old=process.env.QBE_LOCAL_POLICY,hits=[];
 let entered;const ready=new Promise(resolve=>entered=resolve);
 const server=http.createServer((req,res)=>{hits.push(req.url);if(req.url==='/slow'){res.writeHead(200);res.write('partial');entered();return;}res.end('after');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>{server.closeAllConnections();server.close();fs.rmSync(dir,{recursive:true,force:true});
  if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;});
 assert.equal(run('initialize',host).status,0);
 const origin='http://127.0.0.1:'+server.address().port;
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},
  storePath:path.join(dir,'data.sqlite'),hostStopStorePath:host,targetOrigin:origin,
  request:{requests:3,bytes:1000,costCents:0,freeVerified:true},limits:{requests:30,bytes:10000,active:3}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 const pending=withReservedRunner(origin,async r=>{await r.fetch(origin+'/slow');await r.fetch(origin+'/after');});
 const stopped=assert.rejects(pending,/QBE_EXECUTION_STOPPED/);
 await ready;fs.renameSync(host,host+'.old');assert.equal(run('initialize',host).status,0);
 await stopped;assert.deepEqual(hits,['/slow']);
});
