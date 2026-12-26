import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {discoverPlan} from '../lib/phase-eh-discovery.mjs';
import {saveExploratory} from '../lib/competitive-exploratory-store.mjs';
import fixture from '../lib/fixture-result-model.cjs';
import result from '../lib/qa-result-model.cjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const sha=x=>createHash('sha256').update(x).digest('hex');

test('discovery plans remain blocked until an authorized execution supplies evidence',()=>{
 const url='http://127.0.0.1:3210/';
 const plan=discoverPlan(url,[{url,links:[],capabilities:['product','cart']}],[],{product:'Approved product rule'});
 const input={scopeRevision:'a'.repeat(64),plannedCases:['cart'],businessCases:[],
  viewports:[{width:1280,height:720}],results:[],plannerCases:plan.cases};
 const model=fixture.fixtureResultModel(input),rows=model.entries.filter(r=>r.source==='planner');
 assert.equal(rows.length,2);assert.ok(rows.every(r=>r.status==='blocked'&&r.evidenceDigest));
 assert.ok(rows.some(r=>r.reason==='PLANNER_ORACLE_REQUIRED'));
 assert.equal(model.counts.passed,0);assert.equal(result.assertResultModel(model),true);
 assert.throws(()=>fixture.fixtureResultModel({...input,plannerCases:[...plan.cases,plan.cases[0]]}),/INVALID_PLANNER/);
 assert.throws(()=>fixture.fixtureResultModel({...input,plannerCases:[{...plan.cases[0],executionAuthorized:true}]}),/INVALID_PLANNER/);
});

test('private operator records enter the dashboard with scoped unverified evidence',t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-manual-model-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 fs.copyFileSync(path.join(root,'dashboard.template.html'),path.join(dir,'dashboard.template.html'));
 const raw=JSON.stringify({stats:{startTime:'2026-12-26T12:00:00Z',expected:1,unexpected:0,flaky:0,skipped:0},suites:[{title:'shop · cart',specs:[{id:'one',title:'Cart',tests:[{projectName:'chromium',status:'expected',annotations:[],results:[{status:'passed'}]}]}]}]});
 fs.writeFileSync(path.join(dir,'results.json'),raw);
 const scope={tenantId:'shop',orderId:'order_a',runId:sha(raw)},storage=path.join(dir,'records');
 const base={charterId:'navigation',steps:['Open home'],expected:'Search visible',actual:'Search missing'};
 saveExploratory(storage,scope,{...base,status:'failed',impact:'Product hard to find'});
 saveExploratory(storage,{...scope,orderId:'other'},{...base,status:'passed',actual:'Search visible'});
 const env={...process.env};for(const k of Object.keys(env))if(k.startsWith('QA_')||k.startsWith('GITHUB_'))delete env[k];
 Object.assign(env,{QA_REPORT_SITE:'shop',QA_EXPLORATORY_REPORT_ROOT:path.join(dir,'reports'),
  QA_EXPLORATORY_PRIVATE_ROOT:storage,QA_EXPLORATORY_TENANT:scope.tenantId,
  QA_EXPLORATORY_ORDER:scope.orderId,QA_EXPLORATORY_RUN:scope.runId});
 execFileSync(process.execPath,[path.join(root,'dashboard.mjs')],{cwd:dir,env,stdio:'pipe'});
 const names=fs.readdirSync(env.QA_EXPLORATORY_REPORT_ROOT);assert.equal(names.length,1);
 const html=fs.readFileSync(path.join(env.QA_EXPLORATORY_REPORT_ROOT,names[0]),'utf8');
 const data=JSON.parse(/^const D = (.*);$/m.exec(html)[1]),model=data.resultModel;
 assert.equal(result.assertResultView(model,data.coverage),true);
 const manual=model.entries.filter(r=>r.source==='manual');assert.equal(manual.length,4);
 assert.equal(manual.filter(r=>r.status==='untested').length,3);
 const failed=manual.find(r=>r.status==='failed');assert.equal(failed.reason,'OPERATOR_REPORTED_UNVERIFIED');
 assert.match(failed.evidenceDigest,/^[a-f0-9]{64}$/);assert.equal(model.findings[0].origin,'manual');
 assert.equal(model.findings[0].decision,'needs-retest');
 const tampered=structuredClone(model);tampered.entries.find(r=>r.status==='failed').evidenceDigest='0'.repeat(64);
 assert.throws(()=>result.assertResultModel(tampered),/INVALID_QA_RESULT_MODEL/);
});
