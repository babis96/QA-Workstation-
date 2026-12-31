import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';

for (const status of [300,301,302,303,304,307,308]) {
 test('HTTP '+status+' stops queued HTTP and TLS requests',async t=>{
  const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-network-safety-'));
  const prior=process.env.QBE_LOCAL_POLICY,hits=[];
  const server=http.createServer((req,res)=>{
   hits.push(req.url);res.writeHead(req.url==='/redirect'?status:200,{location:'/other'});res.end('fixture');
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.closeAllConnections();server.close();fs.rmSync(dir,{recursive:true,force:true});
   if(prior===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=prior;});
  const origin='http://127.0.0.1:'+server.address().port,policy=path.join(dir,'policy.json');
  fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},
   storePath:path.join(dir,'state.sqlite'),targetOrigin:origin,
   request:{requests:5,bytes:1000,active:1,costCents:0,freeVerified:true},
   limits:{requests:10,bytes:10000,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policy;
  await withReservedRunner(origin,async runner=>{
   const first=runner.fetch(origin+'/redirect'),second=runner.fetch(origin+'/other');
   const tls=runner.inspectTls(origin+'/other');
   await Promise.all([
    assert.rejects(first,/QBE_HTTP_REDIRECT_BLOCKED/),
    assert.rejects(second,/QBE_HTTP_STOPPED/),
    assert.rejects(tls,/QBE_HTTP_STOPPED/)
   ]);
  });
  assert.deepEqual(hits,['/redirect']);
 });
}

test('browser redirects stop the entire queued fixture route',async()=>{
 let handler,fetches=0,disposed=0;
 const context={async routeWebSocket(){},async route(_pattern,fn){handler=fn;}};
 const origin='http://127.0.0.1:12345';
 await installFixtureBrowserGuard(context,origin,{requests:10,bytes:1000});
 const route=p=>({
  request:()=>({url:()=>origin+p,method:()=> 'GET',isNavigationRequest:()=>false}),
  async fetch(){fetches++;return {status:()=>302,async dispose(){disposed++;}};},
  async abort(){return 'blocked';},
  async fulfill(){throw Error('REDIRECT_MUST_NOT_BE_FULFILLED');}
 });
 assert.deepEqual(await Promise.all([handler(route('/redirect')),handler(route('/other'))]),['blocked','blocked']);
 assert.equal(fetches,1);assert.equal(disposed,1);
});
