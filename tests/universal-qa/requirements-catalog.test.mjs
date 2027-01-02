import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createKeyFile,loadKey,issueToken } from '../../lib/universal-qa/auth.mjs';
import { openWorkspaceStore } from '../../lib/universal-qa/workspace-store.mjs';
import { compilePlan,profileFor,digest } from '../../lib/universal-qa/contracts.mjs';
import { observation } from '../../lib/universal-qa/results.mjs';
import { requirementVersion,verifyRequirement,requirementCoverage } from '../../lib/universal-qa/requirements-catalog.mjs';
const requirement=()=>({id:'REQ-1',release:'release1',risk:'critical',outcome:'Submit a request',
  examples:[{given:'Valid input',when:'Submit',then:'Accepted'}]});
test('requirements are immutable and revisions pin coverage',()=>{
  const v=requirementVersion(requirement(),1,'operator');assert.equal(v.reference,'REQ-1.r1');
  const altered=structuredClone(v);altered.risk='low';assert.throws(()=>verifyRequirement(altered),/CHANGED/);
  const empty=requirementCoverage([v],[],[],{release:'release1',build:'build1'});
  assert.equal(empty.gate,'BLOCKED');assert.equal(empty.requirements[0].status,'UNCOVERED');
  assert.equal(requirementCoverage([v],[],[],{release:'other',build:'build1'}).gate,'BLOCKED');
});
test('release gate binds reviewed run to exact approved test revision and build',()=>{
  const dir=mkdtempSync(join(tmpdir(),'uqa-requirements-'));let store;
  try{
    createKeyFile(join(dir,'key'));const key=loadKey(join(dir,'key'));
    const token=role=>issueToken(key,{role,subject:role,tenant:'tenant',project:'project'});
    store=openWorkspaceStore({file:join(dir,'state.sqlite'),key});
    const operator=token('operator'),reviewer=token('reviewer'),runner=token('runner');
    const req=store.saveRequirement(operator,requirement(),0);
    assert.throws(()=>store.saveRequirement(operator,requirement(),0),/CONFLICT/);
    const scenario={version:1,variables:{name:'Sample'},steps:[{op:'goto',path:'/studio'},
      {op:'fill',target:'name',variable:'name'},{op:'expectValue',target:'name',variable:'name'}]};
    const v=store.saveStudioVersion(operator,{id:'case1',title:'Form',requirements:[req.reference],scenario},0);
    store.transitionStudioVersion(operator,v.id,1,v.digest,'submit');
    store.transitionStudioVersion(reviewer,v.id,1,v.digest,'approve');
    const source={id:v.id,revision:v.revision,digest:v.digest};
    const grant={id:'grant',tenant:'tenant',project:'project',build:'build1',origin:'http://127.0.0.1:12345',
      paths:['/studio'],actions:['validate'],environment:'fixture',revision:1,expiresAt:Date.now()+600000,
      revoked:false,costCents:0};
    const plan=compilePlan({profile:profileFor('website'),grant,cases:[{id:'case1',capability:'studio',
      path:'/studio',scenario,studioSource:source,steps:[{action:'validate',target:'studioMismatches',
        compare:'equals',expected:0}]}]});
    store.savePlan(operator,plan);store.enqueue(operator,{id:'run1',planDigest:plan.digest});
    const lease=store.claim(runner,'run1',1);
    const receipt={planDigest:plan.digest,caseId:'case1',trace:[{index:0,passed:true}]};
    const id='ev-'+digest(receipt);
    const result=observation({tenant:'tenant',project:'project',run:'run1',caseId:'case1',step:0,
      expected:0,actual:0,evidence:[id]});
    const completed=store.complete(runner,'run1',lease.secret,{results:[result],evidence:[{...receipt,id}],
      cleanup:{state:'clean',remaining:0}});
    const trace=()=>store.requirementTrace(operator,{release:'release1',build:'build1'});
    assert.equal(trace().requirements[0].checks[0].status,'UNREVIEWED');
    store.review(reviewer,'run1',completed.revision,completed.reportDigest,'approve');
    assert.equal(trace().gate,'PASS');
    assert.equal(store.requirementTrace(operator,{release:'release1',build:'other'}).gate,'BLOCKED');
    const newer=store.saveRequirement(operator,requirement(),1);
    assert.equal(newer.reference,'REQ-1.r2');assert.equal(trace().requirements[0].status,'UNCOVERED');
    assert.throws(()=>store.saveRequirement(reviewer,requirement(),2),/AUTH_DENIED/);
  }finally{store?.close();rmSync(dir,{recursive:true,force:true});}
});
