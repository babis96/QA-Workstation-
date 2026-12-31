import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {reservedPreflightHead} from '../scripts/preflight.mjs';

test('SQLite preflight reserves before HTTP, rejects concurrent and exhausted requests', {timeout:15000}, async()=>{
 const dir=mkdtempSync(join(tmpdir(),'qbe-preflight-'));
 const previous=process.env.QBE_LOCAL_POLICY;
 const policyPath=join(dir,'policy.json');
 let hits=0, signalHit, releaseResponse;
 const hit=new Promise(resolve=>{signalHit=resolve;});
 const gate=new Promise(resolve=>{releaseResponse=resolve;});
 const server=createServer(async(req,res)=>{hits++;signalHit();await gate;res.end();});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port;
 const policy={storePath:join(dir,'store.sqlite'),targetOrigin:url,scope:{tenantId:'tenant',orderId:'order',runId:'run'},request:{requests:1,bytes:0,costCents:0,freeVerified:true},limits:{requests:2,bytes:0,active:1}};
 writeFileSync(policyPath,JSON.stringify(policy),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policyPath;
 let first;
 try {
   first=reservedPreflightHead(url);
   await Promise.race([hit,first.then(()=>{throw Error('unexpected early completion');})]);
   await assert.rejects(reservedPreflightHead(url),/QBE_RESERVATION_DENIED/);
   assert.equal(hits,1);
   releaseResponse();
   assert.equal((await first).status,200);
   assert.equal((await reservedPreflightHead(url)).status,200);
   await assert.rejects(reservedPreflightHead(url),/QBE_RESERVATION_DENIED/);
   assert.equal(hits,2);
 } finally {
   releaseResponse();
   if(first) await first.catch(()=>{});
   if(previous===undefined) delete process.env.QBE_LOCAL_POLICY; else process.env.QBE_LOCAL_POLICY=previous;
   await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
   rmSync(dir,{recursive:true,force:true});
 }
});
