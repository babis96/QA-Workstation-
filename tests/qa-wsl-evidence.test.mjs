import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {collectWslEvidence,classifyBrowserFailure} from '../scripts/qa-wsl-evidence.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
const checks=Object.fromEntries(['cleanShellRepeated','onlineBackupDuringWrite','writerKilled',
 'restartRolledBackUncommitted','trustedHashRequired','tenantSetRequired','restoreWithoutOverwrite',
 'restoredTenantIsolation'].map(k=>[k,true]));
const fixture={mode:'local',root,home:os.homedir(),resolve:()=>({version:'24.0.0',selected:'/fixture/node'}),
 audit:()=>({ready:true,issues:[],warnings:[]}),
 launch:async()=>({chromium:'PASS',firefox:'PASS',webkit:'PASS'}),
 recover:async()=>({wslKernelDetected:/microsoft|wsl/i.test(os.release()),checks,
  backupSha256:'a'.repeat(64),restoredSha256:'b'.repeat(64)})};

test('local observations cannot certify checkpoints or claim WSL',async()=>{
 const r=await collectWslEvidence(fixture);
 assert.equal(r.status,'LOCAL_PASS');assert.equal(r.checkpointCertification,'NOT_PERFORMED');
 assert.equal(r.source.commit.length,40);assert.equal(r.checks.cleanShell.repeated,true);
});
test('WSL mode rejects a non-WSL kernel before executing any checks',async()=>{
 let called=false;
 const r=await collectWslEvidence({...fixture,mode:'wsl',release:'6.8.0-generic',audit:()=>{called=true;}});
 assert.equal(r.status,'INCOMPLETE');assert.equal(called,false);assert.equal(r.checks.recovery,'NOT_RUN');
});
test('each failed observation prevents a successful status',async()=>{
 for(const patch of [
  {resolve:()=>{throw Error('missing');}},
  {audit:()=>({ready:false,issues:['MISSING'],warnings:[]})},
  {launch:async()=>({chromium:'PASS',firefox:'FAIL',webkit:'PASS'})},
  {recover:async()=>({wslKernelDetected:false,checks:{...checks,writerKilled:false}})}
 ]){
  const r=await collectWslEvidence({...fixture,...patch});
  assert.equal(r.status,'INCOMPLETE');assert.ok(r.issues.length);
 }
});
test('different runtime lockfiles are rejected before execution',async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-lock-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 fs.writeFileSync(path.join(dir,'package-lock.json'),'{}');
 const r=await collectWslEvidence({...fixture,runtimeRoot:dir});
 assert.equal(r.status,'INCOMPLETE');assert.ok(r.issues.includes('SOURCE_OR_RUNTIME_ROOT_INVALID'));
});
test('real local CLI exercises clean shells and interrupted SQLite recovery',t=>{
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'qa-wsl-home-'));
 t.after(()=>fs.rmSync(home,{recursive:true,force:true}));
 const bin=path.join(home,'.local','opt','node-test','bin');fs.mkdirSync(bin,{recursive:true});
 fs.symlinkSync(process.execPath,path.join(bin,'node'));
 const p=spawnSync(process.execPath,['scripts/qa-wsl-evidence.mjs','--local'],{
  cwd:root,env:{...process.env,HOME:home},encoding:'utf8',timeout:90000,maxBuffer:1000000});
 assert.ok([0,2].includes(p.status),p.stderr||p.error?.message);
 const r=JSON.parse(p.stdout);
 assert.equal(r.checks.cleanShell.status,'PASS');assert.equal(r.checks.recovery.status,'PASS');
 assert.equal(r.checkpointCertification,'NOT_PERFORMED');assert.notEqual(r.status,'WSL_OBSERVED');
});

test('browser failure categories omit raw paths and distinguish missing dependencies',async()=>{
 assert.equal(classifyBrowserFailure(Error('Host system is missing dependencies to run browsers. Missing libraries: /private/path')),
  'BROWSER_SYSTEM_LIBRARIES_MISSING');
 assert.equal(classifyBrowserFailure(Error("Executable doesn't exist at /private/path")),'BROWSER_BINARY_MISSING');
 assert.equal(classifyBrowserFailure(Error('Timeout 15000ms')),'BROWSER_TIMEOUT');
 assert.equal(classifyBrowserFailure(Error('/private/path'),'page'),'BROWSER_PAGE_FAILED');
 assert.equal(classifyBrowserFailure(Error('/private/path'),'close'),'BROWSER_CLOSE_FAILED');
 const r=await collectWslEvidence({...fixture,launch:async()=>({
  states:{chromium:'PASS',firefox:'PASS',webkit:'FAIL'},diagnostics:{webkit:'/private/path'}})});
 assert.equal(r.status,'INCOMPLETE');
 assert.deepEqual(r.checks.browserDiagnostics,{webkit:'BROWSER_LAUNCH_FAILED'});
 assert.doesNotMatch(JSON.stringify(r),/private\/path/);
});
