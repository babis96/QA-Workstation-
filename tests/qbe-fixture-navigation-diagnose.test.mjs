import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../scripts/qa-fixture-navigation-diagnose.mjs',import.meta.url));

test('navigation diagnostic rejects unknown engines',()=>{
 const run=spawnSync(process.execPath,[script,'unknown'],{encoding:'utf8',timeout:15000});
 assert.equal(run.status,2);
 assert.match(run.stderr,/Usage:/);
 assert.doesNotMatch(run.stdout,/"stage":"complete"/);
});

test('navigation diagnostic reports missing Firefox and cleans up',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-missing-firefox-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const env={...process.env,PLAYWRIGHT_BROWSERS_PATH:dir};
 delete env.NODE_TEST_CONTEXT;
 const run=spawnSync(process.execPath,[script,'firefox'],{env,encoding:'utf8',timeout:15000});
 assert.equal(run.status,1);
 assert.match(run.stdout,/"engine":"firefox","stage":"launch"/);
 assert.match(run.stderr,/"engine":"firefox","stage":"error"/);
 assert.doesNotMatch(run.stdout,/"stage":"complete"/);
});

// Hosted CI installs all three pinned browsers. A local host without them can
// still run the negative cases, while CI exercises the actual guarded path.
if(process.env.CI==='true')for(const engine of ['chromium','firefox','webkit']){
 test('navigation diagnostic uses the reserved '+engine+' browser on loopback',{timeout:150000},()=>{
  const env={...process.env};delete env.NODE_TEST_CONTEXT;
  const run=spawnSync(process.execPath,[script,engine],{env,encoding:'utf8',timeout:140000});
  assert.equal(run.status,0,run.stdout+'\n'+run.stderr);
  assert.match(run.stdout,/"stage":"navigation-complete"/);
  assert.match(run.stdout,/"stage":"complete"/);
 });
}
