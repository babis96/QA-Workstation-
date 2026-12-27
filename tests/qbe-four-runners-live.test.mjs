import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const exec=promisify(execFile);
for(const runner of ['run-api-contracts','run-playwright-smoke','run-a11y-audit','run-perf-budget']){
 test(runner+' real admission and exhausted reservation',{timeout:90000},async()=>{
  const dir=mkdtempSync(join(tmpdir(),'qbe-runner-'));
  let hits=0;
  const server=createServer((req,res)=>{
   hits++;
   if(req.url==='/health'){res.setHeader('content-type','application/json');res.end('{"status":"ok"}');}
   else {res.setHeader('content-type','text/html');res.end('<!doctype html><html lang="en"><head><title>Fixture</title></head><body><main><h1>Fixture</h1></main></body></html>');}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const policyPath=join(dir,'policy.json');
  writeFileSync(policyPath,JSON.stringify({storePath:join(dir,'store.sqlite'),scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:10,bytes:1000000,active:1}}));
  const env={...process.env,QBE_LOCAL_POLICY:policyPath,QA_TARGET_URL:'http://127.0.0.1:'+server.address().port,QA_PERF_REQUESTS:'2',QA_PERF_MAX_P95_MS:'10000'};
  const run=()=>exec(process.execPath,['scripts/'+runner+'.mjs'],{env,timeout:60000});
  try {
   const result=await run();
   const report=JSON.parse(result.stdout);
   assert.equal(report.status??report.overallStatus,'PASS');
   assert.ok(hits>0);
   const before=hits;
   await assert.rejects(run(),err=>err.code===1&&/QBE_RESERVATION_DENIED/.test(err.stderr));
   assert.equal(hits,before);
  } finally {
   await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
   rmSync(dir,{recursive:true,force:true});
  }
 });
}
