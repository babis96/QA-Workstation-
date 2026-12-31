import path from 'node:path';
import delivery from './qbe-delivery.cjs';
import reviews from './qbe-delivery-reviews.cjs';
import privatePath from './qbe-private-path.cjs';
import {readProtectedPrivateBytes} from './private-record-store.mjs';
import {privateArtifactDirectory} from './private-artifact-files.mjs';
import {assertClientDeliveryLayout} from './client-delivery-layout.mjs';

// The legacy exporter and the fixture service share the signed review policy.
// The exact preview, scope and package are checked again at publication/recovery.
export function clientReviewContext(directory,scope,scopeDigest){
 if(!scope||Object.keys(scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>typeof scope[k]==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(scope[k]))||
  typeof scopeDigest!=='string'||!/^[a-f0-9]{64}$/.test(scopeDigest))throw Error('delivery_scope_mismatch');
 const dir=privateArtifactDirectory(privatePath.assertPrivatePath(directory));
 const digest=delivery.inspectPackage(dir);
 const manifest=JSON.parse(readProtectedPrivateBytes(path.join(dir,'receipt.json'),50000000).toString('utf8'));
 if(!scope||!['tenantId','orderId','runId'].every(k=>manifest.scope?.[k]===scope[k])||
  Object.keys(manifest.scope??{}).length!==3||manifest.scopeDigest!==scopeDigest)
  throw Error('delivery_scope_mismatch');
 assertClientDeliveryLayout(manifest);
 const previewLanguage=manifest.premiumLanguage;
 const previewName='premium-'+previewLanguage+'.html';
 // Require protected files before a reviewer may admit the package.
 for(const name of Object.keys(manifest.files))readProtectedPrivateBytes(path.join(dir,name),50000000);
 const previewSha256=manifest.files[previewName];
 return {digest,scopeDigest,previewSha256,previewLanguage};
}

export function recordClientReview({store,directory,scope,scopeDigest,proof}){
 const context=clientReviewContext(directory,scope,scopeDigest);
 if(proof?.payload?.previewLanguage!==context.previewLanguage)throw Error('DELIVERY_REVIEW_SCOPE_INVALID');
 return store.recordSignedDeliveryReview(scope,context.digest,scopeDigest,context.previewSha256,proof);
}

export function requireClientReview({store,directory,scope,scopeDigest,recovery=false}){
 const context=clientReviewContext(directory,scope,scopeDigest);
 const proof=store.getSignedDeliveryReview(scope,context.digest);
 if(!proof)throw Error('DELIVERY_REVIEW_REQUIRED');
 if(proof.payload?.previewLanguage!==context.previewLanguage)throw Error('DELIVERY_REVIEW_SCOPE_INVALID');
 const decision=reviews.verifyDeliveryReview(proof,{scope,...context});
 if(decision.decision!=='approve')throw Error('DELIVERY_REVIEW_REJECTED');
 if(recovery){
  const intent=store.getPublicationIntent(scope);
  if(!intent||intent.digest!==context.digest||intent.scopeDigest!==scopeDigest)throw Error('publication_intent_required');
 }
 return context.digest;
}
