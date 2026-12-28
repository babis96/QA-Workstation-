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

test('engagement CLI does not disclose private paths or supplied values',t=>{
 const parent=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'PRIVATE_CANARY_'));
 t.after(()=>fs.rmSync(parent,{recursive:true,force:true}));
 const script=path.join(repo,'scripts/new-engagement.mjs');
 const run=url=>spawnSync(process.execPath,[script,'--client','sample-shop','--env','staging','--url',url],
  {cwd:repo,env:{...process.env,QA_ENG_DIR:parent},encoding:'utf8'});
 const success=run('https://example.invalid');
 assert.equal(success.status,0,success.stderr);
 assert.ok(fs.existsSync(path.join(parent,'sample-shop-staging','pilot.json')));
 assert.doesNotMatch(success.stdout+success.stderr,/PRIVATE_CANARY_|sample-shop|example\.invalid/);
 const invalid=new URL('https://example.invalid');
 invalid.username='PRIVATE_CANARY_USER';invalid.password='PRIVATE_CANARY_PASS';
 const rejected=run(invalid.href);
 assert.equal(rejected.status,1);
 assert.doesNotMatch(rejected.stdout+rejected.stderr,/PRIVATE_CANARY_/);
});

test('failed engagement scaffolding removes only its own incomplete files',t=>{
 const parent=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-onboarding-failure-'));
 t.after(()=>fs.rmSync(parent,{recursive:true,force:true}));
 const original=fs.openSync;
 t.mock.method(fs,'openSync',(file,...args)=>{
  if(typeof file==='string'&&file.endsWith('/pilot.json'))throw Error('SYNTHETIC_WRITE_FAILURE');
  return original(file,...args);
 });
 assert.throws(()=>scaffold({client:'sample-shop',env:'staging',url:'https://example.invalid',dir:parent}),
  /SYNTHETIC_WRITE_FAILURE/);
 assert.deepEqual(fs.readdirSync(parent),[]);
});
