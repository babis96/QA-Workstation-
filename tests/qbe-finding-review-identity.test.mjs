import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {testFindingReviewer} from './helpers/finding-review.mjs';
import {verifyFindingAssessment} from '../lib/finding-assessment.mjs';

test('finding assessments require a current tenant-scoped human reviewer identity',t=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-finding-review-'));
 const file=path.join(dir,'trust.json'),reviewer=testFindingReviewer(file,'tenant_a');
 t.after(()=>{reviewer.restore();fs.rmSync(dir,{recursive:true,force:true});});
 const now=Date.now(),expected={scope:{tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},
  scopeRevision:'a'.repeat(64),findingId:'b'.repeat(64),evidenceSha256:'c'.repeat(64)};
 const payload={...expected,reviewerId:'reviewer_a',decision:'approved',severity:'high',confidence:'high',
  impact:{el:'Το σύνολο διαφέρει από το αναμενόμενο.',en:'The total differs from the expected amount.'},
  issuedAt:now-1000,expiresAt:now+60000};
 const proof=reviewer.sign(payload);
 assert.equal(verifyFindingAssessment(proof,expected,{now}).severity,'high');
 assert.throws(()=>verifyFindingAssessment({...proof,identityToken:undefined},expected,{now}),/IDENTITY_INVALID/);
 const changed=reviewer.sign({...payload,severity:'critical'});
 assert.throws(()=>verifyFindingAssessment({...changed,identityToken:proof.identityToken},expected,{now}),/IDENTITY_INVALID/);
 const trust=JSON.parse(fs.readFileSync(file,'utf8'));
 trust.reviewerIdentities[0].role='delivery-reviewer';fs.writeFileSync(file,JSON.stringify(trust));
 assert.throws(()=>verifyFindingAssessment(proof,expected,{now}),/IDENTITY_INVALID/);
 trust.reviewerIdentities[0].role='qa-reviewer';trust.reviewerIdentities[0].enabled=false;
 fs.writeFileSync(file,JSON.stringify(trust));
 assert.throws(()=>verifyFindingAssessment(proof,expected,{now}),/IDENTITY_INVALID/);
});
