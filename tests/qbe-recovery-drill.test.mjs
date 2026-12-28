import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import os from 'node:os';
import drill from '../lib/qbe-recovery-drill.cjs';
const cli=fileURLToPath(new URL('../scripts/qbe-recovery-drill.mjs',import.meta.url));
test('WSL evidence requires a Microsoft or WSL kernel',()=>{
 assert.equal(drill.isWslKernel('5.15.153.1-microsoft-standard-WSL2'),true);
 assert.equal(drill.isWslKernel('6.8.0-generic'),false);
 assert.equal(drill.isWslKernel(undefined),false);
});
test('recovery drill requires an explicit mode',async()=>{
 await assert.rejects(drill.runRecoveryDrill(),/DRILL_MODE_REQUIRED/);
 const r=spawnSync(process.execPath,[cli],{encoding:'utf8',timeout:10000});
 assert.equal(r.status,2);assert.match(r.stderr,/Usage:/);
});
test('real SIGKILL, clean shells, online backup and hash-checked restore use isolated synthetic data',()=>{
 const r=spawnSync(process.execPath,[cli,'--local'],{encoding:'utf8',timeout:90000});
 assert.equal(r.status,0,r.stderr||r.error?.message);
 const result=JSON.parse(r.stdout);
 assert.equal(result.scope,'synthetic-linux');
 assert.equal(result.nodeVersion,process.versions.node);
 assert.equal(Object.keys(result.checks).length,8);
 assert.ok(Object.values(result.checks).every(v=>v===true));
 assert.match(result.backupSha256,/^[a-f0-9]{64}$/);
 assert.match(result.restoredSha256,/^[a-f0-9]{64}$/);
 assert.ok(result.restoredSchema>=result.backupSchema);
});
test('a non-WSL Linux host cannot produce WSL evidence',()=>{
 if(drill.isWslKernel(os.release()))return;
 const r=spawnSync(process.execPath,[cli,'--wsl'],{encoding:'utf8',timeout:10000});
 assert.equal(r.status,1);assert.match(r.stderr,/DRILL_WSL_KERNEL_REQUIRED/);
 assert.equal(r.stdout,'');
});
