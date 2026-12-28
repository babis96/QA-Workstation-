import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {inspectFixtureApi} from '../lib/ecja-fixture-api.mjs';
const check={expectedStatus:200,requiredKeys:['sku','price'],expectedTypes:{sku:'string',price:'number'},maxLatencyMs:10000};
async function fixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-api-case-'));
 const old=process.env.QBE_LOCAL_POLICY,hits=[];let foreignHits=0;
 const foreign=http.createServer((req,res)=>{foreignHits++;res.end('foreign');});
 await new Promise(resolve=>foreign.listen(0,'127.0.0.1',resolve));
 const shop=http.createServer((req,res)=>{
  hits.push(req.url);
  if(req.url==='/redirect'){res.writeHead(302,{location:'http://127.0.0.1:'+foreign.address().port+'/foreign'});res.end();return;}
  if(req.url==='/denied'){res.writeHead(401);res.end();return;}
  res.writeHead(req.url==='/badstatus'?500:200,{'content-type':'application/json'});
  res.end(JSON.stringify(req.url==='/badschema'?{sku:'fixture',price:'incorrect'}:{sku:'fixture',price:2400}));
 });
 await new Promise(resolve=>shop.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+shop.address().port,policy=path.join(dir,'policy.json');
 fs.writeFileSync(policy,JSON.stringify({scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},storePath:path.join(dir,'state.sqlite'),
  request:{requests:3,bytes:10000,costCents:0,freeVerified:true},limits:{requests:50,bytes:100000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 t.after(()=>{shop.closeAllConnections();shop.close();foreign.closeAllConnections();foreign.close();fs.rmSync(dir,{recursive:true,force:true});
  if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;});
 return {origin,hits,foreignHits:()=>foreignHits};
}
test('ECJA-T102 and T103 check actual scoped HTTP status and JSON fields',async t=>{
 const f=await fixture(t);
 assert.equal((await inspectFixtureApi(f.origin,'/good',check)).status,'passed');
 assert.equal((await inspectFixtureApi(f.origin,'/badstatus',check)).reason,'CONTRACT_MISMATCH');
 assert.equal((await inspectFixtureApi(f.origin,'/badschema',check)).reason,'CONTRACT_MISMATCH');
 await assert.rejects(inspectFixtureApi(f.origin,'/good',{...check,expectedStatus:302}),/ECJA_API_CONTRACT_INVALID/);
});
test('ECJA-T105 does not follow a redirect to another origin',async t=>{
 const f=await fixture(t);assert.equal((await inspectFixtureApi(f.origin,'/redirect',check)).reason,'REDIRECT_BLOCKED');
 assert.equal(f.foreignHits(),0);assert.deepEqual(f.hits,['/redirect']);
});
test('API fixture refuses invalid permission and path before a request',async t=>{
 const f=await fixture(t);
 await assert.rejects(inspectFixtureApi(f.origin,'/x?token=secret',check),/ECJA_API_CONTRACT_INVALID/);
 fs.rmSync(process.env.QBE_LOCAL_POLICY);
 await assert.rejects(inspectFixtureApi(f.origin,'/good',check));assert.deepEqual(f.hits,[]);
});
