import {test,expect} from '@playwright/test';
import {compareRevisions,saveRevision,loadRevision} from '../lib/competitive-retest.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const row=(caseId,status,browser='chromium')=>({caseId,status,browser});
test('retest distinguishes fixed recurring new missing and unknown',()=>{
 const old=[row('a','failed'),row('b','failed'),row('c','passed'),row('d','failed'),row('a','failed','firefox')];
 const next=[row('a','passed'),row('b','failed'),row('c','failed'),row('e','failed')];
 const results=compareRevisions(old,next);
 expect(results.map(r=>[r.caseId,r.browser,r.state])).toEqual([['a','chromium','fixed'],['a','firefox','untested'],['b','chromium','recurring'],['c','chromium','new'],['d','chromium','untested'],['e','chromium','unconfirmed-new']]);
 expect(()=>compareRevisions([row('a','passed'),row('a','failed')],[])).toThrow('DUPLICATE_RETEST_CASE');
});
test('revisions survive reload, cannot overwrite and isolate tenant and order',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-retest-')),scope={tenantId:'alpha',orderId:'order-a'};
 try{
 const rows=[row('a','failed')],digest=saveRevision(root,scope,'rev1',rows);
 expect(saveRevision(root,scope,'rev1',rows)).toBe(digest);
 expect(()=>saveRevision(root,scope,'rev1',[row('a','passed')])).toThrow();
 saveRevision(root,scope,'rev2',[row('a','passed')]);
 expect(loadRevision(root,scope,'rev1')).toEqual(rows);
 expect(compareRevisions(loadRevision(root,scope,'rev1'),loadRevision(root,scope,'rev2'))[0].state).toBe('fixed');
 for(const foreign of [{...scope,tenantId:'beta'},{...scope,orderId:'order-b'}])expect(()=>loadRevision(root,foreign,'rev1')).toThrow();
 expect(()=>saveRevision(root,scope,'../escape',rows)).toThrow('INVALID_REVISION');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
