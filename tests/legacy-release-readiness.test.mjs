import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync,execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {required} from '../lib/pipeline-proof.mjs';
import {legacyPipelineSnapshot} from './helpers/legacy-pipeline-snapshot.mjs';
const require=createRequire(import.meta.url);
const {summarizeGates}=require('../lib/gate-report.cjs');
const snapshot=legacyPipelineSnapshot(),repo=snapshot.root;
const script=path.join(repo,'scripts','verify-release-readiness.mjs');
after(()=>snapshot.dispose());
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-readiness-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const revision=execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim();
 const summary={revision,timestamp:new Date().toISOString(),
  ...summarizeGates(required.map(id=>({id,status:'PASS',name:'local',mode:'local'})))};
 const file=path.join(root,'summary.json');fs.writeFileSync(file,JSON.stringify(summary),{mode:0o600});
 const run=(args=[],env={})=>spawnSync(process.execPath,[script,...args],{cwd:repo,encoding:'utf8',
  env:{...process.env,QA_PRIVATE_LEGACY_OUTPUT_ROOT:root,...env}});
 return {root,file,summary,run};
}
test('readiness writes an exclusive private report and preserves collisions',t=>{
 const {root,run}=fixture(t),out=path.join(root,'readiness.json');
 const first=run(['--out',out]);assert.equal(first.status,0,first.stderr);
 assert.equal(JSON.parse(first.stdout).readiness,'GO');
 assert.equal(fs.statSync(out).mode&0o077,0);
 const bytes=fs.readFileSync(out),collision=run(['--out',out]);
 assert.equal(collision.status,2);assert.match(collision.stderr,/OUTPUT_EXISTS/);
 assert.deepEqual(fs.readFileSync(out),bytes);
});
test('readiness rejects unscoped paths, links and malformed summaries',t=>{
 const {root,file,run}=fixture(t),outside=path.join(path.dirname(root),'other.json');
 assert.equal(run([],{QA_PRIVATE_LEGACY_OUTPUT_ROOT:''}).status,2);
 assert.equal(run(['--out',outside]).status,2);
 assert.equal(run(['--summary',outside]).status,2);
 assert.equal(run(['--out',file]).status,2);
 fs.unlinkSync(file);fs.symlinkSync(path.join(root,'other.json'),file);
 assert.equal(run().status,2);fs.unlinkSync(file);
 fs.writeFileSync(file,'not json',{mode:0o600});
 assert.equal(run().status,2);
});
test('readiness treats stale evidence as incomplete',t=>{
 const {file,summary,run}=fixture(t);
 summary.timestamp='2000-01-01T00:00:00Z';fs.writeFileSync(file,JSON.stringify(summary));
 const result=run();assert.equal(result.status,2,result.stderr);
 assert.equal(JSON.parse(result.stdout).readiness,'INCOMPLETE');
});
test('readiness rejects a changed working tree even when HEAD matches',t=>{
 const {summary,run}=fixture(t),file=path.join(repo,'README.md');
 const original=fs.readFileSync(file);
 try{
  fs.appendFileSync(file,'\nSynthetic uncommitted change\n');
  const result=run();assert.equal(result.status,2,result.stderr);
  assert.equal(JSON.parse(result.stdout).readiness,'INCOMPLETE');
 }finally{fs.writeFileSync(file,original);}
});
