import fs from 'node:fs';
import path from 'node:path';
import {generateKeyPairSync,sign,randomBytes} from 'node:crypto';
import reviewModule from '../../lib/qbe-delivery-reviews.cjs';
import delivery from '../../lib/qbe-delivery.cjs';
// Test-only issuer and reviewer keys. Neither private key leaves the process.
export function testDeliveryReviewer(file,tenantId){
 const previous=process.env.QA_DELIVERY_REVIEW_TRUST_PATH;
 const {privateKey,publicKey}=generateKeyPairSync('ed25519');
 const issuer=generateKeyPairSync('ed25519'),issuerUrl='https://identity.example.test';
 fs.writeFileSync(file,JSON.stringify({reviewers:[{id:'reviewer_a',role:'delivery-reviewer',tenantId,
  publicKey:publicKey.export({type:'spki',format:'pem'})}],
  identityProviders:[{issuer:issuerUrl,audience:'qa-delivery',humanAcr:['urn:qa:test:human'],
   keys:[{kid:'test-issuer',publicKey:issuer.publicKey.export({type:'spki',format:'pem'})}]}],
  reviewerIdentities:[{issuer:issuerUrl,subject:'test-subject',tenantId,reviewerId:'reviewer_a',role:'delivery-reviewer',enabled:true}]
 }),{mode:0o600});
 process.env.QA_DELIVERY_REVIEW_TRUST_PATH=file;
 let issuedAt=0;
 function signPayload(payload){
  const seconds=Math.floor(payload.issuedAt/1000);
  const claims={iss:issuerUrl,sub:'test-subject',aud:'qa-delivery',acr:'urn:qa:test:human',
   nonce:reviewModule.reviewIdentityNonce(payload),iat:seconds,auth_time:seconds,exp:seconds+300};
  const header=Buffer.from(JSON.stringify({alg:'EdDSA',kid:'test-issuer',typ:'JWT'})).toString('base64url');
  const body=Buffer.from(JSON.stringify(claims)).toString('base64url');
  const input=header+'.'+body;
  const identityToken=input+'.'+sign(null,Buffer.from(input),issuer.privateKey).toString('base64url');
  return {payload,signature:sign(null,reviewModule.deliveryReviewSigningBytes(payload),privateKey).toString('base64'),identityToken};
 }
 return {
  proof(scope,packageInfo,decision='approve',previewLanguage='en'){
   const manifest=JSON.parse(fs.readFileSync(path.join(packageInfo.directory,'receipt.json'),'utf8'));
   return signPayload({scope,digest:delivery.inspectPackage(packageInfo.directory),scopeDigest:packageInfo.scopeDigest,
    previewLanguage,previewSha256:manifest.files['premium-'+previewLanguage+'.html'],decision,
    reviewerId:'reviewer_a',reviewNonce:randomBytes(32).toString('hex'),issuedAt:issuedAt=Math.max(Date.now()-1000,issuedAt+1),expiresAt:Date.now()+3600000});
  },
  signPayload,
  restore(){if(previous===undefined)delete process.env.QA_DELIVERY_REVIEW_TRUST_PATH;else process.env.QA_DELIVERY_REVIEW_TRUST_PATH=previous;}
 };
}
