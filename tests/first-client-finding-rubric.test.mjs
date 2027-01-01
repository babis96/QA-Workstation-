import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {testFindingReviewer} from './helpers/finding-review.mjs';
import {findingAssessmentDigest,verifyFindingAssessment} from '../lib/finding-assessment.mjs';
import {impactFor,detectBusiness} from '../lib/phase-eh-business.mjs';
import {validateFixtureOracle,requireFixtureObservations} from '../lib/fixture-business-oracle.mjs';
import {buildReportIntelligence} from '../dashboard/report-intelligence.mjs';
import {checkoutDesignFixture} from './fixtures/premium-v4-checkout.mjs';

function reviewFixture(t){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-rubric-'));
 const reviewer=testFindingReviewer(path.join(dir,'trust.json'),'tenant_a');
 t.after(()=>{reviewer.restore();fs.rmSync(dir,{recursive:true,force:true});});
 const now=Date.now(),expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},
  scopeRevision:'a'.repeat(64),findingId:'b'.repeat(64),evidenceSha256:'c'.repeat(64)};
 const payload={...expected,reviewerId:'reviewer_a',decision:'approved',severity:'medium',confidence:'high',
  impact:{el:'Το εμφανιζόμενο σύνολο διαφέρει από το αναμενόμενο.',
   en:'The displayed total differs from the expected amount.'},issuedAt:now-1000,expiresAt:now+60000};
 return {reviewer,now,expected,payload};
}

test('finding severity requires signed adjudication for each of the four levels',t=>{
 const {reviewer,now,expected,payload}=reviewFixture(t);
 for(const severity of ['low','medium','high','critical']){
  const proof=reviewer.sign({...payload,severity});
  assert.equal(verifyFindingAssessment(proof,expected,{now}).severity,severity);
 }
 assert.equal(impactFor('timeout').severity,'unassessed');
 const proof=reviewer.sign(payload);
 assert.throws(()=>verifyFindingAssessment({...proof,payload:{...proof.payload,severity:'critical'}},expected,{now}));
});

test('finding confidence stays separate from severity and low confidence cannot approve',t=>{
 const {reviewer,now,expected,payload}=reviewFixture(t);
 for(const confidence of ['medium','high']){
  const result=verifyFindingAssessment(reviewer.sign({...payload,severity:'critical',confidence}),expected,{now});
  assert.equal(result.severity,'critical');assert.equal(result.confidence,confidence);
 }
 assert.throws(()=>verifyFindingAssessment(reviewer.sign({...payload,confidence:'low'}),expected,{now}),
  /CONFIDENCE_INSUFFICIENT/);
 assert.equal(verifyFindingAssessment(reviewer.sign({...payload,decision:'rejected',confidence:'low'}),expected,{now}),null);
});

test('finding impact requires scoped bilingual evidence and never infers a charge',t=>{
 const {reviewer,now,expected,payload}=reviewFixture(t);
 const result=verifyFindingAssessment(reviewer.sign(payload),expected,{now});
 assert.deepEqual(result.impact,payload.impact);
 assert.equal(impactFor('total').chargedAmountVerified,false);
 assert.equal(impactFor('unknown').severity,'unassessed');
 assert.throws(()=>verifyFindingAssessment(reviewer.sign({...payload,impact:{en:payload.impact.en}}),expected,{now}));
 assert.throws(()=>verifyFindingAssessment(reviewer.sign(payload),{...expected,evidenceSha256:'d'.repeat(64)},{now}));
});

test('finding guidance uses recorded causes and labels unclassified failures',()=>{
 const data=checkoutDesignFixture(),extra={identity:'unknown:desktop',name:'unknown',site:data.client,
  project:'desktop',status:'unexpected',scope:{id:'unknown'}};
 data.coverage.push(extra);data.failures.push({identity:extra.identity,status:'unexpected',error:'Unrecognized failure'});
 data.history[0].failed++;
 for(const lang of ['en','el']){
  const result=buildReportIntelligence(data,lang);
  const variant=result.groups.find(g=>g.code==='CART-VARIANT'),unknown=result.groups.find(g=>g.code==='UNKNOWN');
  assert.ok(variant&&unknown);assert.ok(variant.cases.every(c=>c.id.startsWith('variant:')));
  assert.equal(unknown.action,lang==='el'?'Ελέγξτε τα πρωτογενή στοιχεία':'Review original evidence');
  assert.equal(variant.severity,null);
 }
});

test('finding review binds exact evidence and missing oracles block observations',()=>{
 const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const finding={source:'ui',confirmed:true,fingerprint:'d'.repeat(64)};
 const input={scope,scopeRevision:'a'.repeat(64),findingId:'b'.repeat(64),finding,captureSha256:'c'.repeat(64)};
 assert.notEqual(findingAssessmentDigest(input),findingAssessmentDigest({...input,captureSha256:'e'.repeat(64)}));
 assert.throws(()=>findingAssessmentDigest({...input,finding:{...finding,confirmed:false}}),/EVIDENCE_INVALID/);
 const business={oracleRef:'cart-quote-v1',expected:{totalMinor:2400,stock:5},
  uiSelectors:{totalMinor:'#total',stock:'#stock'},apiPath:'/api/quote'};
 assert.equal(validateFixtureOracle(business).reference,'cart-quote-v1');
 assert.throws(()=>validateFixtureOracle({...business,oracleRef:'missing'}),/ORACLE_UNKNOWN/);
 assert.throws(()=>validateFixtureOracle({...business,expected:{}}),/ORACLE_MISMATCH/);
 assert.throws(()=>requireFixtureObservations(business,[]),/OBSERVATION_INCOMPLETE/);
 const observed=detectBusiness({scope,scenarioId:'cart',expected:business.expected,
  observations:[{scope,scenarioId:'cart',source:'ui',captureId:'ui-0',values:{totalMinor:2399,stock:5}}]});
 assert.equal(observed[0].confirmed,false);
});
