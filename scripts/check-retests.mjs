import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import windowsPrivate from '../lib/windows-private-path.cjs';
import {decision,required,digest,handoff} from '../lib/pipeline-proof.mjs';
import {summarizeGates} from '../lib/gate-report.cjs';
import {evidenceContext} from '../dashboard/report-evidence.mjs';
import {evaluateDecision} from '../dashboard/decision-policy.mjs';

const tmp=windowsPrivate.makePrivateTempDirectory(path.join(os.tmpdir(),'qa-history-'));
const state=path.join(tmp,'state.json');
const file=path.join(tmp,'result.json');
function run(status,code,event,patch={}){
 const tests=[{projectName:'chromium',status:'expected',results:[{status:'passed'}]}];
 if(status)tests.push({projectName:'webkit',status,results:[{status:status==='expected'?'passed':status}]});
 fs.writeFileSync(file,JSON.stringify({slug:'alpha',environment:'stage',baseUrl:'http://127.0.0.1/',scopeRevision:1,baselineDigest:'a'.repeat(64),buildRevision:status==='unexpected'?'broken':'fixed',suites:[
  {file:'checkout.spec.ts',specs:[{title:'Cart',tests}]}],...patch}),{mode:0o600});
 const r=spawnSync(process.execPath,[fileURLToPath(new URL('./compare-runs.mjs',import.meta.url)),
   '-',file,'--required','checkout.spec.ts','--json','--gate','--state',state,'--write-state'],{encoding:'utf8'});
 assert.equal(r.status,code,r.stderr+r.stdout);
 const out=JSON.parse(r.stdout);
 assert.equal(out.events[0]?.type,event);
 return out;
}
try{
 const first=run('unexpected',1,'new').events[0].id;
 for(const s of ['skipped',null,'flaky','unknown'])run(s,2,'pending-retest');
 for(const patch of [{errors:[{message:'timeout'}]},{buildRevision:'broken'}])
   run('expected',2,'pending-retest',patch);
 for(const patch of [{slug:'other'},{environment:'prod'},{scopeRevision:2}]){
  const original=fs.readFileSync(state);
  fs.writeFileSync(file,JSON.stringify({slug:'alpha',environment:'stage',baseUrl:'http://127.0.0.1/',
   scopeRevision:1,baselineDigest:'a'.repeat(64),buildRevision:'fixed',suites:[],...patch}),{mode:0o600});
  const denied=spawnSync(process.execPath,[fileURLToPath(new URL('./compare-runs.mjs',import.meta.url)),
   '-',file,'--state',state,'--write-state','--gate','--json'],{encoding:'utf8'});
  assert.equal(denied.status,2);assert.equal(denied.stdout,'');assert.deepEqual(fs.readFileSync(state),original);
 }
 assert.equal(run('expected',0,'fixed').fixed[0].id,first);
 const reopened=run('unexpected',1,'reopened');
 assert.equal(reopened.events[0].id,first);
 assert.equal(reopened.new.length,0);
 assert.equal(reopened.reopened.length,1);
 assert.equal(JSON.parse(fs.readFileSync(state)).findings[first].reopened,1);
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
const summary={timestamp:new Date().toISOString(),revision:'test',...summarizeGates(required.map(id=>({id,status:'PASS'})))};
assert.equal(decision(summary,'test'),'GO');
for(const patch of [{revision:'other'},{timestamp:'2020-01-01'},{total:0},{gates:[]},{gates:summary.gates.slice(1)},{passed:500}])
 assert.equal(decision({...summary,...patch},'test'),'INCOMPLETE');
assert.notEqual(handoff(summary,{readiness:'GO',summaryHash:digest({})},true),'GO');
assert.equal(summarizeGates([]).overallStatus,'INCOMPLETE');
const cfg={slug:'a',name:'A',baseUrl:'https://example.invalid',environment:'local',scopeRevision:1,build:'fixed'};
const proof={id:'X',browser:'webkit',path:'/product',method:'GET',scopeHash:'a'.repeat(64)};
let prior={...cfg,client:'A',runId:'one',context:{...cfg,build:'broken'},rows:[{...proof,status:'FAIL'}]};
for(const [rows,code] of [[[],2],[[{...proof,browser:'chromium',status:'PASS'}],2],[[{...proof,status:'PASS'}],0]]){
 const context=evidenceContext(cfg,rows,prior);
 assert.equal(evaluateDecision({context,checks:rows,plannedTotal:1,hasApprovedPlan:true}).code,code);
 prior={...prior,runId:prior.runId+'-next',rows,context};
}
console.log('PASS lifecycle, scope, pending retests, summary rejection and reopening');

import {resolveClientSecret} from '../lib/client-secrets.cjs';
for(const expiresAt of [1700000000000,new Date(1700000000000),'2023-11-14T22:13:20.000Z']){
 const auditLog=[];
 const config={clientId:'alpha',secretName:'fixture',store:{alpha:{fixture:{value:'private-sample',expiresAt}}},auditLog};
 assert.ok(resolveClientSecret({...config,now:1699999999999}).ok);
 assert.equal(resolveClientSecret({...config,now:1700000000000}).code,'SECRET_EXPIRED');
 assert.equal(resolveClientSecret({...config,clientId:'beta',now:1699999999999}).code,'SECRET_UNAVAILABLE');
 assert.ok(!JSON.stringify(auditLog).includes('private-sample'));
}
