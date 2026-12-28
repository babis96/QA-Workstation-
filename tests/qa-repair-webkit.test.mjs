import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const script=fileURLToPath(new URL('../scripts/qa-repair-webkit.sh',import.meta.url));
function fixture(t){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-webkit-repair-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const scripts=path.join(root,'scripts'),bin=path.join(root,'bin');
 fs.mkdirSync(scripts);fs.mkdirSync(bin);
 fs.mkdirSync(path.join(root,'node_modules','playwright'),{recursive:true});
 fs.writeFileSync(path.join(root,'node_modules','playwright','cli.js'),'');
 fs.writeFileSync(path.join(root,'package-lock.json'),'{}');
 fs.copyFileSync(script,path.join(scripts,'qa-repair-webkit.sh'));
 const executable=(file,body)=>fs.writeFileSync(file,'#!/usr/bin/env bash\n'+body+'\n',{mode:0o755});
 executable(path.join(scripts,'qa-node.sh'),'printf "%s\\n" "$QA_FAKE_NODE"');
 executable(path.join(bin,'uname'),'case "$1" in -s) echo Linux;; -r) echo 5.15.0-microsoft-standard-WSL2;; *) exit 2;; esac');
 executable(path.join(bin,'apt-get'),'echo UNEXPECTED_APT >&2; exit 99');
 const node=path.join(bin,'node');
 executable(node,'case "$1" in --input-type=commonjs|--input-type=module) line="$1 -e";; *) line="$*";; esac\n'+
  'printf "%s\\n" "$line" >> "$QA_TEST_LOG"\n'+
  'if [[ -n "$QA_TEST_FAIL" && "$line" == *"$QA_TEST_FAIL"* ]]; then exit 17; fi');
 const log=path.join(root,'commands.log');
 const run=(args,extra={})=>spawnSync('bash',[path.join(scripts,'qa-repair-webkit.sh'),...args],{
  env:{...process.env,PATH:bin+':'+process.env.PATH,QA_FAKE_NODE:node,QA_TEST_LOG:log,...extra},
  encoding:'utf8',timeout:10000});
 const commands=()=>fs.existsSync(log)?fs.readFileSync(log,'utf8').trim().split('\n'):[];
 return {root,bin,run,commands};
}

test('repair requires explicit consent and check mode never installs',t=>{
 const x=fixture(t);
 assert.equal(x.run([]).status,2);assert.equal(x.run(['--yes']).status,2);
 assert.deepEqual(x.commands(),[]);
 assert.equal(x.run(['--check']).status,0);
 const commands=x.commands();
 assert.equal(commands.length,2);
 assert.match(commands[1],/install-deps webkit --dry-run$/);
 assert.ok(commands.every(c=>!c.includes('qa-wsl-evidence')&&!c.includes('install webkit')));
});

test('repair runs pinned system and browser installation before WSL evidence',t=>{
 const x=fixture(t),r=x.run(['--install-system-deps']);
 assert.equal(r.status,0,r.stderr);
 const c=x.commands();
 assert.equal(c.length,5);
 assert.match(c[1],/install-deps webkit$/);
 assert.match(c[2],/install webkit --no-remove$/);
 assert.match(c[3],/--input-type=module -e/);
 assert.match(c[4],/scripts\/qa-wsl-evidence\.mjs --wsl$/);
});

test('failure stops the repair before evidence and non-WSL is rejected',t=>{
 const x=fixture(t);
 const r=x.run(['--install-system-deps'],{QA_TEST_FAIL:'install-deps webkit'});
 assert.equal(r.status,17);assert.equal(x.commands().length,2);
 fs.writeFileSync(path.join(x.bin,'uname'),'#!/usr/bin/env bash\ncase "$1" in -s) echo Linux;; -r) echo generic;; esac\n');
 fs.chmodSync(path.join(x.bin,'uname'),0o755);
 const blocked=x.run(['--install-system-deps']);
 assert.equal(blocked.status,2);assert.match(blocked.stderr,/WSL_REQUIRED/);
 assert.equal(x.commands().length,2);
});

test('missing pinned Playwright is blocked before installation',t=>{
 const x=fixture(t);
 fs.unlinkSync(path.join(x.root,'node_modules','playwright','cli.js'));
 const r=x.run(['--install-system-deps']);
 assert.equal(r.status,2);assert.match(r.stderr,/PINNED_PLAYWRIGHT_REQUIRED/);
 assert.deepEqual(x.commands(),[]);
});
