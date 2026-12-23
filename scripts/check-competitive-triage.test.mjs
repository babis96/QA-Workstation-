import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyFailure} from '../lib/competitive-triage.mjs';
for(const [err,category,severity] of [['PAYMENT-ORDER-COUNT','real_bug','high'],['API-VALUE price','real_bug','medium'],['ECONNREFUSED','environment','medium'],['strict mode violation','test_issue','medium'],['arbitrary failure','unknown','unassessed']])test(err,()=>{const r=classifyFailure({err,status:'unexpected'});assert.equal(r.category,category);assert.equal(r.severity,severity);assert.equal(r.confirmed,false);});
test('flaky overrides assertion hypothesis',()=>assert.equal(classifyFailure({status:'flaky',err:'PAYMENT-ORDER-COUNT'}).category,'flaky'));
