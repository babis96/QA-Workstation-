import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {scaffold} from '../scripts/new-engagement.mjs';
const repo=fileURLToPath(new URL('../',import.meta.url));
test('engagement scaffolding requires a private root and preserves existing orders',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-onboarding-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const args={client:'sample-shop',env:'staging',url:'https://example.invalid'};
 assert.throws(()=>scaffold({...args,dir:repo}));
 assert.throws(()=>scaffold({...args,dir:'relative'}));
 const dir=scaffold({...args,dir:root}),file=path.join(dir,'sites.json'),original=fs.readFileSync(file);
 assert.equal(fs.statSync(dir).mode&0o077,0);
 assert.throws(()=>scaffold({...args,dir:root}));
 assert.deepEqual(fs.readFileSync(file),original);
 const link=path.join(root,'linked');fs.symlinkSync(root,link,'dir');
 assert.throws(()=>scaffold({...args,client:'other-shop',dir:link}));
});
test('pilot listing rejects missing or unscoped private roots',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-pilot-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const script=path.join(repo,'scripts','pilot-run.mjs');
 const run=env=>spawnSync(process.execPath,[script,root,'--list'],{
  cwd:root,env:{...process.env,CI:'',GITHUB_ACTIONS:'',...env},encoding:'utf8'});
 assert.equal(run({QA_ENG_DIR:''}).status,2);
 assert.equal(run({QA_ENG_DIR:root}).status,2);
 assert.equal(run({QA_ENG_DIR:repo}).status,2);
});
