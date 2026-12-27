'use strict';
// Sandbox ledger only. No payment URL, provider SDK or live payment operation.
const fs=require('node:fs');
const {createHash,createPublicKey,verify}=require('node:crypto');
const {assertPrivatePath}=require('./qbe-private-path.cjs');
const {draftQuote}=require('./qbe-product-contract.cjs');
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const canonical=v=>v&&typeof v==='object'&&!Array.isArray(v)?
 Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):Array.isArray(v)?v.map(canonical):v;
const signingBytes=v=>Buffer.from(JSON.stringify(canonical(v)));
const sha=v=>createHash('sha256').update(v).digest('hex');
function verifyEvent(event,scope,account,now=Date.now()){
 const p=event?.payload,file=process.env.QBE_FIXTURE_BILLING_TRUST_PATH;
 if(!file||!p||Object.keys(p).sort().join(',')!==
  'action,actorId,amountCents,currency,eventId,expiresAt,intakeDigest,issuedAt,mode,quoteDigest,scope,source'||
  p.mode!=='fixture'||!['manual','provider-sandbox'].includes(p.source)||!['confirm','cancel','refund'].includes(p.action)||
  !id(p.actorId)||!id(p.eventId)||!p.scope||Object.keys(p.scope).sort().join(',')!=='orderId,runId,tenantId'||
  !['tenantId','orderId','runId'].every(k=>id(p.scope[k])&&p.scope[k]===scope[k])||
  !hex(p.intakeDigest)||p.intakeDigest!==account.intakeDigest||!hex(p.quoteDigest)||p.quoteDigest!==account.quoteDigest||
  !Number.isSafeInteger(p.amountCents)||p.amountCents<0||p.currency!==account.currency||
  !Number.isSafeInteger(p.issuedAt)||!Number.isSafeInteger(p.expiresAt)||p.issuedAt>now||p.expiresAt<=now||
  p.expiresAt<=p.issuedAt||typeof event.signature!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(event.signature))
  throw Error('BILLING_EVENT_SCOPE_INVALID');
 const stat=fs.statSync(assertPrivatePath(file));
 if(!stat.isFile()||stat.size>65536)throw Error('BILLING_TRUST_INVALID');
 const trust=JSON.parse(fs.readFileSync(file,'utf8'));
 const actor=Array.isArray(trust.actors)?trust.actors.find(a=>a.id===p.actorId&&a.tenantId===scope.tenantId&&
  a.role===(p.source==='manual'?'fixture-billing-operator':'fixture-payment-provider')):null;
 let valid=false;
 try{const key=createPublicKey(actor?.publicKey);valid=key.asymmetricKeyType==='ed25519'&&
  verify(null,signingBytes(p),key,Buffer.from(event.signature,'base64'));}catch{}
 if(!valid)throw Error('BILLING_SIGNATURE_INVALID');
 return p;
}
function createFixtureBilling(db,tx,scope,getPlan){
 const read=key=>db.prepare('SELECT * FROM fixture_billing_accounts WHERE tenant=? AND ord=? AND run=?').get(...key);
 const view=row=>row?{intakeDigest:row.intake_digest,quoteDigest:row.quote_digest,amountCents:row.amount,
  currency:row.currency,state:row.state,refundedCents:row.refunded,realPayment:false}:null;
 return {
  openFixtureBilling(c,intakeDigest){
   const key=scope(c);
   return tx(()=>{
    const plan=getPlan(c,intakeDigest);
    if(plan.environment!=='local-fixture')throw Error('BILLING_FIXTURE_ONLY');
    const quote=draftQuote({sku:plan.quote.sku,version:plan.quote.version,scope:plan.quote.scope});
    if(quote.digest!==plan.quote.digest||!hex(quote.digest))throw Error('BILLING_QUOTE_INVALID');
    const prior=read(key);
    if(prior){
     if(prior.intake_digest!==intakeDigest||prior.quote_digest!==quote.digest)throw Error('BILLING_ACCOUNT_COLLISION');
     return view(prior);
    }
    db.prepare('INSERT INTO fixture_billing_accounts VALUES(?,?,?,?,?,?,?,\'awaiting\',0)')
     .run(...key,intakeDigest,quote.digest,quote.priceCents,quote.currency);
    return view(read(key));
   });
  },
  getFixtureBilling(c){return view(read(scope(c)));},
  applyFixtureBillingEvent(c,event){
   const key=scope(c);
   return tx(()=>{
    const row=read(key),account=view(row);
    if(!account)throw Error('BILLING_ACCOUNT_REQUIRED');
    const p=verifyEvent(event,c,account),fingerprint=sha(signingBytes(p));
    const prior=db.prepare('SELECT * FROM fixture_billing_events WHERE tenant=? AND event_id=?').get(key[0],p.eventId);
    if(prior){
     if(prior.ord!==key[1]||prior.run!==key[2]||prior.fingerprint!==fingerprint)throw Error('BILLING_EVENT_COLLISION');
     return {replayed:true,...account};
    }
    let next=account.state,refunded=account.refundedCents;
    if(p.action==='confirm'){
     const plan=getPlan(c,account.intakeDigest);
     if(plan.environment!=='local-fixture'||plan.quote.digest!==account.quoteDigest||
      account.state!=='awaiting'||p.amountCents!==account.amountCents)throw Error('BILLING_CONFIRM_INVALID');
     next='paid';
    }else if(p.action==='cancel'){
     if(account.state!=='awaiting'||p.amountCents!==0)throw Error('BILLING_CANCEL_INVALID');
     next='cancelled';
    }else{
     if(!['paid','partially-refunded'].includes(account.state)||p.amountCents<1||
      p.amountCents>account.amountCents-refunded)throw Error('BILLING_REFUND_INVALID');
     refunded+=p.amountCents;next=refunded===account.amountCents?'refunded':'partially-refunded';
    }
    db.prepare('INSERT INTO fixture_billing_events VALUES(?,?,?,?,?,?,?)')
     .run(key[0],key[1],key[2],p.eventId,fingerprint,p.action,p.amountCents);
    db.prepare('UPDATE fixture_billing_accounts SET state=?,refunded=? WHERE tenant=? AND ord=? AND run=?')
     .run(next,refunded,...key);
    return {replayed:false,...view(read(key))};
   });
  }
 };
}
module.exports={createFixtureBilling,fixtureBillingSigningBytes:signingBytes};
