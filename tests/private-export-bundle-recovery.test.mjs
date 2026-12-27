import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {publishPrivateBundle,recoverPrivateExports} from '../lib/private-export-transaction.mjs';

const moduleUrl=new URL('../lib/private-export-transaction.mjs',import.meta.url).href;
const entries=[['capture.png',Buffer.from('image bytes')],['capture.png.receipt.json',Buffer.from('receipt bytes')]];
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-bundle-crash-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;
}
async function killAt(root,phase){
 const code=`
 import fs from 'node:fs';
 import {publishPrivateBundle} from ${JSON.stringify(moduleUrl)};
 publishPrivateBundle(process.argv[1],[['capture.png',Buffer.from('image bytes')],
  ['capture.png.receipt.json',Buffer.from('receipt bytes')]],{onPhase(p){
  if(p===process.argv[2]){fs.writeSync(1,'READY\\n');Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0);}
 }});
 `;
 const child=spawn(process.execPath,['--input-type=module','-e',code,root,phase],{stdio:['ignore','pipe','pipe']});
 let error='';child.stderr.on('data',b=>error+=b);
 try{
  const result=await Promise.race([once(child.stdout,'data').then(([b])=>String(b)),
   once(child,'exit').then(([code])=>{throw Error('WRITER_EXITED '+code+' '+error);})]);
  assert.match(result,/READY/);
  assert.throws(()=>recoverPrivateExports(root),/PRIVATE_EXPORT_BUSY/);
  const closed=once(child,'close');child.kill('SIGKILL');await closed;
 }finally{if(child.exitCode===null&&child.signalCode===null)child.kill('SIGKILL');}
}
test('bundle recovery rolls back incomplete links and preserves committed files after SIGKILL',{timeout:30000},async t=>{
 for(const phase of ['bundle-directory-created','bundle-intent-synced','bundle-part-synced:0',
  'bundle-part-synced:1','bundle-linked:0','bundle-linked:1','bundle-committed']){
  const root=fixture(t);
  await killAt(root,phase);
  assert.equal(recoverPrivateExports(root),1,phase);
  assert.equal(recoverPrivateExports(root),0,phase);
  assert.deepEqual(fs.readdirSync(root).sort(),phase==='bundle-committed'?entries.map(e=>e[0]).sort():[],phase);
  if(phase==='bundle-committed')for(const [name,bytes] of entries)
   assert.deepEqual(fs.readFileSync(path.join(root,name)),bytes);
  else{
   publishPrivateBundle(root,entries);
   for(const [name,bytes] of entries)assert.deepEqual(fs.readFileSync(path.join(root,name)),bytes);
  }
 }
});
test('bundle rollback preserves a concurrently created or replaced destination',t=>{
 const root=fixture(t),target=path.join(root,entries[0][0]);
 assert.throws(()=>publishPrivateBundle(root,entries,{onPhase(phase){
  if(phase==='bundle-linked:0'){
   fs.unlinkSync(target);fs.writeFileSync(target,'foreign',{mode:0o600,flag:'wx'});
   throw Error('INTERRUPTED');
  }
 }}),/INTERRUPTED/);
 assert.equal(fs.readFileSync(target,'utf8'),'foreign');
 assert.deepEqual(fs.readdirSync(root),[entries[0][0]]);
 assert.throws(()=>publishPrivateBundle(root,entries),/PRIVATE_EXPORT_EXISTS/);
 assert.equal(fs.readFileSync(target,'utf8'),'foreign');
});
test('bundle recovery refuses a substituted committed target without deleting it',async t=>{
 const root=fixture(t),target=path.join(root,entries[0][0]);
 await killAt(root,'bundle-committed');
 fs.unlinkSync(target);fs.writeFileSync(target,'foreign',{mode:0o600,flag:'wx'});
 assert.throws(()=>recoverPrivateExports(root),/RECOVERY_UNSAFE/);
 assert.equal(fs.readFileSync(target,'utf8'),'foreign');
 assert.ok(fs.readdirSync(root).some(n=>n.startsWith('.qa-bundle-v1-')));
});
