import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { rankSelectors,selectorProposal,selectorDraft } from '../../lib/universal-qa/selector-review.mjs';
import { studioVersion } from '../../lib/universal-qa/studio-library.mjs';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
const input={id:'case1',title:'Submit',requirements:['REQ-1'],scenario:{version:1,variables:{},
  steps:[{op:'goto',path:'/studio'},{op:'click',target:'submit'},{op:'expectVisible',target:'result',value:true}]}};
const element=(testId,role='button',label='Submit',identity='submit-request')=>({testId,role,label,identity});
const proposal={index:1,identity:'submit-request',target:'submit-v2',builds:[
  {build:'b1',elements:[element('submit'),element('submit-v2',null,null)]},
  {build:'b2',elements:[element('submit-v2')]}]};
test('selector review rejects ambiguous or mismatched identities across two builds',()=>{
  const version=studioVersion(input,1,'operator');
  const p=selectorProposal({version,...proposal},{author:'operator',now:1});
  assert.equal(p.scenario.steps[1].target,'submit-v2');
  assert.equal(selectorDraft(p,version,{rollback:true}).scenario.steps[1].target,'submit');
  assert.equal(rankSelectors(proposal).find(c=>c.kind==='testId'&&c.value==='submit-v2').executable,true);
  const bad=structuredClone(proposal);bad.builds[1].elements.push(element('submit-v2','button','Other','other'));
  assert.throws(()=>selectorProposal({version,...bad},{author:'operator',now:1}),/AMBIGUOUS/);
  const wrong=structuredClone(proposal);wrong.builds[0].elements[0].identity='other';
  assert.throws(()=>selectorProposal({version,...wrong},{author:'operator',now:1}),/SOURCE/);
  const same=structuredClone(proposal);same.builds[1].build='b1';
  assert.throws(()=>rankSelectors(same),/BUILD/);
});
test('selector proposals require distinct review and never mutate the published source',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-selector-'));let store;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=(role,subject=role,project='project')=>issueToken(key,{role,subject,tenant:'tenant',project});
    const operator=token('operator'),reviewer=token('reviewer');
    store=openWorkspaceStore({file:join(dir,'state.sqlite'),key});
    let v=store.saveStudioVersion(operator,input,0);
    const source={id:v.id,revision:v.revision,digest:v.digest};
    assert.throws(()=>store.proposeSelector(operator,{source,...proposal}),/SOURCE/);
    store.transitionStudioVersion(operator,v.id,1,v.digest,'submit');
    store.transitionStudioVersion(reviewer,v.id,1,v.digest,'approve');
    const p=store.proposeSelector(operator,{source,...proposal});
    assert.throws(()=>store.draftSelector(operator,p.id),/REVIEW/);
    assert.throws(()=>store.reviewSelector(token('reviewer','operator'),p.id,p.digest,'approve'),/REVIEW/);
    assert.throws(()=>store.reviewSelector(reviewer,p.id,'a'.repeat(64),'approve'),/REVIEW/);
    store.reviewSelector(reviewer,p.id,p.digest,'approve');
    assert.equal(store.draftSelector(operator,p.id).scenario.steps[1].target,'submit-v2');
    assert.equal(store.draftSelector(operator,p.id,true).scenario.steps[1].target,'submit');
    assert.equal(store.getStudioVersion(operator,v.id,1).scenario.steps[1].target,'submit');
    assert.equal(store.listSelectors(token('operator','outside','other')).length,0);
    assert.ok(store.verifyAudit(token('owner')).events>=6);
    store.offboard(token('owner'),'tenant/project');
    assert.throws(()=>store.getSelector(operator,p.id),/AUTH_DENIED/);
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
