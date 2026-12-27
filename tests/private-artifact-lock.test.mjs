import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {acquirePrivateArtifactLock} from '../lib/private-artifact-files.mjs';

test('private kernel lock excludes separate processes and releases on SIGKILL',{timeout:15000},async()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-artifact-lock-'));
 const file=path.join(root,'writer.lock'),url=new URL('../lib/private-artifact-files.mjs',import.meta.url).href;
 const code='import {acquirePrivateArtifactLock as acquire} from '+JSON.stringify(url)+';'+
  'try{const lock=acquire(process.argv[1]);'+
  'if(process.argv[2]==="hold"){process.stdout.write("READY");setInterval(()=>{},1000);}' +
  'else{lock.release();process.stdout.write("ACQUIRED");}}catch(e){process.stdout.write(e.message);}';
 let child,lease;
 const probe=()=>spawnSync(process.execPath,['--input-type=module','-e',code,file],{encoding:'utf8',timeout:5000});
 try{
  lease=acquirePrivateArtifactLock(file);
  assert.throws(()=>acquirePrivateArtifactLock(file),/PRIVATE_ARTIFACT_BUSY/);
  const busy=probe();assert.equal(busy.status,0,busy.stderr);assert.equal(busy.stdout,'PRIVATE_ARTIFACT_BUSY');
  lease.release();lease=null;
  child=spawn(process.execPath,['--input-type=module','-e',code,file,'hold'],{stdio:['ignore','pipe','pipe']});
  const ready=await Promise.race([once(child.stdout,'data'),once(child,'exit').then(()=>{throw Error('WORKER_EXITED');})]);
  assert.match(String(ready[0]),/READY/);
  assert.throws(()=>acquirePrivateArtifactLock(file),/PRIVATE_ARTIFACT_BUSY/);
  const closed=once(child,'close');child.kill('SIGKILL');await closed;child=null;
  lease=acquirePrivateArtifactLock(file);lease.release();lease=null;
  assert.equal(fs.statSync(file).mode&0o077,0);
  const link=path.join(root,'link');fs.symlinkSync(file,link);
  assert.throws(()=>acquirePrivateArtifactLock(link),/SYMLINK/);
 }finally{lease?.release();if(child)child.kill('SIGKILL');fs.rmSync(root,{recursive:true,force:true});}
});
