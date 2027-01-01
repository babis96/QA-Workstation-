import fs from 'node:fs';
import {generateKeyPairSync,sign,randomBytes} from 'node:crypto';
import {findingAssessmentSigningBytes} from '../../lib/finding-assessment.mjs';
import reviewIdentity from '../../lib/qbe-review-identity.cjs';
// Ephemeral test-only reviewer and independent identity provider.
export function testFindingReviewer(file,tenantId){
 const previous=process.env.QA_FINDING_REVIEW_TRUST_PATH;
 const {privateKey,publicKey}=generateKeyPairSync('ed25519'),issuer=generateKeyPairSync('ed25519');
 const issuerUrl='https://identity.example.test';
 fs.writeFileSync(file,JSON.stringify({reviewers:[{id:'reviewer_a',role:'qa-reviewer',tenantId,
  publicKey:publicKey.export({type:'spki',format:'pem'})}],
  identityProviders:[{issuer:issuerUrl,audience:'qa-findings',humanAcr:['urn:qa:test:human'],
   keys:[{kid:'test-issuer',publicKey:issuer.publicKey.export({type:'spki',format:'pem'})}]}],
  reviewerIdentities:[{issuer:issuerUrl,subject:'test-subject',tenantId,reviewerId:'reviewer_a',role:'qa-reviewer',enabled:true}]
 }),{mode:0o600});
 process.env.QA_FINDING_REVIEW_TRUST_PATH=file;
 return {publicKey,
  sign(input){
   const payload={...input,reviewNonce:randomBytes(32).toString('hex')},seconds=Math.floor(payload.issuedAt/1000);
   const claims={iss:issuerUrl,sub:'test-subject',aud:'qa-findings',acr:'urn:qa:test:human',
    nonce:reviewIdentity.reviewIdentityNonce(payload),iat:seconds,auth_time:seconds,exp:seconds+300};
   const header=Buffer.from(JSON.stringify({alg:'EdDSA',kid:'test-issuer',typ:'JWT'})).toString('base64url');
   const body=Buffer.from(JSON.stringify(claims)).toString('base64url'),data=header+'.'+body;
   return {payload,signature:sign(null,findingAssessmentSigningBytes(payload),privateKey).toString('base64'),
    identityToken:data+'.'+sign(null,Buffer.from(data),issuer.privateKey).toString('base64url')};
  },
  restore(){if(previous===undefined)delete process.env.QA_FINDING_REVIEW_TRUST_PATH;else process.env.QA_FINDING_REVIEW_TRUST_PATH=previous;}
 };
}
