import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {runCertification,verifyCertification} from '../lib/phase-eh-gates.mjs';

function fixture(t,source){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-gate-boundary-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const file=path.join(root,'example.test.mjs');
 fs.writeFileSync(file,source,{mode:0o600});
 return {root,output:path.join(root,'out'),args:{root,directory:path.join(root,'out'),
  files:['example.test.mjs'],required:['E-01']}};
}
test('certification logs and receipts require private exclusive storage',t=>{
 const {root,output,args}=fixture(t,"import test from 'node:test';test('E-01 safe',()=>{});");
 const shared=path.join(root,'shared');fs.mkdirSync(shared,{mode:0o755});fs.chmodSync(shared,0o755);
 assert.throws(()=>runCertification({...args,directory:path.join(shared,'out')}));
 const alias=path.join(root,'alias');fs.symlinkSync(shared,alias,'dir');
 assert.throws(()=>runCertification({...args,directory:path.join(alias,'out')}));fs.unlinkSync(alias);
 runCertification(args);
 assert.deepEqual(verifyCertification(output,root,['E-01']).ids,['E-01']);
 assert.throws(()=>runCertification(args),/DIRECTORY_NOT_EMPTY/);
 for(const name of fs.readdirSync(output))assert.equal(fs.statSync(path.join(output,name)).mode&0o077,0);
});
test('a successful test that prints private data cannot persist raw logs',t=>{
 const {output,args}=fixture(t,"import test from 'node:test';test('E-01 secret output',()=>console.log('password=CANARY_PRIVATE'));");
 assert.throws(()=>runCertification(args),/PRIVACY/);
 assert.deepEqual(fs.readdirSync(output),[]);
});
