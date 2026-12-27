import test from 'node:test';
import assert from 'node:assert/strict';
import {evidenceContext} from '../dashboard/report-evidence.mjs';
import {evaluateDecision} from '../dashboard/decision-policy.mjs';

const cfg={slug:'tenant-a',name:'Example',baseUrl:'https://fixture.invalid/',
 environment:'staging',scopeRevision:1,build:'broken'};
const row={id:'CART',status:'FAIL',path:'/cart',method:'GET',scopeHash:'a'.repeat(64),browser:'webkit'};
const initial=()=>({slug:cfg.slug,client:cfg.name,baseUrl:cfg.baseUrl,runId:'first',
 context:{environment:cfg.environment,scopeRevision:cfg.scopeRevision,build:cfg.build},rows:[{...row}]});
function next(prior,changes={},rows=[{...row,status:'PASS'}]){
 const current={...cfg,...changes},context=evidenceContext(current,rows,prior);
 return {context,prior:{slug:current.slug,client:current.name,baseUrl:current.baseUrl,
  runId:prior.runId+'-next',rows,context}};
}
const state=r=>r.context.retests[0].state;
test('a different declared build and identical scoped check are required to close',()=>{
 assert.equal(state(next(initial())), 'Not retested');
 assert.equal(state(next(initial(),{build:'fixed'})), 'Passed on retest');
 for(const change of [{environment:'production'},{scopeRevision:2},{build:''},{environment:''}]){
  assert.equal(state(next(initial(),{build:'fixed',...change})),'Not retested');
 }
 for(const change of [{path:'/other'},{method:'POST'},{browser:'chromium'},{scopeHash:'b'.repeat(64)},
  {scopeHash:undefined},{status:'SKIP'}]){
  assert.equal(state(next(initial(),{build:'fixed'},[{...row,status:'PASS',...change}])),'Not retested');
 }
});
test('unscoped historical failures and duplicate check IDs cannot establish a fix',()=>{
 const prior=initial();delete prior.context;
 assert.equal(state(next(prior,{build:'fixed'})),'Not retested');
 const missing=initial();delete missing.rows[0].scopeHash;
 assert.equal(state(next(missing,{build:'fixed'})),'Not retested');
 const dup=next(initial(),{build:'fixed'},[{...row,status:'PASS'},{...row,status:'PASS'}]);
 assert.equal(state(dup),'Not retested');
 assert.equal(evaluateDecision({checks:dup.prior.rows,context:dup.context,hasApprovedPlan:true,plannedTotal:2}).code,2);
});
test('skipped runs retain the original failure and all failing builds',()=>{
 const a=next(initial(),{build:'second-broken'},[{...row,status:'FAIL'}]);
 assert.equal(state(a),'Still open');
 const b=next(a.prior,{build:'fixed'},[]);
 assert.equal(state(b),'Not retested');
 const c=next(b.prior,{build:'broken'});
 assert.equal(state(c),'Not retested');
 const d=next(c.prior,{build:'second-broken'});
 assert.equal(state(d),'Not retested');
 const e=next(d.prior,{build:'fixed'});
 assert.equal(state(e),'Passed on retest');
 assert.deepEqual(e.context.retests[0].failureBuilds,['broken','second-broken']);
 const f=next(e.prior,{build:'fixed'},[{...row,status:'FAIL'}]);
 assert.equal(state(f),'Reopened');
 assert.equal(state(next(f.prior,{build:'fixed'})),'Not retested');
 assert.equal(state(next(f.prior,{build:'new-fixed'})),'Passed on retest');
});
test('a different tenant never inherits a prior register',()=>{
 assert.equal(next(initial(),{slug:'tenant-b',build:'fixed'}).context.retests,undefined);
 assert.equal(next(initial(),{baseUrl:'https://other.invalid/',build:'fixed'}).context.retests,undefined);
});
test('legacy incomplete registers cannot be upgraded by assuming the latest build',()=>{
 const prior=initial();
 prior.context.retests=[{id:'CART',state:'Not retested',original:{...row}}];
 assert.equal(state(next(prior,{build:'fixed'})),'Not retested');
 const malformed=initial();
 malformed.context.retests=[{id:'CART',state:'Not retested',original:{...row,id:'OTHER'},
  originalContext:{build:'broken',environment:'staging',scopeRevision:1},failureBuilds:['broken']}];
 assert.equal(state(next(malformed,{build:'fixed'})),'Not retested');
});
test('bounded failure history cannot silently discard a failing build',()=>{
 const prior=initial();
 prior.context.retests=[{id:'CART',state:'Still open',original:{...row},
  originalContext:{build:'broken',environment:'staging',scopeRevision:1},
  failureBuilds:Array.from({length:128},(_,i)=>'broken'+i)}];
 const overflow=next(prior,{build:'another-broken'},[{...row,status:'FAIL'}]);
 assert.equal(state(overflow),'Not retested');
 assert.equal(overflow.context.retests[0].historyOverflow,true);
 assert.equal(state(next(overflow.prior,{build:'fixed'})),'Not retested');
});

test('release decisions require a consistent scoped retest and reject reopened findings',async()=>{
 const {evaluateReportContract}=await import('../dashboard/report-contract.mjs');
 const fixed=next(initial(),{build:'fixed'}),opened=next(fixed.prior,{build:'fixed'},[{...row,status:'FAIL'}]);
 const decide=(context,rows=fixed.prior.rows)=>evaluateDecision({checks:rows,context,hasApprovedPlan:true,plannedTotal:rows.length});
 assert.equal(decide(fixed.context).code,0);
 assert.equal(decide(opened.context).code,1);
 assert.equal(decide({retests:[{id:'CART',state:'Reopened'}]}).code,1);
 assert.equal(decide({retests:'invalid'}).code,2);
 for(const mutate of [
  c=>{c.build='broken';},c=>{c.environment='production';},c=>{c.retests[0].failureBuilds=[];},
  c=>{c.retests[0].original.scopeHash='b'.repeat(64);},c=>{c.retests[0].evidence='OTHER';},
  c=>{c.retests[0].historyOverflow=true;},c=>{c.retests.push(c.retests[0]);}
 ]){
  const context=structuredClone(fixed.context);mutate(context);
  assert.equal(decide(context).code,2);
 }
 const report=evaluateReportContract({slug:'tenant-a',clientName:'Example',rows:fixed.prior.rows,
  context:fixed.context,hasApprovedPlan:true,plannedTotal:1});
 assert.equal(report.policyDecision,'GO');
 assert.equal(evaluateReportContract({slug:'tenant-a',clientName:'Example',rows:fixed.prior.rows,
  context:{retests:[{id:'CART',state:'Reopened'}]},hasApprovedPlan:true,plannedTotal:1}).policyDecision,'NO-GO');
});
