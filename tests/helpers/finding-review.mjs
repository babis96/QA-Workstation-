import fs from 'node:fs';
import {generateKeyPairSync,sign} from 'node:crypto';
import {findingAssessmentSigningBytes} from '../../lib/finding-assessment.mjs';
// Ephemeral test-only reviewer. No key is persisted or trusted outside this test.
export function testFindingReviewer(file,tenantId){
 const previous=process.env.QA_FINDING_REVIEW_TRUST_PATH;
 const {privateKey,publicKey}=generateKeyPairSync('ed25519');
 fs.writeFileSync(file,JSON.stringify({reviewers:[{id:'reviewer_a',role:'qa-reviewer',tenantId,
  publicKey:publicKey.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 process.env.QA_FINDING_REVIEW_TRUST_PATH=file;
 return {
  sign(payload){return {payload,signature:sign(null,findingAssessmentSigningBytes(payload),privateKey).toString('base64')};},
  restore(){if(previous===undefined)delete process.env.QA_FINDING_REVIEW_TRUST_PATH;else process.env.QA_FINDING_REVIEW_TRUST_PATH=previous;}
 };
}
