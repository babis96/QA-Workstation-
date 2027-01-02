import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { encodePng } from '../../lib/universal-qa/visual.mjs';
const png=n=>encodePng(2,2,Buffer.from([n,0,0,255,0,0,0,255,0,0,0,255,0,0,0,255])).toString('base64');
const context={browser:'chromium',browserVersion:'123.0',fontRevision:'fonts1',frame:'home',
  scale:1,theme:'light',viewportHeight:2,viewportWidth:2};
test('visual baselines require distinct review and compare only matching scoped frames',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-visual-library-'));let store;
  try{
    createKeyFile(join(dir,'key'));const key=loadKey(join(dir,'key'));let now=Date.now();
    const token=(role,subject=role,project='project')=>issueToken(key,{role,subject,tenant:'tenant',project},now);
    store=openWorkspaceStore({file:join(dir,'db'),key,clock:()=>now});
    const operator=token('operator'),reviewer=token('reviewer');
    const v=store.proposeVisual(operator,{id:'home',context,policy:{threshold:0,masks:[],maxRatio:0},png:png(20)},0);
    assert.throws(()=>store.compareVisual(operator,'home',1,{context,png:png(20)}),/REVIEW/);
    assert.throws(()=>store.reviewVisual(token('reviewer','operator'),'home',1,v.proposal.digest,'approve'),/REVIEW/);
    assert.throws(()=>store.reviewVisual(reviewer,'home',1,'0'.repeat(64),'approve'),/REVIEW/);
    store.reviewVisual(reviewer,'home',1,v.proposal.digest,'approve');
    assert.equal(store.getVisual(reviewer,'home',1).png,png(20));
    const same=store.compareVisual(operator,'home',1,{context,png:png(20)});
    assert.equal(same.receipt.metrics.verdict,'PASS');assert.ok(same.heatmap&&same.overlay);
    const changed=store.compareVisual(operator,'home',1,{context,png:png(30)});
    assert.equal(changed.receipt.metrics.verdict,'FAIL');
    assert.equal(store.getVisualComparison(operator,changed.receipt.id).png,png(30));
    assert.throws(()=>store.compareVisual(operator,'home',1,{context:{...context,theme:'dark'},png:png(20)}),/COMPARABLE/);
    assert.throws(()=>store.getVisual(token('operator','outside','other'),'home',1),/NOT_FOUND/);
    assert.throws(()=>store.proposeVisual(operator,{id:'home',context,policy:{threshold:0,masks:[],maxRatio:0},png:png(20)},0),/CONFLICT/);
    now+=86400001;
    const renewed=token('operator');
    assert.throws(()=>store.getVisualComparison(renewed,changed.receipt.id),/NOT_FOUND/);
    store.maintain();
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
