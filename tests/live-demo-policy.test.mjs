import test from 'node:test';
import assert from 'node:assert/strict';
import {requireLiveDemoApproval,fetchLiveDemo} from '../lib/live-demo-policy.mjs';
const approved={QA_ALLOW_LIVE_DEMO:'1',QA_DEMO_APPROVED_ORIGINS:'["https://example.invalid"]'};
test('live requests require exact HTTPS origin approval before any fetch',async()=>{
 let calls=0;
 const fetchImpl=async()=>{calls++;return new Response('{"ok":true}',{status:200});};
 for(const [url,env] of [
  ['https://example.invalid/',{}],['https://other.invalid/',approved],
  ['https://example.invalid.evil/',approved],['http://example.invalid/',approved],
  ['https:'+'//user:pass@example.invalid/',approved],['https://example.invalid/#fragment',approved],
  ['https://example.invalid/',{...approved,QA_DEMO_APPROVED_ORIGINS:'["*"]'}],
  ['https://example.invalid/',{...approved,QA_DEMO_APPROVED_ORIGINS:'["https://example.invalid/"]'}]
 ]){
  assert.throws(()=>requireLiveDemoApproval(url,env));
  await assert.rejects(fetchLiveDemo(url,{env,fetchImpl}));
 }
 assert.equal(calls,0);
 const result=await fetchLiveDemo('https://example.invalid/products?limit=3',{env:approved,fetchImpl});
 assert.equal(calls,1);assert.equal(result.st,200);assert.equal(result.body,'{"ok":true}');
});
test('redirects are forbidden and responses are bounded',async()=>{
 let options;
 const success=await fetchLiveDemo('https://example.invalid/',{env:approved,fetchImpl:async(_,opts)=>{
  options=opts;return new Response('ok',{headers:{'content-type':'text/plain'}});
 }});
 assert.equal(options.redirect,'error');assert.equal(success.ok,true);
 const large=await fetchLiveDemo('https://example.invalid/',{env:approved,fetchImpl:async()=>new Response('x'.repeat(1048577))});
 assert.equal(large.ok,false);assert.equal(large.err,'REQUEST_FAILED');
 const headersOnly=await fetchLiveDemo('https://example.invalid/',{env:approved,readBody:false,
  fetchImpl:async()=>new Response('x'.repeat(1048577))});
 assert.equal(headersOnly.ok,true);assert.equal(headersOnly.body,'');
});
