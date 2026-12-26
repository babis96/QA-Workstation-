import test from 'node:test';
import assert from 'node:assert/strict';
import {verifySuiteTap} from '../lib/product-gate-verifier.mjs';
const tap='ok 1 - alpha\nok 2 - beta\n# tests 2\n# pass 2\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n';
test('mandatory verifier rejects missing, duplicate, skipped and forged summaries',()=>{
 assert.deepEqual(verifySuiteTap(tap,['alpha','beta']),['alpha','beta']);
 for(const bad of [tap.replace('beta','alpha'),tap.replace('beta','beta # SKIP'),
  tap.replace('ok 2 - beta','not ok 2 - beta'),tap.replace('# pass 2','# pass 1'),
  tap.replace('ok 2 - beta\n','')])assert.throws(()=>verifySuiteTap(bad,['alpha','beta']));
 assert.throws(()=>verifySuiteTap(tap,['alpha','alpha']));
});
