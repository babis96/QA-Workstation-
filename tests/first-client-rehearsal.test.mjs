import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {sealRehearsalCheckpoint,verifyRehearsalCheckpoint,runFirstClientRehearsal} from '../lib/first-client-rehearsal.mjs';

test('local rehearsal checkpoints reject modification, wrong source and reordered stages',()=>{
 const key=randomBytes(32),identity={commit:'a'.repeat(40),tree:'b'.repeat(40)};
 const body={version:1,identity,steps:[{id:'intake-and-consent',suites:[]}]};
 const sealed=sealRehearsalCheckpoint(key,body);
 assert.deepEqual(verifyRehearsalCheckpoint(key,sealed,identity),body);
 assert.throws(()=>verifyRehearsalCheckpoint(randomBytes(32),sealed,identity),/CHECKPOINT_INVALID/);
 assert.throws(()=>verifyRehearsalCheckpoint(key,{...sealed,body:{...body,steps:[]}},identity),/CHECKPOINT_INVALID/);
 assert.throws(()=>verifyRehearsalCheckpoint(key,sealed,{...identity,commit:'c'.repeat(40)}),/SOURCE_CHANGED/);
 const reordered=sealRehearsalCheckpoint(key,{...body,steps:[{id:'mandatory-product-gates'}]});
 assert.throws(()=>verifyRehearsalCheckpoint(key,reordered,identity),/SOURCE_CHANGED/);
 assert.throws(()=>sealRehearsalCheckpoint(Buffer.alloc(2),body),/KEY_INVALID/);
});
test('rehearsal refuses a dirty checkout before running any suite',t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-rehearsal-test-'));
 const repo=path.join(dir,'repo'),out=path.join(dir,'private');
 fs.mkdirSync(repo);fs.mkdirSync(out,{mode:0o700});
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const git=(...args)=>execFileSync('git',['-C',repo,...args],{stdio:'pipe'});
 git('init','-q');fs.writeFileSync(path.join(repo,'tracked'),'one');git('add','tracked');
 git('-c','user.name=Test','-c','user.email=test@example.invalid','commit','-qm','initial');
 fs.writeFileSync(path.join(repo,'tracked'),'two');
 assert.throws(()=>runFirstClientRehearsal({root:repo,directory:out}),/CLEAN_CHECKOUT_REQUIRED/);
 assert.deepEqual(fs.readdirSync(out),[]);
});
test('rehearsal rejects relative or worktree output paths',()=>{
 assert.throws(()=>runFirstClientRehearsal({directory:'relative'}),/PRIVATE_DIRECTORY_REQUIRED/);
 assert.throws(()=>runFirstClientRehearsal({directory:process.cwd()}),/GIT_WORKTREE_BLOCKED/);
});
