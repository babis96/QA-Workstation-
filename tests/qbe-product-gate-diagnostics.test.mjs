import test from 'node:test';
import assert from 'node:assert/strict';
import {firstGateFailure} from '../lib/product-gate-diagnostics.mjs';

test('gate diagnostics keep the first failure instead of its later consequences',()=>{
 const tap=['TAP version 13','# Subtest: original','not ok 1 - original','  ---',
  '  error: original cause','  ...','# Subtest: consequence','not ok 2 - consequence',
  '  ---','  error: cascading error','  ...','1..2'].join('\n');
 const first=firstGateFailure(tap,'');
 assert.match(first,/# Subtest: original/);
 assert.match(first,/error: original cause/);
 assert.doesNotMatch(first,/consequence|cascading error/);
});

test('gate diagnostics remain bounded and report missing TAP',()=>{
 assert.equal(firstGateFailure('', 'engine terminated'),'engine terminated');
 assert.match(firstGateFailure('',''),/No TAP/);
 assert.ok(firstGateFailure('not ok 1 - bad\n  error: '+ 'x'.repeat(20000),'').length<=12000);
 assert.throws(()=>firstGateFailure(null,''),/INVALID_GATE_DIAGNOSTICS/);
});
