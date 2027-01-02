import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
import { studioVersion,verifyStudioVersion } from '../../lib/universal-qa/studio-library.mjs';

const input=()=>({id:'case1',title:'Account request',requirements:['REQ-1'],
  scenario:{version:1,variables:{name:'Sample'},steps:[{op:'goto',path:'/studio'},
    {op:'fill',target:'name',variable:'name'},{op:'expectValue',target:'name',variable:'name'}]}});
test('studio version binds the author, requirements and full scenario',()=>{
  const v=studioVersion(input(),1,'operator');assert.equal(verifyStudioVersion(v).digest,v.digest);
  const tampered=structuredClone(v);tampered.scenario.variables.name='Changed';
  assert.throws(()=>verifyStudioVersion(tampered),/CHANGED/);
  const wrong=input();wrong.id='Uppercase';assert.throws(()=>studioVersion(wrong,1,'operator'),/VERSION/);
});
test('persistent studio revisions require distinct review and isolate projects',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-studio-library-'));let store;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=(role,subject=role,project='project')=>issueToken(key,{role,subject,tenant:'tenant',project});
    const owner=token('owner'),operator=token('operator'),reviewer=token('reviewer');
    const file=join(dir,'state.sqlite');store=openWorkspaceStore({file,key});
    const v=store.saveStudioVersion(operator,input(),0);assert.equal(v.state,'draft');
    assert.throws(()=>store.saveStudioVersion(operator,input(),0),/CONFLICT/);
    assert.throws(()=>store.transitionStudioVersion(reviewer,v.id,1,v.digest,'approve'),/REVIEW/);
    store.transitionStudioVersion(operator,v.id,1,v.digest,'submit');
    assert.throws(()=>store.transitionStudioVersion(token('reviewer','operator'),v.id,1,v.digest,'approve'),/REVIEW/);
    assert.throws(()=>store.transitionStudioVersion(reviewer,v.id,1,'a'.repeat(64),'approve'),/REVIEW/);
    assert.equal(store.transitionStudioVersion(reviewer,v.id,1,v.digest,'approve').state,'approved');
    const changed=input();changed.title='Revised';const v2=store.saveStudioVersion(operator,changed,1);
    assert.equal(v2.revision,2);assert.equal(store.getStudioVersion(reviewer,v.id,1).state,'approved');
    assert.equal(store.listStudioVersions(operator).length,2);
    assert.equal(store.listStudioVersions(token('operator','outside','other')).length,0);
    assert.throws(()=>store.getStudioVersion(token('operator','outside','other'),v.id,1),/NOT_FOUND/);
    assert.throws(()=>store.saveStudioVersion(reviewer,input(),2),/AUTH_DENIED/);
    store.close();store=openWorkspaceStore({file,key});
    assert.equal(store.getStudioVersion(operator,v.id,2).title,'Revised');
    assert.ok(store.verifyAudit(owner).events>=4);
    store.offboard(owner,'tenant/project');
    assert.throws(()=>store.listStudioVersions(operator),/AUTH_DENIED/);
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});

test('plans bind the exact approved studio revision and reject substituted scenarios',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-studio-source-'));let store;
  try{
    const keyFile=join(dir,'key.bin');createKeyFile(keyFile);const key=loadKey(keyFile);
    const token=role=>issueToken(key,{role,subject:role,tenant:'tenant',project:'project'});
    store=openWorkspaceStore({file:join(dir,'state.sqlite'),key});
    const v=store.saveStudioVersion(token('operator'),input(),0);
    const source={id:v.id,revision:v.revision,digest:v.digest};
    const planInput={profile:profileFor('website'),grant:{id:'grant1',tenant:'tenant',project:'project',
      build:'fixture',origin:'http://127.0.0.1:12345',environment:'fixture',revision:1,
      expiresAt:Date.now()+600000,revoked:false,costCents:0,paths:['/studio'],actions:['validate']},
      cases:[{id:'case1',capability:'studio',path:'/studio',scenario:v.scenario,studioSource:source,
        steps:[{action:'validate',target:'studioMismatches',compare:'equals',expected:0}]}]};
    const plan=compilePlan(planInput);
    assert.deepEqual(plan.cases[0].studioSource,source);
    assert.throws(()=>store.savePlan(token('operator'),plan),/STUDIO_SOURCE/);
    store.transitionStudioVersion(token('operator'),v.id,1,v.digest,'submit');
    store.transitionStudioVersion(token('reviewer'),v.id,1,v.digest,'approve');
    assert.equal(store.savePlan(token('operator'),plan),plan.digest);
    const altered=structuredClone(planInput);altered.cases[0].scenario.variables.name='Other';
    assert.throws(()=>store.savePlan(token('operator'),compilePlan(altered)),/STUDIO_SOURCE/);
    altered.cases[0].scenario=v.scenario;altered.cases[0].studioSource.digest='a'.repeat(64);
    assert.throws(()=>store.savePlan(token('operator'),compilePlan(altered)),/STUDIO_SOURCE/);
    altered.cases[0].studioSource.digest='not-a-digest';
    assert.throws(()=>compilePlan(altered),/STUDIO_SOURCE/);
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
