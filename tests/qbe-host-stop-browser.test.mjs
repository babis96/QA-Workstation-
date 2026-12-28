import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {chromium} from 'playwright';
import host from '../lib/qbe-host-stop.cjs';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';

test('central fixture stop closes a real browser context with a different data store', {timeout:60000},async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-host-browser-'));
 const globalStore=path.join(dir,'host.sqlite'),policy=path.join(dir,'policy.json'),old=process.env.QBE_LOCAL_POLICY;
 const hostStore=host.openHostStopStore(globalStore,{initialize:true});
 let entered;const ready=new Promise(resolve=>entered=resolve),hits=[];
 const server=http.createServer((req,res)=>{hits.push(req.url);if(req.url==='/slow'){entered();return;}res.end('unexpected');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>{hostStore.close();server.closeAllConnections();server.close();fs.rmSync(dir,{recursive:true,force:true});
  if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;});
 const origin='http://127.0.0.1:'+server.address().port;
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},
  storePath:path.join(dir,'data.sqlite'),hostStopStorePath:globalStore,targetOrigin:origin,
  request:{requests:3,bytes:1000,costCents:0,freeVerified:true},limits:{requests:30,bytes:10000,active:3}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 const pending=withReservedRunner(origin,async runner=>{
  const browser=await chromium.launch();
  try{const context=await browser.newContext({serviceWorkers:'block'});await runner.guard(context);
   const page=await context.newPage();await page.goto(origin+'/slow');await page.goto(origin+'/after');}
  finally{await browser.close();}
 });
 const stopped=assert.rejects(pending,/QBE_EXECUTION_STOPPED/);
 await ready;hostStore.setExecutionStop(true);hostStore.setExecutionStop(false);await stopped;
 assert.deepEqual(hits,['/slow']);
});
