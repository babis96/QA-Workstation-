import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createWooReadonlyAdapter} from '../lib/woocommerce-store-readonly.mjs';
const file=process.env.QA_WC_INSTALLATIONS_FILE;
if(!file)throw Error('WC_REAL_INSTALLATIONS_REQUIRED');
const installations=JSON.parse(fs.readFileSync(file,'utf8'));
test('two independent WooCommerce installations return their own scoped product prices',async()=>{
 assert.equal(installations.length,2);
 assert.notEqual(installations[0].origin,installations[1].origin);
 const adapters=installations.map(s=>createWooReadonlyAdapter({
  tenantId:s.tenantId,orderId:'order_a',runId:'run_a',origin:s.origin,
  products:[{id:s.productId,sku:'QA-SHARED'},{id:s.groupedId,sku:'QA-UNSUPPORTED'},{id:999999,sku:'QA-MISSING'}],
  expiresAt:Date.now()+120000,limits:{requests:4,bytes:1000000,durationMs:90000}
 }));
 try{
  const results=await Promise.all(adapters.map((a,i)=>a.readProduct(installations[i].productId)));
  for(let i=0;i<results.length;i++){
   const r=results[i],s=installations[i];
   assert.equal(r.scope.tenantId,s.tenantId);assert.equal(r.product.sku,'QA-SHARED');
   assert.equal(r.product.currency,'EUR');assert.equal(r.product.minorUnit,2);
   assert.equal(r.product.priceMinor,s.priceMinor);assert.equal(r.product.inStock,true);
   assert.match(r.bodySha256,/^[a-f0-9]{64}$/);
   await assert.rejects(adapters[i].readProduct(s.groupedId),/PRODUCT_UNSUPPORTED/);
   await assert.rejects(adapters[i].readProduct(999999),/PRODUCT_UNAVAILABLE/);
   await assert.rejects(adapters[i].readProduct(0),/PRODUCT_NOT_IN_SCOPE/);
  }
  assert.notEqual(results[0].scopeDigest,results[1].scopeDigest);
  assert.notEqual(results[0].product.priceMinor,results[1].product.priceMinor);
 }finally{for(const a of adapters)a.stop();}
});
