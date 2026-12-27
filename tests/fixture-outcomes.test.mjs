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

test('observed financial and business causes retain their source and confidence',async()=>{
 const {fixtureObservationOutcome}=await import('../lib/fixture-outcomes.mjs');
 const findings=[
  {field:'totalMinor',source:'ui',confirmed:true,fingerprint:'a'.repeat(64)},
  {field:'stock',source:'api',confirmed:false,fingerprint:'b'.repeat(64)}
 ];
 const result=fixtureObservationOutcome({visibleCount:0,findings});
 assert.equal(result.outcomeKind,'product-failure');
 assert.equal(result.reason,'FINANCIAL_FIELD_MISMATCH');
 assert.deepEqual(result.causes.map(c=>[c.reason,c.source??null,c.outcomeKind]),[
  ['SELECTOR_UNRESOLVED',null,'runner-error'],
  ['FINANCIAL_FIELD_MISMATCH','ui','product-failure'],
  ['BUSINESS_FIELD_MISMATCH','api','incomplete-data']]);
 assert.equal(fixtureObservationOutcome({visibleCount:1,findings:[findings[1]]}).outcomeKind,'incomplete-data');
 assert.equal(fixtureObservationOutcome({visibleCount:1,findings:[]}).outcomeKind,'passed');
 assert.throws(()=>fixtureObservationOutcome({visibleCount:1,findings:[{...findings[0],fingerprint:'invalid'}]}),/INVALID_OBSERVATION_OUTCOME/);
});

test('failure classification preserves capture selector and invalid rule causes',()=>{
 assert.deepEqual(fixtureFailureReason(Error('Timeout exceeded'),'capture'),{outcomeKind:'runner-error',reason:'CAPTURE_FAILED'});
 assert.deepEqual(fixtureFailureReason(Error('SELECTOR_UNRESOLVED'),'observation'),{outcomeKind:'runner-error',reason:'SELECTOR_UNRESOLVED'});
 assert.deepEqual(fixtureFailureReason(Error('BUSINESS_ORACLE_MISMATCH'),'observation'),{outcomeKind:'runner-error',reason:'BUSINESS_RULE_INVALID'});
});
