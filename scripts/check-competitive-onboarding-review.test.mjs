import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewOnboarding} from '../lib/competitive-onboarding-review.mjs';
import {draftOnboarding} from '../lib/competitive-onboarding.mjs';
test('operator review binds exact draft and preserves exceptions',()=>{
 const scope={tenantId:'alpha',orderId:'order-a'},draft={id:'draft-a',...draftOnboarding({...scope,url:'https://example.invalid/'},scope)};
 const input={decision:'reviewed',note:'Checked requirements'};
 const review=reviewOnboarding(draft,scope,input);
 assert.equal(review.executionAuthorized,false);assert.deepEqual(review.remainingExceptions,draft.exceptions);
 assert.notEqual(review.draftDigest,reviewOnboarding({...draft,id:'draft-b'},scope,input).draftDigest);
 assert.throws(()=>reviewOnboarding(draft,{...scope,tenantId:'beta'},input),/FOREIGN_SCOPE/);
 assert.throws(()=>reviewOnboarding(draft,scope,{...input,executionAuthorized:true}),/INVALID_REVIEW/);
 assert.throws(()=>reviewOnboarding(draft,scope,{decision:'approved',note:'yes'}),/INVALID_REVIEW/);
});
