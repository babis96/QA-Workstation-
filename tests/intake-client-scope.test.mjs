import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const script=fileURLToPath(new URL('../scripts/intake-client.mjs',import.meta.url));
test('intake validates scope and writes only the selected private directory',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-intake-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const destination=path.join(root,'engagements');
 const run=(...args)=>spawnSync(process.execPath,[script,'--non-interactive',...args],{
  cwd:root,env:{...process.env,QA_ENG_DIR:destination,NODE_NO_WARNINGS:'1'},encoding:'utf8'});
 for(const args of [
  ['--slug','../escape'],['--slug','safe','--base-url','https:'+'//user:pass@example.invalid'],
  ['--slug','safe','--product','//other.invalid/path'],
  ['--slug','safe','--name','qa.canary@example.invalid']
 ]){
  assert.notEqual(run(...args).status,0);
  assert.equal(fs.existsSync(path.join(destination,'safe','client-config.json')),false);
 }
 const ok=run('--slug','safe','--name','Synthetic shop','--base-url','https://example.invalid');
 assert.equal(ok.status,0,ok.stderr);
 const file=path.join(destination,'safe','client-config.json'),cfg=JSON.parse(fs.readFileSync(file,'utf8'));
 assert.equal(cfg.slug,'safe');assert.equal(cfg.mode,'readonly');
 if(process.platform!=='win32')assert.equal(fs.statSync(file).mode&0o777,0o600);
 const original=fs.readFileSync(file);
 assert.notEqual(run('--slug','safe','--name','Changed shop','--base-url','https://example.invalid').status,0);
 assert.deepEqual(fs.readFileSync(file),original);
 const missing=spawnSync(process.execPath,[script,'--non-interactive','--slug','safe'],{
  cwd:root,env:{...process.env,QA_ENG_DIR:''},encoding:'utf8'});
 assert.notEqual(missing.status,0);
 const outside=path.join(root,'outside');fs.mkdirSync(outside);
 fs.symlinkSync(outside,path.join(destination,'redirect'),'dir');
 assert.notEqual(run('--slug','redirect').status,0);
 assert.equal(fs.existsSync(path.join(outside,'client-config.json')),false);
});
