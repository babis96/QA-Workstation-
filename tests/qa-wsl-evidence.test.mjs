import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync,execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {collectWslEvidence,classifyBrowserFailure,signWslObservation} from '../scripts/qa-wsl-evidence.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
const checks=Object.fromEntries(['cleanShellRepeated','onlineBackupDuringWrite','writerKilled',
 'restartRolledBackUncommitted','trustedHashRequired','tenantSetRequired','restoreWithoutOverwrite',
 'restoredTenantIsolation'].map(k=>[k,true]));
const fixture={mode:'local',root,home:os.homedir(),resolve:()=>({version:'24.0.0',selected:'/fixture/node'}),
 audit:()=>({ready:true,issues:[],warnings:[]}),
 launch:async()=>({chromium:'PASS',firefox:'PASS',webkit:'PASS'}),
 recover:async()=>({wslKernelDetected:/microsoft|wsl/i.test(os.release()),checks,
  backupSha256:'a'.repeat(64),restoredSha256:'a'.repeat(64)})};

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
  {recover:async()=>({wslKernelDetected:false,checks:{...checks,writerKilled:false}})},
  {recover:async()=>({wslKernelDetected:/microsoft|wsl/i.test(os.release()),checks,
   backupSha256:'a'.repeat(64),restoredSha256:'b'.repeat(64)})}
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
 const known=await collectWslEvidence({...fixture,launch:async()=>({
  states:{chromium:'PASS',firefox:'PASS',webkit:'FAIL'},diagnostics:{webkit:'BROWSER_SYSTEM_LIBRARIES_MISSING'}})});
 assert.equal(known.status,'INCOMPLETE');
 assert.deepEqual(known.checks.browsers,{chromium:'PASS',firefox:'PASS',webkit:'FAIL'});
 assert.deepEqual(known.checks.browserDiagnostics,{webkit:'BROWSER_SYSTEM_LIBRARIES_MISSING'});
});

test('registered WSL signatures verify independently and reject altered or stale synthetic evidence',async t=>{
 const {generateKeyPairSync,createHash,sign}=await import('node:crypto');
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-wsl-sign-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const {privateKey,publicKey}=generateKeyPairSync('ed25519'),other=generateKeyPairSync('ed25519');
 const privatePem=privateKey.export({type:'pkcs8',format:'pem'});
 const report=JSON.parse(fs.readFileSync(path.join(root,'config/wsl-observations/f25b2d1.json'),'utf8'));
 const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
 const commit=git('rev-parse','HEAD');
 report.source={commit,tree:git('rev-parse','HEAD^{tree}'),clean:true,
  lockSha256:createHash('sha256').update(fs.readFileSync(path.join(root,'package-lock.json'))).digest('hex')};
 const trust=path.join(dir,'trust.json'),log=path.join(dir,'observation.json');
 const writeTrust=key=>fs.writeFileSync(trust,JSON.stringify({schema:'qa-wsl-trust-v1',maxAgeMs:60000,
  machines:[{signerId:'test-machine',publicKey:key.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 const writeLog=value=>fs.writeFileSync(log,JSON.stringify(value,null,2),{mode:0o600});
 const verify=expected=>spawnSync('python3',['scripts/verify-wsl-observation.py',log,'--trust',trust,'--expected-commit',expected],
  {cwd:root,encoding:'utf8',timeout:30000});
 const invalid=structuredClone(report);invalid.checks.recovery.restoredSha256='b'.repeat(64);
 assert.throws(()=>signWslObservation(invalid,'test-machine',privatePem),/WSL_SIGNING_REJECTED/);
 for(const mutate of [
  r=>{r.checks.browsers.webkit='FAIL';},r=>{r.checks.cleanShell.repeated=false;},
  r=>{r.checks.runtime.node='24.0.0';},r=>{r.checks.runtime.pdfTools.pdfinfo.present=false;},
  r=>{r.checks.recovery.checks.writerKilled=false;},r=>{r.issues=['BROWSER_LAUNCH_FAILED'];},
  r=>{r.source.lockSha256='bad';}
 ]){
  const forged=structuredClone(report);mutate(forged);
  assert.throws(()=>signWslObservation(forged,'test-machine',privatePem),/WSL_SIGNING_REJECTED/);
 }
 const signed=signWslObservation(report,'test-machine',privatePem);
 writeTrust(publicKey);writeLog(signed);
 let result=verify(commit);assert.equal(result.status,0,result.stderr+result.stdout);
 assert.equal(JSON.parse(result.stdout).machineAuthenticity,'REGISTERED_SIGNER_VERIFIED');
 const inconsistent=structuredClone(signed),badPayload=JSON.parse(Buffer.from(inconsistent.payload,'base64'));
 badPayload.observation.checks.recovery.restoredSha256='b'.repeat(64);
 const badBytes=Buffer.from(JSON.stringify(badPayload));inconsistent.payload=badBytes.toString('base64');
 inconsistent.signature=sign(null,badBytes,privateKey).toString('base64');
 writeLog(inconsistent);assert.equal(verify(commit).status,2);writeLog(signed);

 assert.equal(verify('0'.repeat(40)).status,2);
 writeTrust(other.publicKey);assert.equal(verify(commit).status,2);writeTrust(publicKey);
 const altered=structuredClone(signed),payload=JSON.parse(Buffer.from(altered.payload,'base64'));
 payload.observation.source.clean=false;altered.payload=Buffer.from(JSON.stringify(payload)).toString('base64');
 writeLog(altered);assert.equal(verify(commit).status,2);
 writeLog(signWslObservation(report,'test-machine',privatePem,Date.now()-120000));
 assert.equal(verify(commit).status,2);
 writeLog(signed);fs.chmodSync(trust,0o644);assert.equal(verify(commit).status,2);fs.chmodSync(trust,0o600);
 assert.throws(()=>signWslObservation({...report,scope:'local-fixture'},'test-machine',privatePem),/WSL_SIGNING_REJECTED/);
});
