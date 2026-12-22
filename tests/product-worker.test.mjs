import {test} from 'node:test';
import assert from 'node:assert/strict';
import {select,run} from '../scripts/product-worker.mjs';
const b={policy:{paid:false,mainWrites:false,customerData:false},tasks:[{id:'CP-001',status:'pending'}]};
test('reject paid policy',()=>assert.throws(()=>select({...b,policy:{...b.policy,paid:true}})));
test('failed gate cannot pass',()=>assert.equal(run(b,()=>1).status,'failed'));
test('unit pass is not full acceptance',()=>assert.equal(run(b,()=>0).status,'unit-gate-pass'));
test('unknown task is not falsely completed',()=>assert.equal(run({...b,tasks:[{id:'CP-009',status:'pending'}]},()=>{throw Error('must not execute')}).status,'implementation-required'));
