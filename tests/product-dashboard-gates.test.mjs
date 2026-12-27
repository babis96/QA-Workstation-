import test from 'node:test';
import assert from 'node:assert/strict';
test('the dashboard uses the shared mandatory gate decision and rejects untrusted evidence',async()=>{
 const keys=['PRODUCT_GATE_DIRECTORY','PRODUCT_MANIFEST_SHA','PRODUCT_SOURCE_SHA','PRODUCT_RECEIPT_SHA'];
 const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
 let server;
 try{
  for(const key of keys)delete process.env[key];
  ({server}=await import('../dashboard/server.mjs'));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const get=options=>fetch(origin+'/api/product-gates',options);
  const local=await get();assert.equal(local.status,200);
  assert.deepEqual(await local.json(),{status:'INCOMPLETE',localDecision:'NO_GO',releaseAuthorized:false,reason:'TRUSTED_EVIDENCE_REQUIRED'});
  assert.equal((await get({headers:{origin:'https://evil.invalid'}})).status,403);
  assert.equal((await get({method:'POST',headers:{origin}})).status,405);
  for(const key of keys)process.env[key]=key==='PRODUCT_GATE_DIRECTORY'?'/nonexistent/qa-gates':'a'.repeat(64);
  const invalid=await (await get()).json();
  assert.equal(invalid.localDecision,'NO_GO');assert.equal(invalid.releaseAuthorized,false);
 }finally{
  if(server?.listening)await new Promise(resolve=>server.close(resolve));
  for(const key of keys)if(saved[key]===undefined)delete process.env[key];else process.env[key]=saved[key];
 }
});
