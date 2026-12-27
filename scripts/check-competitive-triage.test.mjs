import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyFailure} from '../lib/competitive-triage.mjs';
for(const [err,category,severity] of [['PAYMENT-ORDER-COUNT','real_bug','high'],['API-VALUE price','real_bug','medium'],['ECONNREFUSED','environment','medium'],['strict mode violation','test_issue','medium'],['arbitrary failure','unknown','unassessed']])test(err,()=>{const r=classifyFailure({err,status:'unexpected'});assert.equal(r.category,category);assert.equal(r.severity,severity);assert.equal(r.confirmed,false);});
test('flaky overrides assertion hypothesis',()=>assert.equal(classifyFailure({status:'flaky',err:'PAYMENT-ORDER-COUNT'}).category,'flaky'));

import {groupFailures} from '../lib/competitive-triage.mjs';
test('same scoped evidence correlates browsers but not other scopes or errors',()=>{
 const a={scopeKey:'site-a',name:'checkout',project:'chromium',status:'unexpected',error:'API-VALUE price'};
 const g=groupFailures([a,{...a,project:'firefox'},{...a,scopeKey:'site-b'},{...a,error:'API-VALUE stock'}]);
 assert.equal(g.length,3);assert.deepEqual(g[0].projects,['chromium','firefox']);assert.equal(g[0].occurrences,2);assert.equal(g[0].confirmed,false);assert.match(g[0].hint,/approved API contract/);
});
