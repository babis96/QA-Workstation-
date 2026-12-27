import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {cleanText,scrub} from '../lib/phase-privacy.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
test('safe URL identities survive repeated privacy scrubbing',()=>{
 const origin='http://127.0.0.1:3210';
 const identity=JSON.stringify(['shop','fixture',origin,'cart']);
 assert.equal(cleanText(identity),identity);
 assert.equal(scrub(scrub({origin,identity})).identity,identity);
 const credentialUrl='https:'+'//user:'+'CANARY@example.invalid/path?secret=CANARY#CANARY';
 assert.doesNotMatch(cleanText(credentialUrl),/CANARY|user:/);
});
function fixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-dashboard-boundary-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const scope={client:'fixture',environment:'local',origin:'http://127.0.0.1',id:'cart',variant:'default'};
 const report={stats:{startTime:'2026-12-27T00:00:00Z',expected:1},suites:[{title:'Fixture · cart',
  specs:[{title:'Cart',tests:[{projectName:'chromium',status:'expected',results:[{status:'passed'}],
   annotations:[{type:'checkout-scope',description:JSON.stringify(scope)}]}]}]}]};
 fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(report),{mode:0o600});
 fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(dir,'dashboard.template.html'));
 const env={...process.env};
 for(const key of Object.keys(env))if(/^(?:QA_|QBE_|GITHUB_)/.test(key))delete env[key];
 const run=(extra={})=>spawnSync(process.execPath,[path.join(root,'dashboard.mjs')],{
  cwd:dir,env:{...env,...extra},encoding:'utf8',timeout:15000});
 return {dir,report,run,env:{QA_REPORT_SITE:'Fixture',QA_SYNTHETIC_DEMO:'1'}};
}
test('unscoped dashboard refuses output before reading results',t=>{
 const f=fixture(t);
 fs.unlinkSync(path.join(f.dir,'results.json'));
 const result=f.run();
 assert.notEqual(result.status,0);assert.match(result.stderr,/DASHBOARD_SITE_REQUIRED/);
 assert.equal(fs.existsSync(path.join(f.dir,'docs')),false);
});
test('dashboard rejects foreign sites, remote synthetic scopes and Git worktrees',t=>{
 const f=fixture(t),file=path.join(f.dir,'results.json');
 assert.match(f.run({...f.env,QA_REPORT_SITE:'Other'}).stderr,/αποκλειστικά/);
 const report=structuredClone(f.report);
 report.suites[0].specs[0].tests[0].annotations[0].description=JSON.stringify({
  client:'fixture',environment:'local',origin:'https://remote.example',id:'cart',variant:'default'});
 fs.writeFileSync(file,JSON.stringify(report));
 assert.match(f.run(f.env).stderr,/PRIVATE_STAGE_REQUIRED/);
 fs.writeFileSync(file,JSON.stringify(f.report));
 fs.mkdirSync(path.join(f.dir,'.git'));
 assert.match(f.run(f.env).stderr,/GIT_WORKTREE_BLOCKED/);
 assert.equal(fs.existsSync(path.join(f.dir,'docs')),false);
});
test('scoped dashboard writes private files and refuses symlinked history',t=>{
 const f=fixture(t),first=f.run(f.env);
 assert.equal(first.status,0,first.stderr);
 const docs=path.join(f.dir,'docs'),history=path.join(docs,'history.json');
 for(const name of ['index.html','history.json'])assert.equal(fs.statSync(path.join(docs,name)).mode&0o777,0o600);
 const target=path.join(f.dir,'outside.json');
 fs.writeFileSync(target,'untouched');fs.unlinkSync(history);fs.symlinkSync(target,history);
 const second=f.run(f.env);
 assert.notEqual(second.status,0);assert.match(second.stderr,/SYMLINK_BLOCKED/);
 assert.equal(fs.readFileSync(target,'utf8'),'untouched');
});
