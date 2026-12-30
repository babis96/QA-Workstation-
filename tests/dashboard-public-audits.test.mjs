import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createPublicAuditStore} from '../lib/dashboard-public-audits.mjs';
import {TARGETS,inspectPage,runPublicAudit} from '../lib/public-readonly-audit.mjs';
const html='<html><title>Store</title><a href="/online/cart">Cart</a></html>';
const ok=async()=>new Response(html,{headers:{'content-type':'text/html'}});
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-public-'));
 const engDir=path.join(root,'private');fs.mkdirSync(engDir,{mode:0o700});
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return engDir;
}
test('only fixed public GETs produce observations and never release authorization',async()=>{
 const calls=[];const r=await runPublicAudit(async (url,options)=>{calls.push({url,options});return ok();});
 assert.equal(r.status,'PASS');assert.equal(r.releaseAuthorized,false);assert.equal(r.certification,'NOT_PERFORMED');
 assert.deepEqual(calls.map(c=>c.url),TARGETS);
 assert.ok(calls.every(c=>c.options.method==='GET'&&c.options.credentials==='omit'&&c.options.redirect==='manual'));
 assert.ok(r.pages.every(p=>/^[a-f0-9]{64}$/.test(p.sha256)));
 await assert.rejects(inspectPage('https://example.com/',ok),/TARGET_NOT_ALLOWED/);
});
test('blocked, redirected, truncated and missing content do not pass',async()=>{
 for(const fetcher of [async()=>new Response('',{status:403}),async()=>{throw Error('offline');},
  async()=>new Response(null,{status:302,headers:{location:'https://example.com/'}}),
  async()=>new Response(html+'x'.repeat(2100000),{headers:{'content-type':'text/html'}})]){
  assert.equal((await runPublicAudit(fetcher)).status,'INCOMPLETE');
 }
 assert.equal((await runPublicAudit(async()=>new Response('<html></html>',{headers:{'content-type':'text/html'}}))).status,'FAIL');
});
test('private history persists, rate limits and stays independent of fixture execution',async t=>{
 const engDir=fixture(t),store=createPublicAuditStore({engDir,fetcher:ok});
 assert.deepEqual(store.list(),[]);
 await assert.rejects(store.start(),/APPROVED_PLAN_REQUIRED/);
 store.updateProfile('register');assert.equal(store.getProfile().status,'DRAFT');
 store.updateProfile('approve');
 const run=await store.start();assert.equal(run.status,'PASS');
 assert.equal(createPublicAuditStore({engDir}).list()[0].id,run.id);
 const dir=path.join(engDir,'.dashboard-public-audits');
 assert.equal(fs.statSync(dir).mode&0o777,0o700);
 assert.equal(fs.statSync(path.join(dir,run.id+'.json')).mode&0o777,0o600);
 await assert.rejects(store.start(),/RATE_LIMIT_60_SECONDS/);
 assert.throws(()=>createPublicAuditStore({}).list(),/PRIVATE_STORAGE_REQUIRED/);
});
test('unfinished observations recover as incomplete',async t=>{
 const engDir=fixture(t),store=createPublicAuditStore({engDir,fetcher:ok});
 store.updateProfile('register');store.updateProfile('approve');
 const run=await store.start(),file=path.join(engDir,'.dashboard-public-audits',run.id+'.json');
 const record=JSON.parse(fs.readFileSync(file,'utf8'));record.status='RUNNING';record.result={};
 fs.writeFileSync(file,JSON.stringify(record));
 assert.equal(store.list()[0].status,'INCOMPLETE');
});
test('local HTTP routes require same origin and persist a real-path response',async t=>{
 const engDir=fixture(t),previous=process.env.QA_ENG_DIR;
 process.env.QA_ENG_DIR=engDir;
 const original=globalThis.fetch;
 globalThis.fetch=(url,options)=>TARGETS.includes(String(url))?ok():original(url,options);
 const {server}=await import('../dashboard/server.mjs');
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(async()=>{
  globalThis.fetch=original;server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
  if(previous===undefined)delete process.env.QA_ENG_DIR;else process.env.QA_ENG_DIR=previous;
 });
 const origin='http://127.0.0.1:'+server.address().port;
 assert.equal((await original(origin+'/live.html')).status,200);
 assert.equal((await original(origin+'/live.mjs')).status,200);
 const post=(headers,path='audit',body={})=>original(origin+'/api/live/'+path,{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)});
 assert.equal((await post({origin:'https://evil.invalid'})).status,403);
 assert.equal((await post({})).status,403);
 assert.equal((await post({origin})).status,403);
 assert.equal((await post({origin},'profile',{action:'register'})).status,200);
 assert.equal((await post({origin})).status,403);
 assert.equal((await post({origin},'profile',{action:'approve'})).status,200);
 const response=await post({origin});assert.equal(response.status,200);
 assert.equal((await response.json()).run.status,'PASS');
 const history=await (await original(origin+'/api/live/runs')).json();
 assert.equal(history.runs.length,1);
 assert.equal((await post({origin},'profile',{action:'revoke'})).status,200);
 assert.equal((await post({origin})).status,403);
});
