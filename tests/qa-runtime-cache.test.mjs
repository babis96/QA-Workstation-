import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createCacheManifest,verifyCacheManifest,cacheInventory,sha} from '../lib/qa-runtime-cache.mjs';
function fixture(fn){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-cache-test-'));
 try{fn(root);}finally{fs.rmSync(root,{recursive:true,force:true});}
}
test('cache verifies pinned bytes and detects file, mode and manifest changes',()=>fixture(root=>{
 fs.mkdirSync(path.join(root,'bin'));
 const file=path.join(root,'bin','tool');fs.writeFileSync(file,'original',{mode:0o700});
 fs.symlinkSync('tool',path.join(root,'bin','alias'));
 const bytes=Buffer.from(JSON.stringify(createCacheManifest(root))+'\n');
 fs.writeFileSync(path.join(root,'manifest.json'),bytes,{mode:0o600});
 const anchor=sha(bytes);
 assert.equal(verifyCacheManifest(root,anchor).status,'INTEGRITY_VERIFIED');
 assert.throws(()=>verifyCacheManifest(root,''),/ANCHOR_REQUIRED/);
 fs.chmodSync(file,0o600);assert.throws(()=>verifyCacheManifest(root,anchor),/MISMATCH/);
 fs.chmodSync(file,0o700);fs.writeFileSync(file,'changed');
 assert.throws(()=>verifyCacheManifest(root,anchor),/MISMATCH/);
 fs.writeFileSync(file,'original');fs.writeFileSync(path.join(root,'manifest.json'),'{}');
 assert.throws(()=>verifyCacheManifest(root,anchor),/HASH_MISMATCH/);
}));
test('cache refuses escaping links and hardlinked files',()=>fixture(root=>{
 fs.symlinkSync('/etc/passwd',path.join(root,'escape'));
 assert.throws(()=>cacheInventory(root),/LINK_INVALID/);
 fs.unlinkSync(path.join(root,'escape'));
 fs.writeFileSync(path.join(root,'a'),'x');fs.linkSync(path.join(root,'a'),path.join(root,'b'));
 assert.throws(()=>cacheInventory(root),/FILE_INVALID/);
}));
test('existing installation lock is never removed by a failed claimant',()=>fixture(root=>{
 const lock=path.join(root,'.test.lock');fs.mkdirSync(lock,{mode:0o700});
 const r=spawnSync(process.execPath,['scripts/qa-runtime-cache.mjs','prepare','--root',root,'--name','test','--browser-source',root],{encoding:'utf8'});
 assert.equal(r.status,2);assert.equal(fs.existsSync(lock),true);
}));
