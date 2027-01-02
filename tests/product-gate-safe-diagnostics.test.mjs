import test from 'node:test';
import assert from 'node:assert/strict';
import {safeGateFailure} from '../lib/product-gate-diagnostics.mjs';
test('gate diagnostics expose only pinned names and fixed categories',()=>{
 const tap="# Subtest: H-03 scoped browser\nnot ok 3 - H-03 scoped browser\n  ---\n  error: |-\n    Expected values to be strictly equal: private@example.org\n  code: 'ERR_ASSERTION'\n  ...\nnot ok 4 - untrusted secret\n  error: secret\n  ...\n";
 const result=safeGateFailure(tap,'token=private',['H-03 scoped browser']);
 assert.deepEqual(result,[{name:'H-03 scoped browser',signals:['ASSERTION'],codes:['ERR_ASSERTION']}]);
 assert.doesNotMatch(JSON.stringify(result),/private|secret|token|untrusted/);
 assert.deepEqual(safeGateFailure('','TimeoutError: private',[]),[{name:'RUNNER',signals:['TIMEOUT']}]);
});
test('gate diagnostics allow only fixed source locations and error codes',()=>{
 const tap="not ok 5 - H-05 package\n  ---\n  error: SECRET SIGNATURE_INVALID FINDING_REVIEW_SIGNATURE_INVALID\n"+
  "  stack: |-\n    at fn (file:///private/runner/tests/phase-eh-browser.test.mjs:235:9)\n"+
  "    at fn (file:///private/runner/lib/unknown.mjs:12:3)\n  ...";
 const result=safeGateFailure(tap,'',['H-05 package']);
 assert.deepEqual(result[0].locations,['tests/phase-eh-browser.test.mjs:235:9']);
 assert.deepEqual(result[0].codes,['FINDING_REVIEW_SIGNATURE_INVALID']);
 assert.doesNotMatch(JSON.stringify(result),/SECRET|private|unknown|runner/);
});

test('gate diagnostics classify PDF privacy failures without exposing document data',()=>{
 const tap="not ok 7 - H-07 package\n  ---\n  error: CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED PDF_JAVASCRIPT private@example.org\n"+
  "  stack: |-\n    at fn (file:///private/runner/lib/client-pdf-structure.mjs:5:25)\n  ...";
 const result=safeGateFailure(tap,'',['H-07 package']);
 assert.deepEqual(result[0].codes,['CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED','PDF_JAVASCRIPT']);
 assert.deepEqual(result[0].locations,['lib/client-pdf-structure.mjs:5:25']);
 assert.doesNotMatch(JSON.stringify(result),/private@|runner/);
});
