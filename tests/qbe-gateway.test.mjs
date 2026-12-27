import test from 'node:test';
import assert from 'node:assert/strict';
import {assertFixtureTarget} from '../lib/qbe-execution-gateway.mjs';
test('fixture gateway accepts numeric loopback only',()=>{
 for(const url of ['http://127.0.0.1:8080/a','http://[::1]:8080/a']) assert.ok(assertFixtureTarget(url));
 for(const url of ['https://example.com','http://localhost','http://127.0.0.1.example.com','http://127.0.0.1@example.com','http:'+'//user:pass@127.0.0.1','file:///tmp/test','http://169.254.169.254','http://192.168.1.1']) assert.throws(()=>assertFixtureTarget(url));
});

import {fixtureRequestAllowed,installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
test('browser guard rejects cross-origin and mutations', async()=>{
 const target='http://127.0.0.1:8080';
 assert.equal(fixtureRequestAllowed(target,target+'/a','GET'),true);
 for(const [url,method] of [[target,'POST'],['http://127.0.0.1:8081','GET'],['https://example.com','GET']]) assert.equal(fixtureRequestAllowed(target,url,method),false);
 let handler,ws,blocked=0,fulfilled=0;
 await installFixtureBrowserGuard({routeWebSocket:async(_,h)=>{ws=h},route:async(_,h)=>{handler=h}},target);
 ws({close(){blocked++}});
 const route=(url,status)=>({request:()=>({url:()=>url,method:()=> 'GET'}),abort:async()=>{blocked++},fetch:async opts=>{assert.equal(opts.maxRedirects,0);return {status:()=>status,body:async()=>Buffer.from('fixture'),dispose:async()=>{}}},fulfill:async()=>{fulfilled++}});
 await handler(route('https://example.com',200));
 await handler(route(target,302));
 await handler(route(target,200));
 assert.equal(blocked,3);assert.equal(fulfilled,1);
 await assert.rejects(installFixtureBrowserGuard({},target));
});
