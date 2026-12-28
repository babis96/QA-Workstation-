import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {compareRevisions,saveRevision,loadRevision} from '../lib/competitive-retest.mjs';
import {checkExportInventory} from '../lib/phase-eh-export-audit.mjs';

test('saved revisions preserve browser identities across comparisons',async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-revisions-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const scope={tenantId:'tenant_a',orderId:'order_a'};
 const rows=entries=>entries.map(([browser,status])=>({caseId:'cart',browser,status}));
 const first=rows([['chromium','failed'],['firefox','passed'],['webkit','failed']]);
 const second=rows([['chromium','passed'],['firefox','failed'],['webkit','failed'],['api','passed']]);
 const digest=saveRevision(root,scope,'first',first);
 assert.equal(saveRevision(root,scope,'first',first),digest);
 saveRevision(root,scope,'second',second);
 const prior=loadRevision(root,scope,'first'),current=loadRevision(root,scope,'second');
 assert.ok(prior.every(r=>typeof r.browser==='string'));
 const comparisons=compareRevisions(prior,current);
 assert.ok(comparisons.every(r=>typeof r.browser==='string'));
 assert.deepEqual(Object.fromEntries(comparisons.map(r=>[r.browser,r.state])),
  {api:'passed',chromium:'fixed',firefox:'new',webkit:'recurring'});
 assert.throws(()=>compareRevisions([...first,first[0]],second),/DUPLICATE_RETEST_CASE/);
});
test('revision storage rejects public roots, unsafe files and replacement',async t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-revision-private-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const scope={tenantId:'tenant_a',orderId:'order_a'},rows=[{caseId:'cart',browser:'chromium',status:'failed'}];
 fs.chmodSync(root,0o755);
 assert.throws(()=>saveRevision(root,scope,'first',rows),/PRIVATE_OUTPUT_DIRECTORY_REQUIRED/);
 fs.chmodSync(root,0o700);
 saveRevision(root,scope,'first',rows);
 assert.throws(()=>saveRevision(root,scope,'first',[{...rows[0],status:'passed'}]),/REVISION_IMMUTABLE/);
 const file=path.join(root,fs.readdirSync(root)[0],'first.json'),alias=path.join(root,'alias.json');
 fs.chmodSync(file,0o644);
 assert.throws(()=>loadRevision(root,scope,'first'),/PRIVATE_ARTIFACT_INVALID/);
 fs.chmodSync(file,0o600);fs.linkSync(file,alias);
 assert.throws(()=>loadRevision(root,scope,'first'),/PRIVATE_ARTIFACT_INVALID/);
 fs.unlinkSync(alias);
 const original=fs.readFileSync(file);
 fs.renameSync(file,file+'.bak');fs.symlinkSync(file+'.bak',file);
 assert.throws(()=>loadRevision(root,scope,'first'),/SYMLINK/);
 fs.unlinkSync(file);fs.renameSync(file+'.bak',file);
 assert.deepEqual(fs.readFileSync(file),original);
 assert.throws(()=>loadRevision(root,{tenantId:'tenant_b',orderId:'order_a'},'first'));
 assert.deepEqual(loadRevision(root,scope,'first'),rows);
});

test('export inventory includes modules whose names end in retest',()=>{
 const rows=checkExportInventory(process.cwd());
 assert.ok(rows.some(row=>row.path==='lib/competitive-retest.mjs'));
 assert.ok(!rows.some(row=>row.path.endsWith('.test.mjs')));
});
