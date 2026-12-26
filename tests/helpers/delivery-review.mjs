import fs from 'node:fs';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import reviewModule from '../../lib/qbe-delivery-reviews.cjs';
import delivery from '../../lib/qbe-delivery.cjs';
// Test-only reviewer. Its private key never leaves the test process.
export function testDeliveryReviewer(file,tenantId){
 const previous=process.env.QA_DELIVERY_REVIEW_TRUST_PATH;
 const {privateKey,publicKey}=generateKeyPairSync('ed25519');
 fs.writeFileSync(file,JSON.stringify({reviewers:[{id:'reviewer_a',role:'delivery-reviewer',tenantId,
  publicKey:publicKey.export({type:'spki',format:'pem'})}]}),{mode:0o600});
 process.env.QA_DELIVERY_REVIEW_TRUST_PATH=file;
 let issuedAt=Date.now()-60000;
 function signPayload(payload){return {payload,signature:sign(null,reviewModule.deliveryReviewSigningBytes(payload),privateKey).toString('base64')};}
 return {
  proof(scope,packageInfo,decision='approve',previewLanguage='en'){
   const manifest=JSON.parse(fs.readFileSync(path.join(packageInfo.directory,'receipt.json'),'utf8'));
   return signPayload({scope,digest:delivery.inspectPackage(packageInfo.directory),scopeDigest:packageInfo.scopeDigest,
    previewLanguage,previewSha256:manifest.files['premium-'+previewLanguage+'.html'],decision,
    reviewerId:'reviewer_a',issuedAt:++issuedAt,expiresAt:Date.now()+3600000});
  },
  signPayload,
  restore(){if(previous===undefined)delete process.env.QA_DELIVERY_REVIEW_TRUST_PATH;else process.env.QA_DELIVERY_REVIEW_TRUST_PATH=previous;}
 };
}
