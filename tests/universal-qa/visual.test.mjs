import test from 'node:test';
import assert from 'node:assert/strict';
import { encodePng, decodePng, visualDiff, proposeBaseline, approveBaseline, compareBaseline } from '../../lib/universal-qa/visual.mjs';

test('pixel comparison, scoped masks, corruption and reviewed baseline binding',()=>{
  const pixels=Buffer.from([0,0,0,255, 0,0,0,255, 0,0,0,255, 0,0,0,255]);
  const before=encodePng(2,2,pixels), changed=Buffer.from(pixels);changed[0]=255;
  const after=encodePng(2,2,changed);
  assert.deepEqual(decodePng(before).pixels,pixels);
  const d=visualDiff(before,after);
  assert.equal(d.changed,1);assert.equal(d.ratio,0.25);assert.deepEqual(d.bounds,{x:0,y:0,width:1,height:1});
  assert.equal(decodePng(d.heatmap).width,2);
  assert.equal(visualDiff(before,after,{masks:[{x:0,y:0,width:1,height:1}]}).changed,0);
  assert.throws(()=>visualDiff(before,after,{masks:[{x:0,y:0,width:2,height:2}]}),/EMPTY/);
  const bad=Buffer.from(before);bad[30]^=1;assert.throws(()=>decodePng(bad),/CRC/);
  const context={tenant:'t',project:'p',browser:'chromium',browserVersion:'158.0',theme:'light',
    fontRevision:'f1',viewportWidth:2,viewportHeight:2,scale:1};
  const input={png:before,context,revision:1},proposal=proposeBaseline(input);
  assert.throws(()=>approveBaseline(input,()=>true),/REVIEW/);
  const baseline=approveBaseline({...input,review:{baselineDigest:proposal.digest}},()=>true);
  assert.equal(compareBaseline({baseline,baselinePng:before,currentPng:after,context}).verdict,'FAIL');
  assert.throws(()=>compareBaseline({baseline,baselinePng:before,currentPng:after,context:{...context,theme:'dark'}}),/COMPARABLE/);
});
