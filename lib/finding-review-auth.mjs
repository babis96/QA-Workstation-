import {createPrivateKey,createPublicKey,randomBytes,sign} from 'node:crypto';
import privatePath from './qbe-private-path.cjs';
import oidc from './qbe-review-oidc.cjs';
import {findingAssessmentSigningBytes,verifyFindingAssessment} from './finding-assessment.mjs';

// The caller presents the exact finding and obtains the reviewer's decision.
// The resulting proof is checked again against the actual capture at staging.
export async function createAuthenticatedFindingAssessment({review,privateKey,onAuthorizationUrl}){
 const trust=privatePath.readPrivateTrustJson(process.env.QA_FINDING_REVIEW_TRUST_PATH);
 const {scope,reviewerId}=review??{};
 const reviewers=trust.reviewers?.filter(r=>r.id===reviewerId&&r.tenantId===scope?.tenantId&&r.role==='qa-reviewer')??[];
 const identities=trust.reviewerIdentities?.filter(r=>r.reviewerId===reviewerId&&r.tenantId===scope?.tenantId&&
  r.role==='qa-reviewer'&&r.enabled===true)??[];
 const providers=trust.identityProviders?.filter(p=>p.issuer===identities[0]?.issuer)??[];
 if(reviewers.length!==1||identities.length!==1||providers.length!==1||typeof onAuthorizationUrl!=='function'||
  Object.keys(review).sort().join(',')!=='confidence,decision,evidenceSha256,expiresAt,findingId,impact,reviewerId,scope,scopeRevision,severity'||
  !Number.isSafeInteger(review.expiresAt)||review.expiresAt<=Date.now()||review.expiresAt>Date.now()+3600000)
  throw Error('FINDING_REVIEW_CONFIGURATION_INVALID');
 let key,publicKey;
 try{
  key=privateKey?.type==='private'?privateKey:createPrivateKey(privateKey);
  publicKey=createPublicKey(reviewers[0].publicKey);
  const der=k=>k.export({format:'der',type:'spki'});
  if(key.asymmetricKeyType!=='ed25519'||publicKey.asymmetricKeyType!=='ed25519'||
   !der(createPublicKey(key)).equals(der(publicKey)))throw Error();
 }catch{throw Error('FINDING_REVIEW_SIGNER_INVALID');}
 const payload={...review,reviewNonce:randomBytes(32).toString('hex')};
 const identityToken=await oidc.authenticateReview(providers[0],payload,{onAuthorizationUrl});
 payload.issuedAt=Date.now();
 const proof={payload,identityToken,signature:sign(null,findingAssessmentSigningBytes(payload),key).toString('base64')};
 verifyFindingAssessment(proof,review);
 return proof;
}
