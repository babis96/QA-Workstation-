import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {clientReviewContext,recordClientReview,requireClientReview} from '../lib/private-client-delivery-review.mjs';
import {testDeliveryReviewer} from './helpers/delivery-review.mjs';
import {fixturePdf} from './helpers/fixture-pdf.mjs';
import storeModule from '../lib/qbe-store.cjs';

const sha=b=>createHash('sha256').update(b).digest('hex');
test('legacy client publication requires an exact signed preview and durable intent',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-client-review-'));
 const directory=path.join(root,'pending'),scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},scopeDigest='a'.repeat(64);
 fs.mkdirSync(directory,{mode:0o700});
 const files={};
 for(const [name,bytes] of [
  ['index.html',Buffer.from('Synthetic preview')],['premium-en.html',Buffer.from('Synthetic preview')],
  ['report.pdf',fixturePdf('Synthetic report')],['premium-en.pdf',fixturePdf('Synthetic report')]]){
  fs.writeFileSync(path.join(directory,name),bytes,{mode:0o600});files[name]=sha(bytes);
 }
 fs.writeFileSync(path.join(directory,'receipt.json'),JSON.stringify({
  version:1,scope,scopeDigest,premiumLanguage:'en',files}),{mode:0o600});
 const store=storeModule.openStore(path.join(root,'state.sqlite'));
 const reviewer=testDeliveryReviewer(path.join(root,'trust.json'),scope.tenantId);
 const args={store,directory,scope,scopeDigest};
 try{
  const context=clientReviewContext(directory,scope,scopeDigest);
  store.approveDelivery(scope,context.digest,'legacy_operator');
  assert.throws(()=>requireClientReview(args),/DELIVERY_REVIEW_REQUIRED/);
  const proof=reviewer.proof(scope,{directory,scopeDigest},'reject','en');
  assert.throws(()=>recordClientReview({...args,proof:{...proof,signature:Buffer.alloc(64).toString('base64')}}),/SIGNATURE_INVALID/);
  assert.throws(()=>recordClientReview({...args,proof:{...proof,payload:{...proof.payload,previewLanguage:'el'}}}),/SCOPE_INVALID/);
  assert.equal(recordClientReview({...args,proof}),true);
  assert.equal(recordClientReview({...args,proof}),false);
  assert.throws(()=>requireClientReview(args),/REVIEW_REJECTED/);
  const approved=reviewer.proof(scope,{directory,scopeDigest},'approve','en');
  assert.equal(recordClientReview({...args,proof:approved}),true);
  assert.equal(requireClientReview(args),context.digest);
  assert.throws(()=>requireClientReview({...args,recovery:true}),/publication_intent_required/);
  store.beginReviewedPublication(scope,context.digest,scopeDigest,context.previewSha256);
  assert.equal(requireClientReview({...args,recovery:true}),context.digest);
  assert.throws(()=>requireClientReview({...args,scope:{...scope,tenantId:'tenant_b'}}),/delivery_scope_mismatch/);
  fs.appendFileSync(path.join(directory,'premium-en.html'),'changed');
  assert.throws(()=>requireClientReview(args),/checksum_mismatch/);
 }finally{reviewer.restore();store.close();fs.rmSync(root,{recursive:true,force:true});}
});
