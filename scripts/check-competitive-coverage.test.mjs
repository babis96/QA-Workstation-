import test from 'node:test';
import assert from 'node:assert/strict';
import {coverageLedger} from '../lib/competitive-coverage.mjs';
const a={id:'checkout',project:'chromium'}, b={id:'checkout',project:'firefox'}, c={id:'cart',project:'chromium'};
test('duplicates cannot inflate coverage and missing remains visible',()=>{const r=coverageLedger([a,b,c],[{...a,status:'passed'},{...a,status:'passed'},{...b,status:'blocked'}]);assert.deepEqual(r.counts,{passed:1,failed:0,blocked:1,skipped:0,untested:1});assert.equal(r.executedCoverage,1/3);});
test('failure cannot be masked by a pass',()=>{for(const statuses of [['failed','passed'],['passed','failed']])assert.equal(coverageLedger([a],statuses.map(status=>({...a,status}))).counts.failed,1);});
test('reject invalid and out of scope data',()=>{assert.throws(()=>coverageLedger([a,a],[]),/DUPLICATE/);assert.throws(()=>coverageLedger([a],[{...b,status:'passed'}]),/OUT_OF_SCOPE/);assert.throws(()=>coverageLedger([a],[{...a,status:'unknown'}]),/INVALID_STATUS/);});
test('empty scope is not full coverage',()=>assert.equal(coverageLedger([],[]).executedCoverage,null));
test('skipped is not executed',()=>assert.equal(coverageLedger([a],[{...a,status:'skipped'}]).executedCoverage,0));
