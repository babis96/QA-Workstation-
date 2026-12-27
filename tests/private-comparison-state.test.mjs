import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {withPrivateComparisonState} from '../lib/private-comparison-state.mjs';
import {readCompletedVisual} from '../lib/private-visual-evidence.mjs';

test('comparison state serializes writers and preserves the previous state on failure',()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-comparison-state-'));
 const file=path.join(root,'ledger.json');
 const change=(title)=>withPrivateComparisonState(file,{write:true},saved=>({
  state:{findings:{...saved.findings,A:{status:'open',title}}},value:title
 }));
 try{
  assert.equal(change('First'),'First');
  const original=fs.readFileSync(file);
  assert.throws(()=>withPrivateComparisonState(file,{write:true},()=>{
   assert.throws(()=>change('Concurrent'),/PRIVATE_ARTIFACT_BUSY/);
   throw Error('WORK_FAILED');
  }),/WORK_FAILED/);
  assert.deepEqual(fs.readFileSync(file),original);
  assert.equal(withPrivateComparisonState(file,{},saved=>({state:saved,value:saved.findings.A.title})),'First');
  assert.equal(fs.statSync(file).mode&0o077,0);
  const link=path.join(root,'linked.json');fs.symlinkSync(file,link);
  assert.throws(()=>withPrivateComparisonState(link,{write:true},saved=>({state:saved})),/SYMLINK/);
  fs.chmodSync(root,0o755);
  assert.throws(()=>change('Public'),/PRIVATE_OUTPUT_DIRECTORY_REQUIRED/);
 }finally{fs.chmodSync(root,0o700);fs.rmSync(root,{recursive:true,force:true});}
});

test('interrupted visual state is never returned as completed evidence',()=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-visual-state-'));
 const dir=path.join(root,'visual-baseline'),cfg={slug:'tenant_a',baseUrl:'http://127.0.0.1/'};
 fs.mkdirSync(dir,{mode:0o700});
 const file=path.join(dir,'capture-state.json');
 try{
  assert.equal(readCompletedVisual(dir,cfg),null);
  fs.writeFileSync(file,JSON.stringify({version:1,status:'RUNNING'}),{mode:0o600});
  assert.equal(readCompletedVisual(dir,cfg),null);
  fs.writeFileSync(file,JSON.stringify({version:1,status:'INCOMPLETE'}));
  assert.equal(readCompletedVisual(dir,cfg),null);
  fs.writeFileSync(file,JSON.stringify({version:1,status:'COMPLETE',slug:'other'}));
  assert.throws(()=>readCompletedVisual(dir,cfg),/SCOPE_MISMATCH/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
