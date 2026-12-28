import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,createHash} from 'node:crypto';
import {inspectSelector,inspectLocator,diagnoseSelectorFailure,createHealingProposal,checkHealingProposal,
 recordHealingValidation,sealHealingApproval,promoteHealingProposal} from '../lib/competitive-selectors.mjs';
import {proposeFixtureHealing,validateFixtureSelectorHealing} from '../lib/qbe-selector-verification.mjs';
import {resolveReadSelector} from '../lib/phase-eh-discovery.mjs';
import {selectorPage} from './helpers/selector-dom.mjs';

const url='http://127.0.0.1:1234/cart',sha=s=>createHash('sha256').update(s).digest('hex');
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
const fingerprint={tag:'button',type:'button',name:'Search',selector:'#old',contextSelector:'#search',actionKey:'search'};
const failure={id:'a'.repeat(64),operation:'read',outcome:'failed'};
const form={tag:'form',attrs:{id:'search'}};
const button=(id='new',attrs={},parent=0)=>({tag:'button',attrs:{id,type:'button','data-qa-action':'search',...attrs},text:'Search',parent});
const page=(...buttons)=>selectorPage([form,...buttons],url);
const input={scope,baseRevision:2,targetDigest:sha(url),fingerprint,failure};
const recorderKeys=generateKeyPairSync('ed25519');
const recorder={recorderId:'recorder_a',privateKey:recorderKeys.privateKey};
const trustedRecorderKeys=new Map([['recorder_a',recorderKeys.publicKey]]);
const inspection={status:'review-required',candidate:'#new',confidence:'semantic-match',executionAuthorized:false};
function bundle(){
 const proposal=createHealingProposal({...input,inspection});
 const validation=recordHealingValidation(proposal,{selector:'#new',
  inspection:{status:'unchanged',executionAuthorized:false},readOnly:true,freshContext:true},recorder);
 const keys=generateKeyPairSync('ed25519'),issuedAt=Date.now(),expiresAt=issuedAt+60000;
 const approval=sealHealingApproval(proposal,validation,{reviewerId:'reviewer_a',privateKey:keys.privateKey,issuedAt,expiresAt,trustedRecorderKeys});
 const trust={scope,targetDigest:sha(url),currentRevision:2,trustedRecorderKeys,trustedKeys:new Map([['reviewer_a',keys.publicKey]])};
 return {proposal,validation,approval,trust};
}
test('UEA-012 checks uniqueness visibility enablement hit testing and context',async()=>{
 const good=await inspectSelector(page(button()),fingerprint);
 assert.equal(good.status,'review-required');assert.equal(good.candidate,'#new');
 assert.equal((await inspectSelector(page(button('old')),fingerprint)).status,'unchanged');
 for(const buttons of [[button('new',{disabled:''})],[button('new',{hiddenStyle:true})],
  [button('new',{covered:true})],[button(),button('other')],[button('old',{'data-qa-action':'delete'})],
  [button('new',{},null)]]){
  assert.equal((await inspectSelector(page(...buttons),fingerprint)).status,'blocked');
 }
 assert.equal((await inspectLocator(page(button('old')),'#old')).actionable,true);
 assert.equal((await inspectLocator(page(button('old',{covered:true})),'#old')).actionable,false);
});
test('UEA-026 distinguishes locator drift from functional and uncertain failures',()=>{
 assert.equal(diagnoseSelectorFailure(inspection,failure),'locator-drift');
 assert.equal(diagnoseSelectorFailure({...inspection,status:'unchanged'},failure),'functional-failure');
 assert.equal(diagnoseSelectorFailure({...inspection,status:'blocked'},failure),'inconclusive');
 assert.equal(diagnoseSelectorFailure(inspection,{...failure,outcome:'uncertain'}),'manual-review');
 assert.equal(diagnoseSelectorFailure(inspection,{...failure,operation:'write'}),'manual-review');
 assert.equal(diagnoseSelectorFailure(inspection,{...failure,outcome:'passed'}),'healthy');
});
test('UEA-027 ranks only exact contextual action matches and rejects destructive decoys',async()=>{
 const decoy=button('delete',{'data-qa-action':'delete'});
 assert.equal(createHealingProposal({...input,inspection}).candidate,'#new');
 const result=await proposeFixtureHealing(page(decoy,button()),input);
 assert.equal(result.diagnosis,'locator-drift');assert.equal(result.proposal.candidate,'#new');
 assert.equal(checkHealingProposal(result.proposal).failure.id,failure.id);
 assert.throws(()=>createHealingProposal({...input,fingerprint:{...fingerprint,actionKey:undefined},inspection}),/INVALID_SELECTOR_HEALING/);
 assert.equal((await proposeFixtureHealing(page(button('old',{'data-qa-action':'delete'}),button()),input)).proposal,null);
 await assert.rejects(proposeFixtureHealing(page(button()),{...input,targetDigest:'b'.repeat(64)}),/TARGET_MISMATCH/);
});
test('UEA-028 validation requires a fresh read-only context and rejects uncertain writes',async()=>{
 const proposal=createHealingProposal({...input,inspection});
 const observed={selector:'#new',inspection:{status:'unchanged',executionAuthorized:false},readOnly:true,freshContext:true};
 assert.equal(recordHealingValidation(proposal,observed,recorder).proposalDigest,proposal.digest);
 for(const change of [{readOnly:false},{freshContext:false},{selector:'#other'},
  {inspection:{status:'blocked',executionAuthorized:false}},{inspection:{status:'unchanged',executionAuthorized:true}}])
  assert.throws(()=>recordHealingValidation(proposal,{...observed,...change},recorder),/INVALID_SELECTOR_HEALING/);
 assert.throws(()=>createHealingProposal({...input,failure:{...failure,operation:'write',outcome:'uncertain'},inspection}));
 await assert.rejects(validateFixtureSelectorHealing(url,proposal,{attempts:4,recorder}),/VALIDATION_SCOPE/);
 await assert.rejects(validateFixtureSelectorHealing(url+'/other',proposal,{recorder}),/VALIDATION_SCOPE/);
});
test('UEA-029 promotion requires scoped signed approval and preserves the original failure',async()=>{
 const {proposal,validation,approval,trust}=bundle();
 const revision=promoteHealingProposal(proposal,validation,approval,trust);
 assert.equal(revision.revision,3);assert.equal(revision.previousSelector,'#old');
 assert.deepEqual(revision.originalFailure,failure);assert.equal(revision.executionAuthorized,false);
 for(const bad of [{...trust,currentRevision:3},{...trust,scope:{...scope,tenantId:'other'}},
  {...trust,targetDigest:'b'.repeat(64)},{...trust,trustedKeys:new Map()},{...trust,trustedRecorderKeys:new Map()},
  {...trust,now:approval.record.expiresAt}])assert.throws(()=>promoteHealingProposal(proposal,validation,approval,bad));
 assert.throws(()=>promoteHealingProposal({...proposal,candidate:'#delete'},validation,approval,trust));
 assert.throws(()=>promoteHealingProposal(proposal,{...validation,selector:'#delete'},approval,trust));
 assert.throws(()=>promoteHealingProposal(proposal,{...validation,signature:'AA=='},approval,trust));
 assert.throws(()=>promoteHealingProposal(proposal,validation,{...approval,signature:'AA=='},trust));
 assert.throws(()=>sealHealingApproval(proposal,validation,{reviewerId:'reviewer_b',privateKey:recorderKeys.privateKey,
  issuedAt:Date.now(),expiresAt:Date.now()+60000,trustedRecorderKeys}));
 assert.throws(()=>promoteHealingProposal(proposal,validation,approval,{...trust,trustedKeys:new Map([['reviewer_a',recorderKeys.publicKey]])}));
 const current=page(button());
 const resolved=await resolveReadSelector(current,{primary:'#old',fingerprint,approvedHealing:{proposal,validation,approval,trust}});
 assert.equal(resolved.status,'approved-read');assert.equal(resolved.executionAuthorized,false);
 const changed=page(button('new',{'data-qa-action':'delete'}));
 assert.equal((await resolveReadSelector(changed,{primary:'#old',fingerprint,approvedHealing:{proposal,validation,approval,trust}})).status,'blocked');
});
