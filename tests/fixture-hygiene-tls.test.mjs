import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import https from 'node:https';
import {once} from 'node:events';
import {execFileSync} from 'node:child_process';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {checkFixtureHygiene} from '../lib/fixture-hygiene.mjs';
import storeModule from '../lib/qbe-store.cjs';

test('TLS inspection is scoped, treats untrusted certificates as warnings and cancels handshakes',
 {timeout:30000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-tls-'));
 const key=path.join(root,'key.pem'),cert=path.join(root,'cert.pem'),policy=path.join(root,'policy.json');
 const previous=process.env.QBE_LOCAL_POLICY, sockets=new Set();
 let secure,slow,store;
 const listen=async server=>{server.listen(0,'127.0.0.1');await once(server,'listening');
  return 'https://127.0.0.1:'+server.address().port;};
 const close=async server=>{if(!server?.listening)return;server.closeAllConnections?.();
  await new Promise(resolve=>server.close(resolve));};
 try{
  execFileSync('openssl',['req','-x509','-newkey','ec','-pkeyopt','ec_paramgen_curve:prime256v1',
   '-nodes','-days','1','-subj','/CN=localhost','-keyout',key,'-out',cert],{stdio:'ignore',timeout:10000});
  secure=https.createServer({key:fs.readFileSync(key),cert:fs.readFileSync(cert)},(_,res)=>res.end('fixture'));
  secure.on('tlsClientError',()=>{});
  const origin=await listen(secure);
  const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
  const db=path.join(root,'state.sqlite');
  fs.writeFileSync(policy,JSON.stringify({scope,targetOrigin:origin,storePath:db,
   request:{requests:20,bytes:1000000,costCents:0,freeVerified:true},
   limits:{requests:1000,bytes:100000000,active:1}}),{mode:0o600});
  process.env.QBE_LOCAL_POLICY=policy;
  await withReservedRunner(origin,async runner=>{
   const info=await runner.inspectTls(origin);
   assert.equal(info.authorized,false);assert.ok(Number.isFinite(Date.parse(info.validTo)));
   await assert.rejects(runner.inspectTls('https://127.0.0.1:1'),/ORIGIN_MISMATCH/);
   const report=await checkFixtureHygiene(runner,origin);
   assert.equal(report.checks[0].status,'WARN');assert.equal(report.checks[1].status,'WARN');
  });
  slow=net.createServer(socket=>{sockets.add(socket);socket.once('close',()=>sockets.delete(socket));});
  const slowOrigin=await listen(slow);store=storeModule.openStore(db);
  const updated=JSON.parse(fs.readFileSync(policy,'utf8'));updated.targetOrigin=slowOrigin;
  fs.writeFileSync(policy,JSON.stringify(updated));
  const connected=once(slow,'connection');
  const pending=withReservedRunner(slowOrigin,runner=>runner.inspectTls(slowOrigin));
  await Promise.race([connected,pending.then(()=>{throw Error('Handshake completed unexpectedly');})]);
  store.setExecutionStop(true);store.setExecutionStop(false);
  await assert.rejects(pending,/QBE_EXECUTION_STOPPED/);
 }finally{
  for(const socket of sockets)socket.destroy();
  await close(slow);await close(secure);store?.close();
  if(previous===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=previous;
  fs.rmSync(root,{recursive:true,force:true});
 }
});
