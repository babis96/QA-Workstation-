import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../scripts/qa-browser-capture-diagnose.mjs',import.meta.url));

test('browser diagnostics reject an unknown engine',()=>{
 const run=spawnSync(process.execPath,[script,'unknown'],{encoding:'utf8',timeout:15000});
 assert.equal(run.status,2);
 assert.match(run.stderr,/Usage:/);
 assert.doesNotMatch(run.stdout,/"stage":"complete"/);
});

test('browser diagnostics expose launch failure without reporting completion',t=>{
 const empty=fs.mkdtempSync(path.join(os.tmpdir(),'qa-missing-browser-'));
 t.after(()=>fs.rmSync(empty,{recursive:true,force:true}));
 const env={...process.env,PLAYWRIGHT_BROWSERS_PATH:empty};
 delete env.NODE_TEST_CONTEXT;
 const run=spawnSync(process.execPath,[script,'chromium'],{env,encoding:'utf8',timeout:15000});
 assert.equal(run.status,1);
 assert.match(run.stdout,/"browser":"chromium","stage":"launch"/);
 assert.match(run.stderr,/"browser":"chromium","stage":"error"/);
 assert.doesNotMatch(run.stdout,/"stage":"complete"/);
});
