import test from 'node:test';
import assert from 'node:assert/strict';
import { compilePlan,profileFor,documentTargets } from '../../lib/universal-qa/contracts.mjs';

test('staging source metrics are typed and remain read-only',()=>{
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'https://staging.example.com',
    environment:'staging',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0,
    paths:['/'],actions:['read']};
  const item={id:'source',path:'/',capability:'source-document',steps:documentTargets.map(target=>({
    action:'read',target,compare:'equals',expected:['titlePresent','langPresent','viewportPresent'].includes(target)?
      true:target==='status'?200:0}))};
  const compile=c=>compilePlan({profile:profileFor('website'),grant,cases:[c]});
  assert.equal(compile(item).cases[0].executable,true);
  const wrong=structuredClone(item);wrong.steps.find(s=>s.target==='viewportPresent').expected=1;
  assert.throws(()=>compile(wrong),/DOCUMENT_CONTRACT/);
  const write=structuredClone(item);write.steps[0].action='submit';
  assert.throws(()=>compile(write),/ACTION_DENIED/);
});
