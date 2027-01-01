import test from 'node:test';
import assert from 'node:assert/strict';
import {buildJourneyEvidence} from '../dashboard/journey-evidence.mjs';
import {buildReportIntelligence} from '../dashboard/report-intelligence.mjs';
import {checkoutDesignFixture} from './fixtures/premium-v4-checkout.mjs';
test('journey evidence retains affected stages and the blocked checkout boundary',()=>{
 const intelligence=buildReportIntelligence(checkoutDesignFixture(),'en');
 const rows=intelligence.journey.rows;
 assert.ok(rows.some(r=>r.stage==='cart-line'&&r.status==='observed-failed'));
 assert.ok(rows.some(r=>r.stage==='cart-totals'&&r.status==='observed-failed'));
 assert.ok(rows.some(r=>r.stage==='checkout-entry'&&r.status==='observed-failed'));
 assert.ok(rows.some(r=>r.stage==='checkout-form'&&r.status==='blocked-before-form'&&r.caseIds.length));
 assert.ok(rows.some(r=>r.stage==='checkout-form'&&r.status==='observed-passed'));
 assert.equal(intelligence.journey.unvisitedStages,'unverified');
});
test('journey evidence never claims a form is blocked when the same scenario and profile reached it',()=>{
 const groups=[{code:'CHECKOUT-ENTRY',cases:[{id:'one',scenario:'cart',profile:'desktop',status:'unexpected'},
  {id:'two',scenario:'cart',profile:'mobile',status:'unexpected'}]}];
 const coverage=[{identity:'form',scope:{id:'cart',journeyStage:'checkout-form'},project:'desktop',status:'expected'}];
 const result=buildJourneyEvidence(groups,coverage);
 assert.deepEqual(result.rows.filter(r=>r.status==='blocked-before-form').map(r=>r.profile),['mobile']);
 assert.equal(buildJourneyEvidence([],[]).rows.length,0);
});
test('legacy journey links actual failures to their recorded cases',async()=>{
 const {buildLegacyJourneyEvidence}=await import('../dashboard/journey-evidence.mjs');
 const coverage=[{identity:'case',name:'checkout',scope:{id:'cart'},project:'desktop',status:'unexpected'}];
 const failures=[{identity:'case',status:'unexpected',error:'CHECKOUT-ENTRY\nReceived: hidden'}];
 const journey=buildLegacyJourneyEvidence(coverage,failures);
 assert.equal(journey.rows.find(r=>r.stage==='checkout-form').status,'blocked-before-form');
 assert.throws(()=>buildLegacyJourneyEvidence(coverage,[{...failures[0],identity:'foreign'}]),/UNMATCHED_JOURNEY_EVIDENCE/);
});
