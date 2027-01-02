import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../scripts/qa-ci-setup.sh',import.meta.url));
test('CI setup bounds each install stage and propagates failures',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-setup-mock-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const log=path.join(dir,'calls'),timeout=path.join(dir,'timeout');
 fs.writeFileSync(timeout,'#!/bin/sh\nprintf "%s\\n" "$*" >> "$MOCK_LOG"\n[ -z "$MOCK_FAIL" ]\n',{mode:0o700});
 const env={...process.env,PATH:dir+path.delimiter+process.env.PATH,MOCK_LOG:log};
 function run(args,extra={}){return spawnSync('bash',[script,...args],{env:{...env,...extra},encoding:'utf8'});}
 for(const stage of ['npm','system','browsers'])assert.equal(run([stage]).status,0);
 const calls=fs.readFileSync(log,'utf8').trim().split('\n');
 assert.equal(calls.length,5);
 assert.match(calls[0],/360 npm ci/);
 assert.match(calls[1],/600 bash scripts\/qa-pdf-parser-setup.sh/);
 assert.match(calls[2],/1800 .*playwright install-deps chromium firefox webkit/);
 assert.match(calls[3],/300 sudo apt-get .*poppler-utils fonts-noto-core/);
 assert.match(calls[4],/600 .*playwright install --no-progress chromium firefox webkit/);
 assert.equal(run(['system'],{MOCK_FAIL:'1'}).status,1);
 assert.equal(run(['invalid']).status,2);assert.equal(run([]).status,2);
});
