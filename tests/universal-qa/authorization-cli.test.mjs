import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync,spawnSync } from 'node:child_process';
import { mkdtempSync,readFileSync,rmSync,statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
const cli=new URL('../../scripts/uqa-workspace.mjs',import.meta.url).pathname;
test('offline CLI prepares and registers a scoped grant without contacting a target',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-cli-')),file=join(dir,'grant.json');let store;
  try{
    const run=(...args)=>execFileSync(process.execPath,[cli,...args],{encoding:'utf8',stdio:['ignore','pipe','pipe']});
    run('init','--state',dir);
    const args=['prepare-rest','--state',dir,'--tenant','tenant','--project','project','--file',file,
      '--origin','https://api.example.com','--path','/health','--path','/items','--grant','grant-one','--build','b1',
      '--approver','client-owner','--reference','approval-1','--approved-at',String(Date.now()-1000)];
    assert.notEqual(spawnSync(process.execPath,[cli,...args]).status,0);
    run(...args,'--free-verified');
    assert.equal(statSync(file).mode&0o077,0);assert.equal(JSON.parse(readFileSync(file)).grant.paths.length,2);
    run('authorize-rest','--state',dir,'--tenant','tenant','--project','project','--subject','admin','--file',file);
    const key=loadKey(join(dir,'key.bin'));store=openWorkspaceStore({file:join(dir,'workspace.sqlite'),key});
    const owner=issueToken(key,{tenant:'tenant',project:'project',role:'owner',subject:'admin'});
    assert.equal(store.listRestGrants(owner)[0].grant.id,'grant-one');
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
