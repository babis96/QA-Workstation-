import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {prepareLegacyGateOutput,publishLegacyGateOutput} from '../lib/legacy-gate-output.mjs';

test('legacy gate destinations are private, exclusive and validated before execution',()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-gate-output-'));
 const other=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-gate-outside-'));
 const env={QA_PRIVATE_LEGACY_OUTPUT_ROOT:root};
 const cleanEnv=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^QA_/i.test(k)));
 const run=(script,args,extra={})=>spawnSync(process.execPath,['scripts/'+script+'.mjs',...args],{
  env:{...cleanEnv,...env,...extra},encoding:'utf8',timeout:60000});
 try{
  const file=path.join(root,'report.json'),dest=prepareLegacyGateOutput(['--out',file],env);
  publishLegacyGateOutput(dest,{status:'PASS'});
  assert.equal(fs.statSync(file).mode&0o077,0);
  assert.throws(()=>prepareLegacyGateOutput(['--out',file],env),/OUTPUT_EXISTS/);
  assert.throws(()=>prepareLegacyGateOutput(['--out',path.join(other,'report.json')],env),/ROOT_MISMATCH/);
  assert.throws(()=>prepareLegacyGateOutput(['--out'],env),/OUTPUT_REQUIRED/);
  assert.throws(()=>prepareLegacyGateOutput(['--out',file,'--out',file],env),/OUTPUT_REQUIRED/);
  fs.symlinkSync(file,path.join(root,'link.json'));
  assert.throws(()=>prepareLegacyGateOutput(['--out',path.join(root,'link.json')],env),/SYMLINK/);
  const original=fs.readFileSync(file);
  for(const script of ['run-api-contracts','run-perf-budget','run-ai-eval-gate']){
   const blocked=run(script,['--out',file],{QA_TARGET_URL:'https://example.invalid/'});
   assert.notEqual(blocked.status,0);assert.match(blocked.stderr,/LEGACY_GATE_OUTPUT_EXISTS/);
   assert.deepEqual(fs.readFileSync(file),original);
   const output=path.join(root,script+'.json'),result=run(script,['--out',output]);
   assert.ok([0,2].includes(result.status),result.stderr);
   assert.deepEqual(JSON.parse(fs.readFileSync(output,'utf8')),JSON.parse(result.stdout));
   assert.equal(fs.statSync(output).mode&0o077,0);
  }
  const invalid=run('run-perf-budget',[],{QA_PERF_REQUESTS:'1000000'});
  assert.notEqual(invalid.status,0);assert.match(invalid.stderr,/PERF_BUDGET_LIMITS_INVALID/);
 }finally{fs.rmSync(root,{recursive:true,force:true});fs.rmSync(other,{recursive:true,force:true});}
});
