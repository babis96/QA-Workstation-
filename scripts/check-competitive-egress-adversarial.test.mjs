import test from 'node:test';
import assert from 'node:assert/strict';
import {fixtureRequestAllowed,installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
const target='http://127.0.0.1:8080';
test('fixture admission rejects alternate origins, protocols and write methods',()=>{
 for(const url of ['http://127.0.0.1:8081','http://[::1]:8080','https://127.0.0.1:8080','http://localhost:8080','http://example.invalid','file:///etc/passwd','http://user@127.0.0.1:8080']) assert.equal(fixtureRequestAllowed(target,url,'GET'),false,url);
 for(const method of ['POST','PUT','PATCH','DELETE','CONNECT','OPTIONS']) assert.equal(fixtureRequestAllowed(target,target,method),false,method);
 assert.equal(fixtureRequestAllowed(target,target+'/cart','GET'),true);
});
test('guard denies missing websocket capability and invalid budgets',async()=>{
 await assert.rejects(installFixtureBrowserGuard({},target),/QBE_WEBSOCKET_GUARD_UNAVAILABLE/);
 await assert.rejects(installFixtureBrowserGuard({},target,{requests:-1}),/QBE_INVALID_REQUEST_BUDGET/);
 await assert.rejects(installFixtureBrowserGuard({},target,{requests:1,bytes:-1}),/QBE_INVALID_BYTE_BUDGET/);
});
test('guard aborts cross-origin, redirect, exhausted budget and stopped execution',async()=>{
 let handler,ws,fetches=0,stopped=false;
 await installFixtureBrowserGuard({routeWebSocket:async(_,h)=>{ws=h},route:async(_,h)=>{handler=h}},target,{requests:2,bytes:8},()=>stopped);
 let closed=false;ws({close:()=>{closed=true}});assert.equal(closed,true);
 async function request(url,status=200){
 let result;
 await handler({request:()=>({url:()=>url,method:()=> 'GET'}),abort:async()=>{result='abort'},fetch:async opts=>{fetches++;assert.equal(opts.maxRedirects,0);return {status:()=>status,body:async()=>Buffer.from('ok'),dispose:async()=>{}}},fulfill:async()=>{result='fulfilled'}});
 return result;
 }
 assert.equal(await request('http://example.invalid'),'abort');assert.equal(fetches,0);
 assert.equal(await request(target,302),'abort');
 assert.equal(await request(target),'fulfilled');
 assert.equal(await request(target),'abort');assert.equal(fetches,2);
 stopped=true;assert.equal(await request(target),'abort');assert.equal(fetches,2);
});
