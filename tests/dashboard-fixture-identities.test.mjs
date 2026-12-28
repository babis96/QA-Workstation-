import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {prepareDashboardFixture,fixtureFailureIdentities} from './helpers/prepare-dashboard-fixture.mjs';

test('synthetic dashboard identities stay distinct by specification and browser',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-fixture-identity-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const result=()=>({status:'unexpected',projectName:'desktop',annotations:[]});
 const report={suites:[{title:'Fixture · pages',specs:[
  {file:'pages.spec.ts',title:'first',tests:[result(),{...result(),projectName:'mobile'}]},
  {file:'pages.spec.ts',title:'second',tests:[result()]}
 ]}]};
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(report));
 prepareDashboardFixture(dir,'Fixture','http://127.0.0.1:1234');
 const first=fixtureFailureIdentities(dir,'first'),second=fixtureFailureIdentities(dir,'second');
 assert.equal(first.length,2);assert.equal(new Set([...first,...second]).size,3);
 prepareDashboardFixture(dir,'Fixture','http://127.0.0.1:1234');
 assert.deepEqual(fixtureFailureIdentities(dir,'first'),first);
 assert.throws(()=>prepareDashboardFixture(dir,'Fixture','https://example.invalid'),/LOOPBACK/);
});

test('fixture scopes authorize rendering without changing finding identities',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-fixture-render-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const report={stats:{startTime:'2026-12-27T00:00:00Z',unexpected:1},suites:[{
  title:'Fixture · pages',specs:[{file:'pages.spec.ts',title:'broken link',tests:[{
   status:'unexpected',projectName:'desktop',annotations:[],
   results:[{status:'failed',error:{message:'Link mismatch'}}]
  }]}]
 }]};
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(report));
 fs.copyFileSync(fileURLToPath(new URL('../dashboard.template.html',import.meta.url)),path.join(dir,'dashboard.template.html'));
 const env=prepareDashboardFixture(dir,'Fixture','http://127.0.0.1:1234');
 const script=fileURLToPath(new URL('../dashboard.mjs',import.meta.url));
 const run=spawnSync(process.execPath,[script],{cwd:dir,env:{...process.env,...env},encoding:'utf8'});
 assert.equal(run.status,0,run.stderr);
 const history=JSON.parse(fs.readFileSync(path.join(dir,'docs/history.json')));
 assert.deepEqual(history[0].fails,fixtureFailureIdentities(dir,'broken link'));
 assert.deepEqual(history[0].fails,['Fixture · pages › broken link (desktop)']);
 const stored=JSON.parse(fs.readFileSync(path.join(dir,'results.json')));
 assert.equal(stored.suites[0].specs[0].tests[0].annotations[0].type,'fixture-render-scope');
 const denied=spawnSync(process.execPath,[script],{cwd:dir,
  env:{...process.env,...env,QA_SYNTHETIC_DEMO:'0',QA_PRIVATE_RENDER_ROOT:''},encoding:'utf8'});
 assert.notEqual(denied.status,0);
});
