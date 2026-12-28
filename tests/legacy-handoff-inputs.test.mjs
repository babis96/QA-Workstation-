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
const {summarizeGates}=createRequire(import.meta.url)('../lib/gate-report.cjs');
const snapshot=legacyPipelineSnapshot(),repo=snapshot.root;
after(()=>snapshot.dispose());
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-handoff-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const revision=execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim();
 const summary={revision,timestamp:new Date().toISOString(),
  ...summarizeGates(required.map(id=>({id,status:'PASS',name:'local',mode:'local'})))};
 fs.writeFileSync(path.join(root,'summary.json'),JSON.stringify(summary),{mode:0o600});
 const run=(script,args=[],env={})=>spawnSync(process.execPath,[path.join(repo,'scripts',script),...args],
  {cwd:repo,encoding:'utf8',env:{...process.env,QA_PRIVATE_LEGACY_OUTPUT_ROOT:root,...env}});
 return {root,summary,run};
}
test('handoff and evidence use the private readiness and summary',t=>{
 const {root,run}=fixture(t),readiness=path.join(root,'readiness.json');
 const ready=run('verify-release-readiness.mjs',['--out',readiness]);assert.equal(ready.status,0,ready.stderr);
 const handoff=run('build-client-handoff.mjs');assert.equal(handoff.status,0,handoff.stderr);
 assert.equal(JSON.parse(fs.readFileSync(path.join(root,'handoff.json'))).verdict,'GO');
 const report=path.join(root,'evidence.md');
 const evidence=run('build-evidence-report.mjs',['--out',report]);assert.equal(evidence.status,0,evidence.stderr);
 assert.match(fs.readFileSync(report,'utf8'),/Verdict:.*GO/);
 for(const file of [readiness,report,path.join(root,'handoff.json'),path.join(root,'HANDOFF.md')])
  assert.equal(fs.statSync(file).mode&0o077,0);
 const old=fs.readFileSync(report);
 assert.equal(run('build-evidence-report.mjs',['--out',report]).status,2);
 assert.deepEqual(fs.readFileSync(report),old);
 const collision=run('build-client-handoff.mjs');assert.equal(collision.status,2);
});
test('handoff rejects linked inputs and unscoped destinations',t=>{
 const {root,run}=fixture(t),summary=path.join(root,'summary.json'),other=path.join(root,'other.json');
 fs.renameSync(summary,other);fs.symlinkSync(other,summary);
 assert.equal(run('build-evidence-report.mjs',['--out',path.join(root,'evidence.md')]).status,2);
 assert.equal(run('build-client-handoff.mjs').status,2);
 assert.equal(run('build-evidence-report.mjs',['--out',path.join(path.dirname(root),'outside.md')]).status,2);
 assert.equal(run('build-client-handoff.mjs',[],{QA_PRIVATE_LEGACY_OUTPUT_ROOT:''}).status,2);
 assert.equal(fs.existsSync(path.join(root,'evidence.md')),false);
});
test('handoff rejects stale or mismatched readiness even with a valid summary',t=>{
 const {root,run}=fixture(t);
 fs.writeFileSync(path.join(root,'readiness.json'),JSON.stringify({
  readiness:'GO',secretsOk:true,missingFiles:[],summaryHash:'0'.repeat(64)
 }),{mode:0o600});
 const result=run('build-client-handoff.mjs');assert.equal(result.status,2,result.stderr);
 assert.equal(JSON.parse(fs.readFileSync(path.join(root,'handoff.json'))).verdict,'INCOMPLETE');
});
test('real local pipeline preserves skipped gates through readiness and handoff',t=>{
 const {root,run}=fixture(t);
 fs.unlinkSync(path.join(root,'summary.json'));
 const pipeline=run('run-ops-pipeline.mjs',['--out-dir',root]);
 assert.equal(pipeline.status,2,pipeline.stderr+' '+pipeline.stdout);
 const summary=JSON.parse(fs.readFileSync(path.join(root,'summary.json'),'utf8'));
 assert.equal(summary.revision,execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim());
 assert.equal(summary.overallStatus,'INCOMPLETE');
 assert.ok(summary.passed>0&&summary.skipped>0);
 const readiness=run('verify-release-readiness.mjs',['--out',path.join(root,'readiness.json')]);
 assert.equal(readiness.status,2,readiness.stderr);
 const handoff=run('build-client-handoff.mjs');
 assert.equal(handoff.status,2,handoff.stderr);
 assert.equal(JSON.parse(fs.readFileSync(path.join(root,'handoff.json'),'utf8')).verdict,'INCOMPLETE');
});
