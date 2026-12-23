import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {saveExploratory,loadExploratory} from '../lib/competitive-exploratory-store.mjs';

const scope={tenantId:'tenant-a',orderId:'order-a',runId:'run-a'};
const record={charterId:'navigation',status:'failed',steps:['Open homepage'],expected:'Visible navigation',actual:'Navigation missing',impact:'Cannot find products'};
test.describe('TB-016 exploratory persistence',()=>{
 let root;
 test.beforeEach(()=>{root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-exploratory-'));});
 test.afterEach(()=>fs.rmSync(root,{recursive:true,force:true}));
 test('append-only persistence preserves operator provenance',()=>{
  const a=saveExploratory(root,scope,record);
  const b=saveExploratory(root,scope,record);
  expect(a).not.toBe(b);
  const rows=loadExploratory(root,scope);
  expect(rows).toHaveLength(2);
  expect(rows.map(r=>r.id).sort()).toEqual([a,b].sort());
  expect(rows[0]).toMatchObject({...record,source:'operator-reported',independentlyVerified:false,executionAuthorized:false});
 });
 test('isolates tenant, order and run independently',()=>{
  saveExploratory(root,scope,record);
  for(const key of Object.keys(scope))expect(loadExploratory(root,{...scope,[key]:'different'})).toEqual([]);
 });
 test('rejects invalid scope and invalid records',()=>{
  expect(()=>saveExploratory(root,{...scope,tenantId:''},record)).toThrow('INVALID_EXPLORATORY_SCOPE');
  expect(()=>saveExploratory(root,scope,{...record,steps:[]})).toThrow('INVALID_EXPLORATORY_RECORD');
  expect(()=>saveExploratory(root,scope,{...record,impact:''})).toThrow('INVALID_OPERATOR_TEXT');
  expect(loadExploratory(root,scope)).toEqual([]);
 });
 test('rejects Git worktree storage',()=>{
  fs.mkdirSync(path.join(root,'.git'));
  expect(()=>saveExploratory(root,scope,record)).toThrow('QBE_PRIVATE_GIT_WORKTREE_BLOCKED');
 });
 test('rejects tampered scope metadata',()=>{
  const id=saveExploratory(root,scope,record);
  const dir=path.join(root,fs.readdirSync(root)[0]);
  const file=path.join(dir,id+'.json');
  const row=JSON.parse(fs.readFileSync(file,'utf8'));
  row.scopeKey='tampered';
  fs.writeFileSync(file,JSON.stringify(row));
  expect(()=>loadExploratory(root,scope)).toThrow('EXPLORATORY_SCOPE_MISMATCH');
 });
});
