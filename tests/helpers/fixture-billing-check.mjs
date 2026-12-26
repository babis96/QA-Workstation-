import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import billing from '../../lib/qbe-fixture-billing.cjs';

export function checkFixtureBilling({store,scope,draft,dir,makeAccepted}){
 const old=process.env.QBE_FIXTURE_BILLING_TRUST_PATH;
 const manual=generateKeyPairSync('ed25519'),provider=generateKeyPairSync('ed25519');
 const publicKey=k=>k.publicKey.export({type:'spki',format:'pem'});
 const trust=path.join(dir,'billing-trust.json');
 fs.writeFileSync(trust,JSON.stringify({actors:[
  {id:'operator',tenantId:scope.tenantId,role:'fixture-billing-operator',publicKey:publicKey(manual)},
  {id:'provider',tenantId:scope.tenantId,role:'fixture-payment-provider',publicKey:publicKey(provider)}
 ]}),{mode:0o600});process.env.QBE_FIXTURE_BILLING_TRUST_PATH=trust;
 const signed=(payload,key=manual)=>({payload,signature:sign(null,billing.fixtureBillingSigningBytes(payload),key.privateKey).toString('base64')});
 const event=(c,account,eventId,action,amountCents,source='manual')=>signed({
  mode:'fixture',scope:c,intakeDigest:account.intakeDigest,quoteDigest:account.quoteDigest,eventId,action,
  amountCents,currency:account.currency,source,actorId:source==='manual'?'operator':'provider',
  issuedAt:Date.now()-1000,expiresAt:Date.now()+60000
 },source==='manual'?manual:provider);
 try{
  const account=store.openFixtureBilling(scope,draft.digest);
  assert.equal(account.amountCents,9900);assert.equal(account.currency,'EUR');assert.equal(account.realPayment,false);
  assert.deepEqual(store.openFixtureBilling(scope,draft.digest),account);
  const confirm=event(scope,account,'payment_a','confirm',9900);
  assert.throws(()=>store.applyFixtureBillingEvent(scope,signed({...confirm.payload,amountCents:9899})),/CONFIRM_INVALID/);
  assert.throws(()=>store.applyFixtureBillingEvent(scope,signed({...confirm.payload,currency:'USD'})),/SCOPE_INVALID/);
  assert.throws(()=>store.applyFixtureBillingEvent(scope,{...confirm,signature:Buffer.alloc(64).toString('base64')}),/SIGNATURE_INVALID/);
  assert.throws(()=>store.applyFixtureBillingEvent({...scope,tenantId:'tenant_b'},confirm),/ACCOUNT_REQUIRED/);
  // Exercise the same private CLI used for manual confirmation.
  const policy=path.join(dir,'billing-policy.json'),proofFile=path.join(dir,'billing-event.json');
  fs.writeFileSync(policy,JSON.stringify({scope,storePath:path.join(dir,'state.sqlite')}),{mode:0o600});
  fs.writeFileSync(proofFile,JSON.stringify(confirm),{mode:0o600});
  const cli=spawnSync(process.execPath,['scripts/qbe-fixture-billing.mjs','apply',proofFile],
   {encoding:'utf8',env:{...process.env,QBE_LOCAL_POLICY:policy}});
  assert.equal(cli.status,0,cli.stderr);assert.equal(JSON.parse(cli.stdout).state,'paid');
  assert.equal(store.applyFixtureBillingEvent(scope,confirm).replayed,true);
  assert.throws(()=>store.applyFixtureBillingEvent(scope,signed({...confirm.payload,action:'cancel',amountCents:0})),/EVENT_COLLISION/);
  assert.throws(()=>store.applyFixtureBillingEvent(scope,event(scope,account,'cancel_paid','cancel',0)),/CANCEL_INVALID/);
  const partial=event(scope,account,'refund_a','refund',4000,'provider-sandbox');
  assert.equal(store.applyFixtureBillingEvent(scope,partial).state,'partially-refunded');
  assert.equal(store.applyFixtureBillingEvent(scope,partial).replayed,true);
  assert.throws(()=>store.applyFixtureBillingEvent(scope,event(scope,account,'refund_over','refund',5901)),/REFUND_INVALID/);
  assert.equal(store.applyFixtureBillingEvent(scope,event(scope,account,'refund_b','refund',5900)).state,'refunded');
  assert.equal(store.getFixtureBilling(scope).refundedCents,9900);

  const other={...scope,orderId:'order_cancel'},otherDraft=makeAccepted(other);
  const pending=store.openFixtureBilling(other,otherDraft.digest);
  assert.throws(()=>store.applyFixtureBillingEvent(other,confirm),/SCOPE_INVALID/);
  assert.equal(store.applyFixtureBillingEvent(other,event(other,pending,'cancel_a','cancel',0)).state,'cancelled');
  assert.throws(()=>store.applyFixtureBillingEvent(other,event(other,pending,'late_pay','confirm',9900)),/CONFIRM_INVALID/);
 }finally{
  if(old===undefined)delete process.env.QBE_FIXTURE_BILLING_TRUST_PATH;else process.env.QBE_FIXTURE_BILLING_TRUST_PATH=old;
 }
}
