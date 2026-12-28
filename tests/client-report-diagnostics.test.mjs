import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {prepareDashboardFixture} from './helpers/prepare-dashboard-fixture.mjs';
const repo=fileURLToPath(new URL('../',import.meta.url));
test('client export returns bounded distinct codes for foreign manual source and run',t=>{
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-report-diagnostics-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const report={stats:{startTime:'2026-12-27T00:00:00Z',unexpected:1},suites:[{
  title:'Fixture · pages',specs:[{file:'pages.spec.ts',title:'broken link',tests:[{
   status:'unexpected',projectName:'desktop',annotations:[],
   results:[{status:'failed',error:{message:'Link mismatch'}}]
  }]}]
 }]};
 fs.copyFileSync(path.join(repo,'dashboard.template.html'),path.join(root,'dashboard.template.html'));
 const results=path.join(root,'results.json');
 fs.writeFileSync(results,JSON.stringify(report),{mode:0o600});
 const env={...process.env,...prepareDashboardFixture(root,'Fixture'),QA_SYNTHETIC_DEMO:'1'};
 const run=spawnSync(process.execPath,[path.join(repo,'dashboard.mjs')],{cwd:root,env,encoding:'utf8'});
 assert.equal(run.status,0,run.stderr);
 const runKey=createHash('sha256').update(fs.readFileSync(results)).digest('hex');
 const bug={tenantId:'fixture',orderId:'fixture-order',runId:'fixture-run',title:'Title',
  steps:'Steps',expected:'Expected',actual:'Actual',impact:'Impact',source:'unknown-private-source'};
 const notes=path.join(root,'notes.json');
 for(const [payload,code] of [
  [{version:1,site:'Fixture',run:runKey,bugs:[bug]},'MANUAL_SOURCE_MISMATCH'],
  [{version:1,site:'Fixture',run:'foreign-private-run',bugs:[bug]},'MANUAL_SCOPE_MISMATCH'],
  [{version:1,site:'Fixture',run:runKey,bugs:[{...bug,tenantId:'foreign-private-tenant'}]},'EVIDENCE_SCOPE_MISMATCH']
 ]){
  fs.writeFileSync(notes,JSON.stringify(payload),{mode:0o600});
  const result=spawnSync(process.execPath,[path.join(repo,'scripts/client-report.mjs'),results,'Fixture',path.join(root,'output'),notes],
   {cwd:root,env,encoding:'utf8',timeout:20000});
  assert.equal(result.status,1,result.stderr||result.error?.message);
  assert.match(result.stderr,new RegExp(code));
  assert.doesNotMatch(result.stderr,/unknown-private-source|foreign-private|qa-report-diagnostics/);
  assert.equal(fs.existsSync(path.join(root,'output.pending')),false);
 }
});
