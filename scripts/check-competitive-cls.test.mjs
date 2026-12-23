import test from 'node:test';
import assert from 'node:assert/strict';
import {createClsAccumulator} from '../lib/competitive-performance.mjs';
const e=(startTime,value,hadRecentInput=false)=>({startTime,value,hadRecentInput});
test('CLS uses maximum session not lifetime sum across batches',()=>{const a=createClsAccumulator();assert.equal(a([e(0,.125),e(999,.125)]),.25);assert.equal(a([e(1999,.125)]),.25);assert.equal(a([e(2000,.25)]),.375);});
test('CLS resets at five seconds even with short gaps',()=>{const a=createClsAccumulator();assert.equal(a([0,900,1800,2700,3600,4500,5000].map(t=>e(t,.125))),.75);});
test('recent input does not contribute or bridge sessions',()=>{const a=createClsAccumulator();assert.equal(a([e(0,.25),e(900,1,true),e(1500,.125)]),.25);assert.equal(a([]),.25);});
test('CLS state isolated across navigations',()=>{const a=createClsAccumulator();a([e(0,.5)]);assert.equal(createClsAccumulator()([]),0);});
