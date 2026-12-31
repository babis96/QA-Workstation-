import test from 'node:test';
import assert from 'node:assert/strict';
import {localJourneyCaseIds,runLocalJourneyCoverage,probeJourneyFault} from '../lib/ecja-local-journey-runner.mjs';
test('owned journey validates its fixed scope and observes checkout state', {timeout:120000},async()=>{
 assert.equal(localJourneyCaseIds().length,21);
 await assert.rejects(runLocalJourneyCoverage({url:'https://example.invalid'}),/JOURNEY_PLAN_INVALID/);
 const r=await runLocalJourneyCoverage({ids:['ECJA-T031','ECJA-T034','ECJA-T035','ECJA-T038','ECJA-T042','ECJA-T048','ECJA-T087'],engines:['chromium']});
 assert.equal(r.complete,false);assert.equal(r.independentlyCertified,false);
 assert.ok(r.rows.every(x=>x.projects[0].status==='observed'&&x.projects[0].evidence.cleanupVerified),JSON.stringify(r.rows.map(x=>[x.id,x.projects[0].reason])));
});
test('journey detects unavailable variants and invalid quantity regressions', {timeout:120000},async()=>{
 for(const [id,fault,expected] of [
  ['ECJA-T017','unavailable','UNAVAILABLE_ENABLED'],
  ['ECJA-T018','minimum','QUANTITY_NOT_REJECTED'],
  ['ECJA-T019','maximum','QUANTITY_NOT_REJECTED'],
  ['ECJA-T034','duplicate','DUPLICATE_ADD'],
 ])assert.equal(await probeJourneyFault(id,fault),expected);
});
