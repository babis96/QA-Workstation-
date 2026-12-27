import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {runLiveDemoAudit} from '../scripts/run-live-demo-audit.mjs';

test('local operations require a private output root and preserve existing files',{timeout:300000},()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-legacy-ops-'));
 const other=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-legacy-other-'));
 const run=(args,env)=>spawnSync(process.execPath,['scripts/run-ops-pipeline.mjs',...args],{
  env:{...process.env,...env},encoding:'utf8',timeout:270000});
 try{
  assert.equal(run([],{}).status,2);
  const view=run(['--summary-only'],{});
  assert.equal(view.status,2,view.stdout+' '+view.stderr);assert.equal(JSON.parse(view.stdout).status,'INCOMPLETE');
  assert.equal(run(['--out-dir',other],{QA_PRIVATE_LEGACY_OUTPUT_ROOT:root}).status,2);
  assert.deepEqual(fs.readdirSync(root),[]);assert.deepEqual(fs.readdirSync(other),[]);
  const result=run(['--out-dir',root],{QA_PRIVATE_LEGACY_OUTPUT_ROOT:root});
  const summary=JSON.parse(fs.readFileSync(path.join(root,'summary.json'),'utf8'));
  assert.equal(result.status,summary.failed?1:2,JSON.stringify(summary.gates));
  assert.equal(summary.failed,0,JSON.stringify(summary.gates));
  assert.equal(summary.passed,5);assert.equal(summary.skipped,6);
  assert.equal(summary.overallStatus,'INCOMPLETE');
  assert.equal(fs.statSync(path.join(root,'summary.json')).mode&0o077,0);
  const original=fs.readFileSync(path.join(root,'summary.json'));
  assert.equal(run(['--out-dir',root],{QA_PRIVATE_LEGACY_OUTPUT_ROOT:root}).status,2);
  assert.deepEqual(fs.readFileSync(path.join(root,'summary.json')),original);
 }finally{fs.rmSync(root,{recursive:true,force:true});fs.rmSync(other,{recursive:true,force:true});}
});

test('live demo checks all approvals and output before any mocked request',async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-legacy-demo-'));
 const calls=[],origins=['https://fakestoreapi.com','https://demo.owasp-juice.shop'];
 const env={QA_PRIVATE_LEGACY_OUTPUT_ROOT:root,QA_ALLOW_LIVE_DEMO:'1',QA_DEMO_APPROVED_ORIGINS:JSON.stringify(origins)};
 const fetchImpl=async(url,options)=>{
  calls.push({url,redirect:options.redirect});
  const u=new URL(url);
  if(u.pathname==='/products/1')return new Response('{"price":10}',{status:200});
  if(u.pathname==='/products')return new Response('[{"id":1}]',{status:200});
  if(u.pathname==='/products/99999999')return new Response('null',{status:404});
  return new Response('fixture',{status:200});
 };
 try{
  await assert.rejects(runLiveDemoAudit({env:{...env,QA_ALLOW_LIVE_DEMO:'0'},fetchImpl}),/APPROVAL_REQUIRED/);
  await assert.rejects(runLiveDemoAudit({env:{...env,QA_DEMO_APPROVED_ORIGINS:JSON.stringify([origins[0]])},fetchImpl}),/ORIGIN_NOT_APPROVED/);
  assert.equal(calls.length,0);assert.deepEqual(fs.readdirSync(root),[]);
  assert.deepEqual(await runLiveDemoAudit({env,fetchImpl}),{status:'RECORDED',checks:4});
  assert.equal(calls.length,4);assert.ok(calls.every(c=>c.redirect==='error'));
  assert.equal(fs.statSync(path.join(root,'LIVE_DEMO_REPORT.md')).mode&0o077,0);
  const original=fs.readFileSync(path.join(root,'live-demo-summary.json'));
  await assert.rejects(runLiveDemoAudit({env,fetchImpl}),/OUTPUT_EXISTS/);
  assert.equal(calls.length,4);assert.deepEqual(fs.readFileSync(path.join(root,'live-demo-summary.json')),original);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
