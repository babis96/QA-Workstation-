import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';

for(const status of [401,403,429])test('fixture HTTP stops queued requests after '+status,async t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-http-stop-'));
 const old=process.env.QBE_LOCAL_POLICY,hits=[];
 const server=http.createServer((req,res)=>{hits.push(req.url);res.writeHead(req.url==='/stop'?status:200);res.end('fixture');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>{server.closeAllConnections();server.close();fs.rmSync(dir,{recursive:true,force:true});
  if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;});
 const origin='http://127.0.0.1:'+server.address().port,policy=path.join(dir,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},
  storePath:path.join(dir,'db.sqlite'),request:{requests:5,bytes:1000,active:1,costCents:0,freeVerified:true},
  limits:{requests:10,bytes:10000,active:1}}),{mode:0o600});process.env.QBE_LOCAL_POLICY=policy;
 await withReservedRunner(origin,async runner=>{
  const first=runner.fetch(origin+'/stop');
  const second=runner.fetch(origin+'/after');
  assert.equal((await first).status,status);
  await assert.rejects(second,/QBE_HTTP_STOPPED/);
  await assert.rejects(runner.fetch(origin+'/again'),/QBE_HTTP_STOPPED/);
 });
 assert.deepEqual(hits,['/stop']);
});
