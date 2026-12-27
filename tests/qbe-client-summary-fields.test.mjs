import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {archiveRun} from '../dashboard/report-evidence.mjs';
import {withPrivateClientReports} from '../lib/private-client-reports.mjs';
import {assertClientSummaryFields} from '../lib/client-summary-fields.mjs';
import {loadReport} from '../dashboard/report-view.mjs';

const cfg={slug:'tenant_a',name:'Fixture',baseUrl:'http://127.0.0.1:1234/'};
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
function fixture(t){
 const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-summary-fields-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const dir=path.join(root,cfg.slug);fs.mkdirSync(dir,{mode:0o700});
 const config=path.join(dir,'client-config.json');
 fs.writeFileSync(config,JSON.stringify(cfg),{mode:0o600});
 return {root,dir,config};
}
function summary(runId=randomUUID()){
 return {runId,slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,
  timestamp:'2026-12-27T12:00:00Z',rows:[{id:'CART',status:'PASS',level:'HEALTHY',
   money:{expectedCents:100,uiCents:100,apiCents:100,orderCents:100,currency:'EUR'}}],
  context:{build:'fixed',environment:'local',scopeRevision:1,
   retests:[{id:'CART',state:'Passed on retest',original:{id:'CART',status:'FAIL',path:'/cart'},
    originalContext:{build:'broken',environment:'local',scopeRevision:1},failureBuilds:['broken']}]},
  hasApprovedPlan:true,plannedTotal:1,requiredIds:['CART'],decision:'GO'};
}
test('client archives reject unknown fields at every supported nesting level',t=>{
 const {dir}=fixture(t),clean=summary();
 assert.equal(assertClientSummaryFields(clean),true);
 const edits=[
  s=>s.extra='CANARY_UNCLASSIFIED',
  s=>s.rows[0].noteFromUnknownSource='CANARY_UNCLASSIFIED',
  s=>s.rows[0].money.hidden='CANARY_UNCLASSIFIED',
  s=>s.context.extra='CANARY_UNCLASSIFIED',
  s=>s.context.retests[0].original.hidden='CANARY_UNCLASSIFIED',
  s=>s.context.retests[0].originalContext.hidden='CANARY_UNCLASSIFIED',
  s=>s.visualComparison={baseline:{hidden:'CANARY_UNCLASSIFIED'},candidate:{},comparison:{}}
 ];
 for(const edit of edits){
  const copy=structuredClone(clean);edit(copy);
  assert.throws(()=>archiveRun(dir,copy),/PRIVACY_REVIEW_REQUIRED UNKNOWN_FIELD/);
  assert.equal(fs.existsSync(path.join(dir,'runs')),false);
 }
 archiveRun(dir,clean);
 assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir,'runs',clean.runId+'.json'))),clean);
});
test('client publication rejects unknown fields before replacing a prior report',async t=>{
 const {dir,config}=fixture(t),reports=path.join(dir,'reports');
 const publish=extra=>withPrivateClientReports(config,cfg,{scope},async({runId,publish})=>{
  const data=summary(runId);if(extra)data.rows[0].extra=extra;
  publish(data,'# Fixture');
 });
 await publish();const original=fs.readFileSync(path.join(reports,'client-summary.json'));
 await assert.rejects(publish('CANARY_UNCLASSIFIED'),/PRIVACY_REVIEW_REQUIRED UNKNOWN_FIELD/);
 assert.deepEqual(fs.readFileSync(path.join(reports,'client-summary.json')),original);
 assert.equal(JSON.parse(fs.readFileSync(path.join(reports,'audit-state.json'))).status,'INCOMPLETE');
});
test('private dashboard rejects unknown fields in a completed stored report',async t=>{
 const {root,dir,config}=fixture(t);
 await withPrivateClientReports(config,cfg,{scope},async({runId,publish})=>publish(summary(runId),'# Fixture'));
 assert.ok(loadReport(root,cfg.slug,{privateOnly:true}));
 const file=path.join(dir,'reports','client-summary.json');
 const data=JSON.parse(fs.readFileSync(file));data.rows[0].extra='CANARY_UNCLASSIFIED';
 fs.writeFileSync(file,JSON.stringify(data));
 assert.equal(loadReport(root,cfg.slug,{privateOnly:true}),null);
});

test('legacy client checks use the same closed field review',()=>{
 const s=summary();s.checks=s.rows;delete s.rows;
 assert.equal(assertClientSummaryFields(s),true);
 assert.throws(()=>assertClientSummaryFields({...s,rows:s.checks}),/UNKNOWN_FIELD/);
 s.checks[0].extra='CANARY_UNCLASSIFIED';
 assert.throws(()=>assertClientSummaryFields(s),/UNKNOWN_FIELD/);
});
