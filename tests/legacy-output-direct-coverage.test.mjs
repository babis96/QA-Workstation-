import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync,execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {required} from '../lib/pipeline-proof.mjs';
import {legacyCoverageDirectory} from './helpers/run-legacy-fixture.mjs';

const root=fs.realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const {summarizeGates}=createRequire(import.meta.url)('../lib/gate-report.cjs');

test('direct private handoff and evidence retain the reviewed source',t=>{
 const out=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-direct-output-'));
 t.after(()=>fs.rmSync(out,{recursive:true,force:true}));
 const revision=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
 const summary={revision,timestamp:new Date().toISOString(),
  ...summarizeGates(required.map(id=>({id,status:'PASS',name:'local',mode:'local'})))};
 fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(summary),{mode:0o600});
 const env={PATH:process.env.PATH,HOME:process.env.HOME,QA_PRIVATE_LEGACY_OUTPUT_ROOT:out};
 const coverage=legacyCoverageDirectory(process.env.NODE_V8_COVERAGE);
 if(coverage)env.NODE_V8_COVERAGE=coverage;
 const run=(script,args=[])=>spawnSync(process.execPath,[path.join(root,'scripts',script),...args],
  {cwd:root,encoding:'utf8',env,timeout:180000});
 const ready=run('verify-release-readiness.mjs',['--out',path.join(out,'readiness.json')]);
 assert.equal(ready.status,0,ready.stderr+' '+ready.stdout);
 const handoff=run('build-client-handoff.mjs');
 assert.equal(handoff.status,0,handoff.stderr+' '+handoff.stdout);
 assert.equal(JSON.parse(fs.readFileSync(path.join(out,'handoff.json'),'utf8')).verdict,'GO');
 const report=path.join(out,'evidence.md'),evidence=run('build-evidence-report.mjs',['--out',report]);
 assert.equal(evidence.status,0,evidence.stderr+' '+evidence.stdout);
 assert.match(fs.readFileSync(report,'utf8'),/Verdict:.*GO/);
 for(const file of ['readiness.json','handoff.json','HANDOFF.md','evidence.md'])
  assert.equal(fs.statSync(path.join(out,file)).mode&0o077,0);
 const old=fs.readFileSync(report);
 assert.equal(run('build-evidence-report.mjs',['--out',report]).status,2);
 assert.deepEqual(fs.readFileSync(report),old);
 assert.equal(run('build-client-handoff.mjs').status,2);
});
