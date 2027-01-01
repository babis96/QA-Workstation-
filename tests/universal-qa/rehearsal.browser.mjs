import test from 'node:test';
import assert from 'node:assert/strict';
import { runLocalRehearsal } from '../../lib/universal-qa/rehearsal.mjs';
import { evaluateLocalReadiness } from '../../lib/universal-qa/local-readiness.mjs';

test('full isolated rehearsal includes Chromium, accessibility and PDF',{timeout:180000},async()=>{
  const receipt=await runLocalRehearsal({mode:'full'});
  assert.equal(receipt.status,'PASS',JSON.stringify({problem:receipt.problem,checks:receipt.checks,results:receipt.results}));
  assert.equal(evaluateLocalReadiness(receipt,{scope:'full'}).status,'READY');
});
