import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import storeModule from '../lib/qbe-store.cjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';

// Real subprocesses use the same persistent database and independent Node runtimes.
test('persistent stop aborts concurrent subprocess transports and permits a fresh reservation', {timeout:30000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-multi-stop-'));
 const database=path.join(dir,'state.sqlite'),policyFile=path.join(dir,'policy.json'),old=process.env.QBE_LOCAL_POLICY;
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},hits=[];
 const server=http.createServer((req,res)=>{
  hits.push(req.url);
  if(req.url.startsWith('/slow')){res.writeHead(200,{'content-type':'text/plain'});res.write('partial');return;}
  res.end('fresh');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 fs.writeFileSync(policyFile,JSON.stringify({scope,storePath:database,targetOrigin:origin,
  request:{requests:3,bytes:1000,costCents:0,freeVerified:true},limits:{requests:30,bytes:10000,active:3}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policyFile;
 const store=storeModule.openStore(database),children=[];
 t.after(()=>{for(const child of children)child.kill();store.close();server.closeAllConnections();server.close();
  if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
  fs.rmSync(dir,{recursive:true,force:true});});
 const runner=pathToFileURL(fileURLToPath(new URL('../lib/qbe-reserved-runner.mjs',import.meta.url))).href;
 const code="import {withReservedRunner} from "+JSON.stringify(runner)+";"+
  "const base=process.argv[1],id=process.argv[2];"+
  "try{await withReservedRunner(base,async r=>{await r.fetch(base+'/slow'+id);await r.fetch(base+'/after'+id)});process.exitCode=2;}"+
  "catch(e){if(e.message!=='QBE_EXECUTION_STOPPED'){console.error(e.message);process.exitCode=3}else console.log('STOPPED');}";
 const waitChild=child=>new Promise((resolve,reject)=>{
  let out='',err='';child.stdout.on('data',v=>out+=v);child.stderr.on('data',v=>err+=v);
  child.once('error',reject);child.once('close',(code,signal)=>resolve({code,signal,out,err}));
 });
 const waits=[1,2].map(n=>{
  const child=spawn(process.execPath,['--input-type=module','-e',code,origin,String(n)],
   {env:{...process.env,QBE_LOCAL_POLICY:policyFile},stdio:['ignore','pipe','pipe']});
  children.push(child);return waitChild(child);
 });
 const deadline=Date.now()+10000;
 while(hits.filter(s=>s.startsWith('/slow')).length<2&&Date.now()<deadline)await new Promise(r=>setTimeout(r,20));
 assert.equal(hits.filter(s=>s.startsWith('/slow')).length,2,'both subprocesses started');
 store.setExecutionStop(true);store.setExecutionStop(false);
 const results=await Promise.all(waits);
 for(const result of results){assert.equal(result.code,0,result.err);assert.match(result.out,/STOPPED/);}
 assert.equal(hits.some(s=>s.startsWith('/after')),false);
 assert.equal((await withReservedRunner(origin,async r=>(await r.fetch(origin+'/fresh')).text())),'fresh');
 assert.equal(hits.filter(s=>s==='/fresh').length,1);
});
