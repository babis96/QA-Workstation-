import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {randomUUID} from 'node:crypto';
import {publishPrivateBytes,recoverPrivateExports} from '../lib/private-export-transaction.mjs';

const moduleUrl=new URL('../lib/private-export-transaction.mjs',import.meta.url).href;
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-export-crash-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;
}
async function stopWriter(root,phase){
 const code=`
 import fs from 'node:fs';
 import {publishPrivateBytes} from ${JSON.stringify(moduleUrl)};
 publishPrivateBytes(process.argv[1],'report.md',Buffer.from('complete report'),{onPhase(p){
  if(p===process.argv[2]){fs.writeSync(1,'READY\\n');Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0);}
 }});
 `;
 const child=spawn(process.execPath,['--input-type=module','-e',code,root,phase],{stdio:['ignore','pipe','pipe']});
 let err='';child.stderr.on('data',b=>err+=b);
 try{
  const result=await Promise.race([
   once(child.stdout,'data').then(([b])=>String(b)),
   once(child,'exit').then(([code])=>{throw Error('WRITER_EXITED '+code+' '+err);}),
  ]);
  assert.match(result,/READY/);
  assert.throws(()=>recoverPrivateExports(root),/PRIVATE_EXPORT_BUSY/);
  const closed=once(child,'close');child.kill('SIGKILL');await closed;
 }finally{if(child.exitCode===null&&child.signalCode===null)child.kill('SIGKILL');}
}
test('private export recovers real SIGKILL at each publication phase',{timeout:30000},async t=>{
 for(const phase of ['directory-created','intent-synced','payload-created','payload-written','payload-synced','linked']){
  const root=fixture(t);
  await stopWriter(root,phase);
  assert.equal(recoverPrivateExports(root),1,phase);
  assert.equal(recoverPrivateExports(root),0,phase);
  if(phase==='linked'){
   assert.deepEqual(fs.readdirSync(root),['report.md']);
   assert.equal(fs.readFileSync(path.join(root,'report.md'),'utf8'),'complete report');
  }else assert.deepEqual(fs.readdirSync(root),[],phase);
  if(phase!=='linked'){
   publishPrivateBytes(root,'report.md',Buffer.from('retry'));
   assert.equal(fs.readFileSync(path.join(root,'report.md'),'utf8'),'retry');
  }
 }
});
test('private export preserves existing destinations and rejects unsafe recovery entries',t=>{
 const root=fixture(t),outside=fixture(t),target=path.join(root,'report.md');
 publishPrivateBytes(root,'report.md',Buffer.from('first'));
 assert.throws(()=>publishPrivateBytes(root,'report.md',Buffer.from('second')),/EEXIST/);
 assert.equal(fs.readFileSync(target,'utf8'),'first');
 assert.deepEqual(fs.readdirSync(root),['report.md']);
 const id=randomUUID(),dir=path.join(root,'.qa-export-v1-'+id);
 fs.mkdirSync(dir,{mode:0o700});
 fs.writeFileSync(path.join(dir,'intent.json'),JSON.stringify({version:1,id,destination:'report.md'}),{mode:0o600});
 const foreign=path.join(outside,'keep');fs.writeFileSync(foreign,'keep',{mode:0o600});
 fs.linkSync(foreign,path.join(dir,'payload'));
 assert.throws(()=>recoverPrivateExports(root),/RECOVERY_UNSAFE/);
 assert.equal(fs.readFileSync(foreign,'utf8'),'keep');
 assert.equal(fs.existsSync(path.join(dir,'payload')),true);
 fs.unlinkSync(path.join(dir,'payload'));fs.symlinkSync(foreign,path.join(dir,'payload'));
 assert.throws(()=>recoverPrivateExports(root),/RECOVERY_UNSAFE/);
 assert.equal(fs.readFileSync(foreign,'utf8'),'keep');
});
test('private export refuses shared roots unsafe names and redirected directories',t=>{
 const root=fixture(t),other=fixture(t),alias=path.join(root,'alias');
 fs.symlinkSync(other,alias);
 assert.throws(()=>publishPrivateBytes(alias,'report.md',Buffer.from('x')),/SYMLINK/);
 assert.throws(()=>publishPrivateBytes(root,'../report.md',Buffer.from('x')),/INVALID/);
 fs.chmodSync(root,0o755);
 assert.throws(()=>publishPrivateBytes(root,'report.md',Buffer.from('x')),/DIRECTORY_INVALID/);
 fs.chmodSync(root,0o700);
});
