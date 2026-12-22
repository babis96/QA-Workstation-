import test from 'node:test';
import assert from 'node:assert/strict';
import {buildOnboardingQueue} from '../lib/onboarding/exception-queue.mjs';
test('queue groups duplicate fields and prioritizes blockers',()=>{
 const q=buildOnboardingQueue({intake:{state:'needs_intake',missing:['sku'],invalid:['sku','quantity']},exceptions:[{code:'marketplace_intake_incomplete'},{code:'selector_missing',field:'cart'},{code:'selector_missing',field:'cart'},{code:'selector_missing',field:'checkout'}]});
 assert.equal(q.length,2);assert.deepEqual(q[0].fields,['quantity','sku']);assert.deepEqual(q[1].fields,['cart','checkout']);
 assert.ok(q.every(x=>!x.executionAuthorized));
});
test('unique selector candidates never remove authority verification',()=>{
 const q=buildOnboardingQueue({intake:{state:'operator_review_required'},selectors:{cart:{observation:{confidence:'unique_visible_candidate'}},add:{observation:{confidence:'ambiguous'}}}});
 assert.equal(q[0].code,'authority_verification_required');assert.deepEqual(q[1].fields,['add']);
});
