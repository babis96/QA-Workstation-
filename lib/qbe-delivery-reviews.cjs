'use strict';
// Human delivery decisions bind the exact package and the preview that was reviewed.
const {createHash,createPublicKey,verify}=require('node:crypto');
const {readPrivateTrustJson}=require('./qbe-private-path.cjs');
const {reviewIdentityNonce,verifyReviewIdentity}=require('./qbe-review-identity.cjs');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function canonical(v){
 if(Array.isArray(v))return v.map(canonical);
 if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));
 return v;
}
const signingBytes=v=>Buffer.from(JSON.stringify(canonical(v)));
const sha=v=>createHash('sha256').update(v).digest('hex');
function verifyDeliveryReview(proof,{scope,digest,scopeDigest,previewSha256},now=Date.now()){
 const p=proof?.payload,file=process.env.QA_DELIVERY_REVIEW_TRUST_PATH;
 if(!file||!p||Object.keys(p).sort().join(',')!==
  'decision,digest,expiresAt,issuedAt,previewLanguage,previewSha256,reviewNonce,reviewerId,scope,scopeDigest'||
  !scope||!p.scope||Object.keys(p.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>id(p.scope[k])&&p.scope[k]===scope[k])||
  ![p.digest,p.scopeDigest,p.previewSha256,p.reviewNonce].every(hex)||p.digest!==digest||p.scopeDigest!==scopeDigest||
  p.previewSha256!==previewSha256||!['el','en'].includes(p.previewLanguage)||!id(p.reviewerId)||
  !['approve','reject'].includes(p.decision)||!Number.isSafeInteger(p.issuedAt)||!Number.isSafeInteger(p.expiresAt)||
  p.issuedAt>now||p.expiresAt<=now||p.expiresAt<=p.issuedAt||typeof proof.signature!=='string'||
  !/^[A-Za-z0-9+/]+={0,2}$/.test(proof.signature))throw Error('DELIVERY_REVIEW_SCOPE_INVALID');
 const trust=readPrivateTrustJson(file);
 const reviewers=Array.isArray(trust.reviewers)?trust.reviewers.filter(r=>
  r.id===p.reviewerId&&r.tenantId===scope.tenantId&&r.role==='delivery-reviewer'):[];
 if(reviewers.length!==1)throw Error('DELIVERY_REVIEW_SIGNATURE_INVALID');
 const reviewer=reviewers[0];
 let valid=false,key;
 try{key=createPublicKey(reviewer?.publicKey);
  const signature=Buffer.from(proof.signature,'base64');
  valid=key.asymmetricKeyType==='ed25519'&&signature.length===64&&signature.toString('base64')===proof.signature&&
   verify(null,signingBytes(p),key,signature);
 }catch{}
 if(!valid)throw Error('DELIVERY_REVIEW_SIGNATURE_INVALID');
 if(Object.keys(proof).sort().join(',')!=='identityToken,payload,signature')throw Error('DELIVERY_REVIEW_IDENTITY_REQUIRED');
 verifyReviewIdentity(proof.identityToken,p,trust,key);
 return p;
}
function createDeliveryReviews(db,tx,scope){
 const read=(key,digest)=>db.prepare('SELECT proof FROM delivery_review_events WHERE tenant=? AND ord=? AND run=? AND digest=? ORDER BY seq DESC LIMIT 1')
  .get(...key,digest);
 return {
  recordSignedDeliveryReview(c,digest,scopeDigest,previewSha256,proof){
   const key=scope(c),p=verifyDeliveryReview(proof,{scope:c,digest,scopeDigest,previewSha256}),proofHash=sha(signingBytes(proof));
   if(Date.now()-p.issuedAt>300000)throw Error('DELIVERY_REVIEW_SUBMISSION_EXPIRED');
   return tx(()=>{
    const prior=read(key,digest);
    if(prior){
     const last=JSON.parse(prior.proof);
     if(sha(signingBytes(last))===proofHash)return false;
     if(last.payload.issuedAt>=p.issuedAt)throw Error('DELIVERY_REVIEW_STALE');
    }
    if(db.prepare('SELECT 1 FROM publication_intents WHERE tenant=? AND ord=? AND run=?').get(...key))
     throw Error('DELIVERY_REVIEW_FROZEN');
    db.prepare('INSERT INTO delivery_review_events(tenant,ord,run,digest,proof) VALUES(?,?,?,?,?)')
     .run(...key,digest,JSON.stringify(proof));
    if(p.decision==='approve')db.prepare('INSERT OR IGNORE INTO delivery_approvals VALUES(?,?,?,?,?,?)')
     .run(...key,digest,p.reviewerId,new Date().toISOString());
    return true;
   });
  },
  getSignedDeliveryReview(c,digest){
   if(!hex(digest))throw Error('DELIVERY_REVIEW_SCOPE_INVALID');
   const row=read(scope(c),digest);return row?JSON.parse(row.proof):null;
  },
  beginReviewedPublication(c,digest,scopeDigest,previewSha256){
   const key=scope(c);
   return tx(()=>{
    const row=read(key,digest);
    if(!row)throw Error('DELIVERY_REVIEW_REQUIRED');
    const p=verifyDeliveryReview(JSON.parse(row.proof),{scope:c,digest,scopeDigest,previewSha256});
    if(p.decision!=='approve')throw Error('DELIVERY_REVIEW_REJECTED');
    const prior=db.prepare('SELECT * FROM publication_intents WHERE tenant=? AND ord=? AND run=?').get(...key);
    if(prior){
     if(prior.digest!==digest||prior.scope_digest!==scopeDigest)throw Error('publication_collision');
     return prior.started_at;
    }
    const started=new Date().toISOString();
    db.prepare('INSERT INTO publication_intents VALUES(?,?,?,?,?,?)').run(...key,digest,scopeDigest,started);
    return started;
   });
  }
 };
}
module.exports={verifyDeliveryReview,createDeliveryReviews,deliveryReviewSigningBytes:signingBytes,reviewIdentityNonce};
