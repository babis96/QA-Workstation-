import test from 'node:test';
import assert from 'node:assert/strict';
import { draftCase, reviseCase, publishCase, traceRequirements } from '../../lib/universal-qa/studio.mjs';

test('studio preserves revisions, traceability and review binding',()=>{
  const d=draftCase({id:'c',revision:1,requirement:'req1',capability:'navigation',path:'/',
    steps:[{action:'read',target:'page',compare:'equals',expected:200}]});
  const next=reviseCase(d,{path:'/about'});
  assert.equal(next.revision,2);assert.equal(d.path,'/');assert.notEqual(next.digest,d.digest);
  assert.throws(()=>publishCase(next,{draftDigest:d.digest},()=>true),/REVIEW/);
  assert.throws(()=>publishCase(d,{draftDigest:d.digest},()=>false),/REVIEW/);
  const published=publishCase(d,{draftDigest:d.digest,reviewer:'reviewer'},()=>true);
  assert.deepEqual(traceRequirements(['req1','req2'],[published]).map(r=>r.covered),[true,false]);
  assert.throws(()=>traceRequirements(['req2'],[published]),/UNKNOWN/);
  assert.throws(()=>reviseCase(d,{revision:5}),/FIELD/);
});
