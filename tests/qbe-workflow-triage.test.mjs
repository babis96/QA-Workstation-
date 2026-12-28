import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../triage.mjs',import.meta.url));

test('demo workflow triage writes only to the selected private directory',t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-demo-triage-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const output=path.join(dir,'private');fs.mkdirSync(output,{mode:0o700});
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify({stats:{expected:1,unexpected:0,flaky:0,skipped:0},suites:[]}),{mode:0o600});
 const env={...process.env,QA_PRIVATE_LEGACY_OUTPUT_ROOT:output};
 delete env.NODE_TEST_CONTEXT;
 const run=spawnSync(process.execPath,[script],{cwd:dir,env,encoding:'utf8',timeout:15000});
 assert.equal(run.status,0,run.stderr);
 assert.equal(fs.existsSync(path.join(dir,'report.md')),false);
 const report=path.join(output,'report.md');
 assert.ok(fs.readFileSync(report,'utf8').includes('Αποτέλεσμα QA'));
 assert.equal(fs.statSync(report).mode&0o077,0);
 const repeat=spawnSync(process.execPath,[script],{cwd:dir,env,encoding:'utf8',timeout:15000});
 assert.notEqual(repeat.status,0);
});
