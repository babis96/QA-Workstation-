import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const script = fileURLToPath(new URL('./run-playwright-smoke.mjs', import.meta.url));
const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-l02-smoke-'));
const policyPath=path.join(dir,'policy.json');
fs.writeFileSync(policyPath,JSON.stringify({storePath:path.join(dir,'store.sqlite'),scope:{tenantId:'synthetic',orderId:'l02',runId:'smoke'},request:{requests:10,bytes:1000000,costCents:0,freeVerified:true},limits:{requests:40,bytes:4000000,active:1}}));
const server = createServer((req,res)=>{
  res.setHeader('content-type','text/html');
  res.statusCode = req.url === '/http-fault' ? 500 : 200;
  res.end('<title>Launch fixture</title>'+(req.url === '/js-fault' ? '<script>throw new Error("fixture fault")</script>' : '<main>Demo</main>'));
});
function run(url) {
  return new Promise((resolve,reject)=>{
    const child=spawn(process.execPath,[script],{env:{...process.env,QA_TARGET_URL:url,QBE_LOCAL_POLICY:policyPath},stdio:['ignore','pipe','pipe']});
    let stdout='',stderr='';
    child.stdout.on('data',d=>stdout+=d);
    child.stderr.on('data',d=>stderr+=d);
    child.on('error',reject);
    child.on('close',(code,signal)=>{
      try { assert.equal(signal,null); resolve({code,report:JSON.parse(stdout)}); }
      catch(e){reject(new Error('Invalid smoke evidence: '+stderr+' '+stdout,{cause:e}));}
    });
  });
}
try {
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const base='http://127.0.0.1:'+server.address().port;
  const clean=await run(base+'/healthy');
  assert.equal(clean.code,0);
  assert.equal(clean.report.status,'PASS');
  assert.equal(clean.report.httpStatus,200);
  assert.equal(clean.report.title,'Launch fixture');
  assert.equal(clean.report.pageErrorsCount,0);
  for(const path of ['/http-fault','/js-fault']){
    const fault=await run(base+path);
    assert.equal(fault.code,1);
    assert.equal(fault.report.status,'FAIL');
    if(path==='/http-fault') assert.equal(fault.report.httpStatus,500);
    else assert.ok(fault.report.pageErrorsCount>0);
  }
  console.log('PASS: real Chromium loopback smoke, HTTP fault and JS fault detected');
} finally { await new Promise(resolve=>server.close(resolve)); fs.rmSync(dir,{recursive:true,force:true}); }
