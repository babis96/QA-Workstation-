import test from 'node:test';
import assert from 'node:assert/strict';
import {safeGateFailure} from '../lib/product-gate-diagnostics.mjs';
test('gate diagnostics expose only pinned names and fixed categories',()=>{
 const tap="# Subtest: H-03 scoped browser\nnot ok 3 - H-03 scoped browser\n  ---\n  error: |-\n    Expected values to be strictly equal: private@example.org\n  code: 'ERR_ASSERTION'\n  ...\nnot ok 4 - untrusted secret\n  error: secret\n  ...\n";
 const result=safeGateFailure(tap,'token=private',['H-03 scoped browser']);
 assert.deepEqual(result,[{name:'H-03 scoped browser',signals:['ASSERTION']}]);
 assert.doesNotMatch(JSON.stringify(result),/private|secret|token|untrusted/);
 assert.deepEqual(safeGateFailure('','TimeoutError: private',[]),[{name:'RUNNER',signals:['TIMEOUT']}]);
});
