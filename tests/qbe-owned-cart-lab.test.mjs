import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,sign,randomBytes} from 'node:crypto';
import {createOwnedCartLab,ownedCartGrantBytes,runOwnedCartJourney} from '../lib/qbe-owned-cart-lab.mjs';

async function fixture(t,fault=null){
 const keys=generateKeyPairSync('ed25519'),scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const lab=await createOwnedCartLab({scope,approverPublicKey:keys.publicKey,fault});
 t.after(()=>lab.close());
 const payload={version:1,labId:lab.labId,origin:lab.origin,scope,sku:'sku_a',variant:'medium',quantity:2,
  effects:'isolated-no-reservations-messages-recovery-payments',
  actions:['cart-read','cart-add','checkout-preview','cart-remove'],nonce:randomBytes(16).toString('hex'),
  issuedAt:Date.now()-1,expiresAt:Date.now()+30000,maxRequests:8,durationMs:10000};
 const signed=p=>({payload:p,signature:sign(null,ownedCartGrantBytes(p),keys.privateKey).toString('base64')});
 return {lab,payload,signed};
}
test('owned cart verifies exact quantity and checkout preview, then removes only its line',async t=>{
 const {lab,payload,signed}=await fixture(t);
 const result=await runOwnedCartJourney(lab,signed(payload));
 assert.deepEqual(result,{status:'observed',cartDeltaVerified:true,checkoutPreviewVerified:true,
  cleanupVerified:true,requests:7,synthetic:true});
 assert.deepEqual(lab.snapshot().lines,[{sku:'existing',variant:'standard',quantity:1,owner:null}]);
 assert.equal(lab.snapshot().adds,1);assert.equal(lab.snapshot().removes,1);
 await assert.rejects(runOwnedCartJourney(lab,signed(payload)),/CART_GRANT_REPLAY/);
});
test('foreign expired altered and overbroad cart grants cannot contact the lab',async t=>{
 const {lab,payload,signed}=await fixture(t);
 for(const change of [{scope:{...payload.scope,tenantId:'other'}},{origin:'http://127.0.0.1:1'},
  {expiresAt:Date.now()-1},{quantity:3},{maxRequests:6},{actions:['checkout-submit']},
  {effects:'payment-intent'},{labId:'other'}]){
  await assert.rejects(runOwnedCartJourney(lab,signed({...payload,...change})),/CART_GRANT_SCOPE_INVALID/);
 }
 const altered=signed(payload);altered.payload={...payload,quantity:1};
 await assert.rejects(runOwnedCartJourney(lab,altered),/CART_GRANT_SIGNATURE_INVALID/);
 await assert.rejects(runOwnedCartJourney({...lab},signed(payload)),/CART_LAB_UNAVAILABLE/);
 assert.equal(lab.snapshot().requests,0);
});
test('lost add response is never retried and owned state is reconciled',async t=>{
 const {lab,payload,signed}=await fixture(t,'lost-add-response');
 await assert.rejects(runOwnedCartJourney(lab,signed(payload)),/CART_MUTATION_UNCERTAIN/);
 assert.equal(lab.snapshot().adds,1);assert.equal(lab.snapshot().removes,1);
 assert.equal(lab.snapshot().lines.length,1);
});
test('incorrect quantity fails the journey and cleanup preserves unrelated items',async t=>{
 const {lab,payload,signed}=await fixture(t,'wrong-quantity');
 await assert.rejects(runOwnedCartJourney(lab,signed(payload)),/CART_DELTA_MISMATCH/);
 assert.equal(lab.snapshot().adds,1);assert.equal(lab.snapshot().removes,1);
 assert.equal(lab.snapshot().lines[0].sku,'existing');
});
test('failed cleanup records an incident and prevents another journey',async t=>{
 const {lab,payload,signed}=await fixture(t,'cleanup-fails');
 await assert.rejects(runOwnedCartJourney(lab,signed(payload)),/CART_CLEANUP_INCIDENT/);
 await assert.rejects(runOwnedCartJourney(lab,signed({...payload,nonce:randomBytes(16).toString('hex')})),/CART_LAB_UNAVAILABLE/);
 assert.equal(lab.snapshot().adds,1);assert.equal(lab.snapshot().removes,0);
});
test('stopped lab cannot execute a valid signed grant',async t=>{
 const {lab,payload,signed}=await fixture(t);lab.stop();
 await assert.rejects(runOwnedCartJourney(lab,signed(payload)),/CART_LAB_UNAVAILABLE/);
 assert.equal(lab.snapshot().requests,0);
});
test('existing item is never removed or overwritten',async t=>{
 const {lab,payload,signed}=await fixture(t);
 await assert.rejects(runOwnedCartJourney(lab,signed({...payload,sku:'existing',variant:'standard'})),/CART_ITEM_ALREADY_PRESENT/);
 assert.equal(lab.snapshot().adds,0);assert.equal(lab.snapshot().removes,0);
});

test('read-only policy rejects unknown actions and boolean mutation flags',async()=>{
 const {evaluateAction}=await import('../lib/onboarding/permission-guard.mjs');
 const origin='http://127.0.0.1:12345',scope={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'};
 const permission={status:'ACTIVE',expiresAt:new Date(Date.now()+300000).toISOString(),allowedOrigins:[origin],
  scope,allowWriteMethods:true,allowCartMutation:true,allowCheckoutSubmit:true};
 const action={url:origin+'/product',scope,method:'GET'};
 assert.equal(evaluateAction(permission,action).allowed,true);
 for(const [kind,reason] of [['unknown','ACTION_KIND_BLOCKED'],['cart-mutation','CART_MUTATION_BLOCKED'],
  ['checkout-submit','CHECKOUT_SUBMIT_BLOCKED']])
  assert.equal(evaluateAction(permission,{...action,kind}).reason,reason);
 assert.equal(evaluateAction(permission,{...action,method:'POST'}).reason,'WRITE_METHOD_BLOCKED');
});
test('ambiguous and buy-now controls are never classified as add to cart',async()=>{
 const {classifyControl}=await import('../lib/product-discovery-intelligence.mjs');
 assert.equal(classifyControl({role:'button',name:'Buy now'}).role,'buyNow');
 for(const name of ['Add to cart and buy now','Submit order','Continue',''])
  assert.notEqual(classifyControl({role:'button',name}).role,'addToCart');
});
