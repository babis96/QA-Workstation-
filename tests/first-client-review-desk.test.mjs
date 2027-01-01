import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {buildFindingReviewDesk,renderFindingReviewDesk} from '../lib/finding-review-desk.mjs';
import {prepareFixtureFindingReview} from '../lib/phase-eh-service.mjs';
import {verifyFindingAssessment} from '../lib/finding-assessment.mjs';
import {testFindingReviewer} from './helpers/finding-review.mjs';
const scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},revision='a'.repeat(64);
const entry=(n,state,severity='medium')=>({findingId:String(n).repeat(64),row:{id:'cart',engine:'chromium',viewport:{width:1280,height:720}},
 finding:{field:'totalMinor',source:'ui',confirmed:true,expected:2400,actual:2399},
 capture:{sha256:'b'.repeat(64)},decision:state?{state,evidenceSha256:'c'.repeat(64),
  assessment:state==='approved'?{verified:true,severity,confidence:'high',impact:{en:'Reviewed total',el:'Ελεγμένο σύνολο'}}:null}:null});
test('review desk ranks only approved findings and preserves evidence and action criteria',()=>{
 const pending=entry(1),approved=entry(2,'approved','high'),critical=entry(3,'approved','critical'),rejected=entry(4,'rejected');
 const unknown=entry(5);unknown.finding={...unknown.finding,confirmed:false};
 const desk=buildFindingReviewDesk(scope,revision,[pending,approved,critical,rejected,unknown]);
 assert.deepEqual(desk.topPriorities.map(r=>r.findingId),[critical.findingId,approved.findingId]);
 assert.ok(desk.actionPlan.every(r=>r.ownerRole&&r.acceptance.kind&&r.effort.status==='not-estimated'));
 assert.equal(desk.rows.find(r=>r.findingId===unknown.findingId).state,'reproduction-required');
 assert.ok(!desk.actionPlan.some(r=>r.findingId===rejected.findingId));
 assert.equal(desk.executionAuthorized,false);
 assert.throws(()=>buildFindingReviewDesk(scope,revision,[approved,approved]),/REVIEW_DESK_INVALID/);
});
test('finding review rejects a producer using the same signing key',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-review-separation-'));
 const reviewer=testFindingReviewer(path.join(dir,'trust.json'),'tenant_a');
 t.after(()=>{reviewer.restore();fs.rmSync(dir,{recursive:true,force:true});});
 const now=Date.now(),expected={scope,scopeRevision:revision,findingId:'b'.repeat(64),evidenceSha256:'c'.repeat(64)};
 const proof=reviewer.sign({...expected,reviewerId:'reviewer_a',decision:'approved',severity:'high',confidence:'high',
  impact:{en:'Reviewed displayed total mismatch.',el:'Ελεγμένη διαφορά συνόλου.'},issuedAt:now-1000,expiresAt:now+60000});
 assert.equal(verifyFindingAssessment(proof,expected,{now}).severity,'high');
 assert.throws(()=>verifyFindingAssessment(proof,expected,{now,producerPublicKey:reviewer.publicKey}),/SEPARATION_REQUIRED/);
});
test('finding review desk rejects a fabricated or altered fixture audit',()=>{
 assert.throws(()=>prepareFixtureFindingReview({scope}),/FIXTURE_RETEST_BINDING_INVALID/);
});
test('private review previews escape text and reject changed capture bytes',async()=>{
 const {createHash}=await import('node:crypto');
 const bytes=Buffer.from('89504e470d0a1a0a00000000','hex'),hash=createHash('sha256').update(bytes).digest('hex');
 const e=entry(1);e.capture.sha256=hash;e.finding.actual='<script>private</script>';
 const desk=buildFindingReviewDesk(scope,revision,[e]),images=new Map([[e.findingId,bytes]]);
 const html=renderFindingReviewDesk(desk,images);
 assert.match(html,/&lt;script&gt;private&lt;\/script&gt;/);assert.doesNotMatch(html,/<script>/);
 assert.throws(()=>renderFindingReviewDesk(desk,new Map([[e.findingId,Buffer.from('changed')]])),/REVIEW_PREVIEW_CHANGED/);
});
