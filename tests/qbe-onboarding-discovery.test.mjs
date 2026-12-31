import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createServer} from 'node:http';
import {discoverOnboardingCandidates} from '../lib/qbe-onboarding-discovery.mjs';

async function fixture(t,ambiguous=false){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-onboard-discovery-'));
 const hits=[],server=createServer((req,res)=>{
  hits.push([req.method,req.url]);res.setHeader('content-type','text/html');
  res.end('<html lang="en"><input id="search" type="search"><a id="product" href="/product/a">Product</a>'+
   '<a id="cart" href="/cart">Cart</a><a id="checkout" href="/checkout">Checkout</a>'+
   (req.url==='/product/a'?'<button id="add">Add to cart</button>'+
    (ambiguous?'<button id="other">Add to cart</button>':''):'')+
   '<a href="http://127.0.0.1:1/product/foreign">Foreign</a></html>');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port,policy=path.join(dir,'policy.json'),old=process.env.QBE_LOCAL_POLICY;
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 fs.writeFileSync(policy,JSON.stringify({scope,targetOrigin:origin,storePath:path.join(dir,'state.sqlite'),
  request:{requests:30,bytes:1000000,costCents:0,freeVerified:true},
  limits:{requests:100,bytes:10000000,active:1}}),{mode:0o600});
 process.env.QBE_LOCAL_POLICY=policy;
 t.after(async()=>{if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;
  server.closeAllConnections();await new Promise(resolve=>server.close(resolve));fs.rmSync(dir,{recursive:true,force:true});});
 return {origin,hits};
}
test('onboarding observes only bound product navigation and never clicks controls',async t=>{
 const {origin,hits}=await fixture(t);
 const result=await discoverOnboardingCandidates(origin+'/');
 assert.equal(result.executionAuthorized,false);
 assert.equal(result.selectors.add.selector,'#add');
 assert.equal(result.selectors.product.selector,'#product');
 assert.deepEqual(result.missing,[]);
 assert.deepEqual(hits,[['GET','/'],['GET','/product/a']]);
});
test('ambiguous onboarding controls remain blocked for review',async t=>{
 const {origin,hits}=await fixture(t,true);
 const result=await discoverOnboardingCandidates(origin+'/');
 assert.ok(result.missing.includes('add'));assert.equal(result.selectors.add,undefined);
 assert.ok(hits.every(([method])=>method==='GET'));
});
test('foreign onboarding target is rejected before any request',async t=>{
 const {origin,hits}=await fixture(t);
 await assert.rejects(discoverOnboardingCandidates('http://127.0.0.1:1/'),/TARGET_BINDING_REQUIRED/);
 assert.equal(hits.length,0);
});
test('onboarding rejects unapproved starting routes before navigation',async t=>{
 const {origin,hits}=await fixture(t);
 await assert.rejects(discoverOnboardingCandidates(origin+'/checkout'),/ONBOARDING_TARGET_INVALID/);
 await assert.rejects(discoverOnboardingCandidates(origin+'/?next=checkout'),/ONBOARDING_TARGET_INVALID/);
 assert.equal(hits.length,0);
});
