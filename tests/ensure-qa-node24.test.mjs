import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../scripts/ensure-qa-node24.sh',import.meta.url));
function fixture(t){
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'qa-install-'));
 t.after(()=>fs.rmSync(home,{recursive:true,force:true}));
 const tools=path.join(home,'tools');fs.mkdirSync(tools);
 return {home,tools,env:{...process.env,HOME:home,PATH:tools+':/usr/bin:/bin'}};
}
function executable(file,text){fs.writeFileSync(file,text,{mode:0o755});}
function run(env){return spawnSync('/usr/bin/bash',[script],{env,encoding:'utf8',timeout:15000});}
test('an existing Node 24 is reused without downloading or changing it',t=>{
 const {home,tools,env}=fixture(t);
 const bin=path.join(home,'.local','opt','existing','bin');fs.mkdirSync(bin,{recursive:true});
 executable(path.join(bin,'node'),'#!/bin/sh\necho v24.1.0\n');
 executable(path.join(tools,'curl'),'#!/bin/sh\nexit 99\n');
 const r=run(env);assert.equal(r.status,0,r.stderr);assert.equal(r.stdout.trim(),path.join(bin,'node'));
 assert.equal(fs.existsSync(path.join(home,'.local','opt','.qa-node24-install.lock')),false);
});
test('failed download leaves no installation or temporary archive',t=>{
 const {home,tools,env}=fixture(t);
 executable(path.join(tools,'curl'),'#!/bin/sh\nexit 22\n');
 const r=run(env);assert.notEqual(r.status,0);assert.equal(r.stdout,'');
 const entries=fs.readdirSync(path.join(home,'.local','opt'));
 assert.deepEqual(entries,['.qa-node24-install.lock']);
});
test('a tampered archive is rejected before extraction',t=>{
 const {home,tools,env}=fixture(t);
 executable(path.join(tools,'curl'),'#!/bin/sh\nwhile [ "$#" -gt 0 ]; do if [ "$1" = "--output" ]; then printf bad > "$2"; exit 0; fi; shift; done\nexit 1\n');
 const r=run(env);assert.notEqual(r.status,0);assert.match(r.stderr,/checksum mismatch/);
 assert.deepEqual(fs.readdirSync(path.join(home,'.local','opt')),['.qa-node24-install.lock']);
});
