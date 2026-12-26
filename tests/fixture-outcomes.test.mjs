import test from 'node:test';
import assert from 'node:assert/strict';
import {fixtureFailureReason,outcomeKinds} from '../lib/fixture-outcomes.mjs';
test('runner, access and incomplete data failures retain distinct reasons',()=>{
 assert.deepEqual(fixtureFailureReason(Error('NAVIGATION_FAILED'),'navigation'),{outcomeKind:'access-blocked',reason:'NAVIGATION_UNAVAILABLE'});
 assert.deepEqual(fixtureFailureReason(Error('BUSINESS_OBSERVATION_INCOMPLETE'),'observation'),{outcomeKind:'incomplete-data',reason:'OBSERVATION_UNAVAILABLE'});
 assert.deepEqual(fixtureFailureReason(Error('SELECTOR_UNRESOLVED'),'selector'),{outcomeKind:'runner-error',reason:'SELECTOR_UNRESOLVED'});
 assert.deepEqual(fixtureFailureReason(Error('screenshot failed'),'capture'),{outcomeKind:'runner-error',reason:'CAPTURE_FAILED'});
 assert.ok(outcomeKinds.includes('product-failure')&&outcomeKinds.includes('not-applicable'));
});
