import test from 'node:test';
import assert from 'node:assert/strict';
import {HOSTED} from '../lib/aster-arena.mjs';
import {referenceUrl,visualThreshold,sha256} from '../lib/aster-visual.mjs';
const id='12345678-1234-1234-1234-123456789abc',other='abcdef12-1234-1234-1234-123456789abc';
test('visual reference must be an independent target on the approved origin',()=>{
  const targets=[{url:HOSTED+'/arena/t/'+id}];
  assert.equal(referenceUrl(HOSTED+'/arena/t/'+other,HOSTED,targets),HOSTED+'/arena/t/'+other);
  for(const u of [targets[0].url,HOSTED+'/arena/t/'+other+'?view=shop','https://example.com/arena/t/'+other])
    assert.throws(()=>referenceUrl(u,HOSTED,targets));
});
test('visual threshold and reference digest are bounded and deterministic',()=>{
  assert.equal(visualThreshold(),0.02);assert.equal(visualThreshold('0'),0);
  for(const v of ['','-1','0.11','NaN'])assert.throws(()=>visualThreshold(v));
  assert.equal(sha256(Buffer.from('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});
