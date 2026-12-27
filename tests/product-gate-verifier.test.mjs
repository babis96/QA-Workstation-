import test from 'node:test';
import assert from 'node:assert/strict';
import {verifySuiteTap,isProductSuitePath} from '../lib/product-gate-verifier.mjs';
const tap='TAP version 13\nok 1 - alpha\nok 2 - beta\n1..2\n# tests 2\n# pass 2\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n# duration_ms 1.0\n';
test('mandatory verifier rejects missing, duplicate, skipped and forged summaries',()=>{
 assert.deepEqual(verifySuiteTap(tap,['alpha','beta']),['alpha','beta']);
 for(const bad of [tap.replace('beta','alpha'),tap.replace('beta','beta # SKIP'),
  tap.replace('ok 2 - beta','not ok 2 - beta'),tap.replace('# pass 2','# pass 1'),
  tap.replace('ok 2 - beta\n','')])assert.throws(()=>verifySuiteTap(bad,['alpha','beta']));
 assert.throws(()=>verifySuiteTap(tap,['alpha','alpha']));
});

test('mandatory verifier rejects missing or misplaced TAP plans and truncated trailers',()=>{
 for(const bad of [tap.replace('1..2\n',''),tap.replace('1..2','1..3'),
  tap.replace('1..2\n','1..2\n1..2\n'),tap.replace('# duration_ms 1.0\n',''),
  tap.slice(0,-1),tap.replace('ok 2 - beta\n1..2','1..2\nok 2 - beta'),
  tap.replace('TAP version 13\n','')])assert.throws(()=>verifySuiteTap(bad,['alpha','beta']));
});

test('mandatory suite paths accept both module formats and reject traversal',()=>{
 for(const name of ['tests/result.test.cjs','scripts/nested/check.test.mjs'])assert.equal(isProductSuitePath(name),true);
 for(const name of ['tests/../secret.test.cjs','tests/./x.test.mjs','/tests/x.test.cjs','other/x.test.mjs','tests/x.js','tests//x.test.cjs',null])assert.equal(isProductSuitePath(name),false);
});
