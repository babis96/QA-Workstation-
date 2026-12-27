import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {comparisonIdentity,comparableProof} from '../lib/comparison-proof.mjs';

const script=fileURLToPath(new URL('../scripts/compare-runs.mjs',import.meta.url));
const scope={slug:'tenant-a',environment:'staging',baseUrl:'http://127.0.0.1:1234/',
 scopeRevision:'policy-1',baselineDigest:'a'.repeat(64),buildRevision:'build-1'};
function report(status,patch={}){
 return {...scope,...patch,suites:[{file:'checkout.spec.ts',specs:[{file:'checkout.spec.ts',title:'cart',tests:[
  {projectName:'chromium',status,results:[{status:status==='expected'?'passed':status==='unexpected'?'failed':'skipped'}]}
 ]}]}]};
}
test('comparison binds tenant, origin, policy and baseline while allowing a new build',()=>{
 const original=comparisonIdentity(report('unexpected'));
 assert.equal(comparisonIdentity(report('expected',{buildRevision:'build-2'})).scope,original.scope);
 for(const patch of [{slug:'tenant-b'},{environment:'prod'},{baseUrl:'http://127.0.0.1:4321/'},
  {scopeRevision:'policy-2'},{baselineDigest:'b'.repeat(64)}])
  assert.notEqual(comparisonIdentity(report('expected',patch)).scope,original.scope);
 for(const patch of [{baselineDigest:''},{buildRevision:''},{baseUrl:'https:'+'//user:pass@example.invalid/'},
  {baseUrl:'https:'+'//example.invalid/?token=x'},{metadata:{clientId:'tenant-b'}}])
  assert.throws(()=>comparisonIdentity(report('expected',patch)),/COMPARISON_SCOPE/);
 const proof=new Map([['finding',new Map([['chromium',true]])]]);
 assert.equal(comparableProof(proof,{finding:{lastFailureBuild:'build-1'}},original).size,0);
 assert.equal(comparableProof(proof,{finding:{lastFailureBuild:'build-0'}},original).size,1);
});
test('foreign or same-build retests cannot close or expose a private ledger',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-proof-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),state=path.join(root,'ledger.json');
 const run=(data)=>{
  fs.writeFileSync(input,JSON.stringify(data),{mode:0o600});
  return spawnSync(process.execPath,[script,'-',input,'--state',state,'--write-state','--required','checkout.spec.ts','--gate','--json'],
   {encoding:'utf8',timeout:20000});
 };
 let result=run(report('unexpected'));
 assert.equal(result.status,1,result.stderr);assert.equal(JSON.parse(result.stdout).events[0].type,'new');
 const original=fs.readFileSync(state);
 for(const patch of [{slug:'tenant-b'},{environment:'prod'},{baselineDigest:'b'.repeat(64)},{scopeRevision:'policy-2'}]){
  result=run(report('expected',{buildRevision:'build-2',...patch}));
  assert.equal(result.status,2);assert.equal(result.stdout,'');assert.deepEqual(fs.readFileSync(state),original);
 }
 result=run(report('expected'));
 assert.equal(result.status,2,result.stderr);assert.equal(JSON.parse(result.stdout).events[0].type,'pending-retest');
 result=run(report('skipped',{buildRevision:'build-2'}));
 assert.equal(result.status,2,result.stderr);assert.equal(JSON.parse(result.stdout).events[0].type,'pending-retest');
 result=run(report('expected',{buildRevision:'build-2'}));
 assert.equal(result.status,0,result.stderr+result.stdout);assert.equal(JSON.parse(result.stdout).events[0].type,'fixed');
});
test('unbound historical ledgers cannot be silently adopted',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-old-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),state=path.join(root,'ledger.json');
 fs.writeFileSync(input,JSON.stringify(report('expected',{buildRevision:'build-2'})),{mode:0o600});
 const original=Buffer.from(JSON.stringify({findings:{old:{status:'open',title:'private'}}}));
 fs.writeFileSync(state,original,{mode:0o600});
 const run=spawnSync(process.execPath,[script,'-',input,'--state',state,'--write-state','--json'],{encoding:'utf8'});
 assert.equal(run.status,2);assert.equal(run.stdout,'');assert.deepEqual(fs.readFileSync(state),original);
});
test('a build with a previously observed failure cannot close the finding',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-builds-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),state=path.join(root,'ledger.json');
 const run=(status,buildRevision)=>{
  fs.writeFileSync(input,JSON.stringify(report(status,{buildRevision})),{mode:0o600});
  return spawnSync(process.execPath,[script,'-',input,'--state',state,'--write-state',
   '--required','checkout.spec.ts','--gate','--json'],{encoding:'utf8'});
 };
 assert.equal(run('unexpected','build-1').status,1);
 assert.equal(run('unexpected','build-2').status,1);
 const repeated=run('expected','build-1');
 assert.equal(repeated.status,2);assert.equal(JSON.parse(repeated.stdout).events[0].type,'pending-retest');
 const fixed=run('expected','build-3');
 assert.equal(fixed.status,0);assert.equal(JSON.parse(fixed.stdout).events[0].type,'fixed');
});
test('comparison refuses public, linked and oversized input files',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-input-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const input=path.join(root,'report.json'),link=path.join(root,'link.json');
 fs.writeFileSync(input,JSON.stringify(report('expected')),{mode:0o600});
 const run=file=>spawnSync(process.execPath,[script,'-',file,'--json'],{encoding:'utf8'});
 fs.symlinkSync(input,link);
 assert.equal(run(link).status,2);
 fs.chmodSync(input,0o644);assert.equal(run(input).status,2);
 fs.chmodSync(input,0o600);fs.chmodSync(root,0o755);assert.equal(run(input).status,2);
 fs.chmodSync(root,0o700);
 const hard=path.join(root,'hard.json');fs.linkSync(input,hard);assert.equal(run(input).status,2);
 fs.unlinkSync(hard);fs.truncateSync(input,50000001);assert.equal(run(input).status,2);
});
