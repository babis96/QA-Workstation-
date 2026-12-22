import test from 'node:test';
import assert from 'node:assert/strict';
import {planOrderFinancialCases} from '../lib/onboarding/order-financial-plan.mjs';
const rules={currency:'EUR',unitCents:2500,maxQuantity:3,shippingCents:400,freeShippingThresholdCents:5000,vatPercent:24,shippingBasis:'after-discount',taxMode:'exclusive-shipping-untaxed',discountPercents:[0,20]};
test('order-specific financial plan respects reachable quantities and approved discounts',()=>{
 const p=planOrderFinancialCases(rules);
 assert.equal(p.executionAuthorized,false);
 assert.deepEqual(p.cases.find(c=>c.quantity===2&&c.discountPercent===0).expected,{shipping:0,vat:1200,total:6200});
 assert.ok(p.uncovered.some(c=>c.basisCents===4999));
 assert.ok(p.cases.every(c=>c.quantity<=3&&rules.discountPercents.includes(c.discountPercent)));
});
test('unsupported commercial rules fail closed',()=>{
 for(const patch of [{currency:'USD'},{taxMode:'inclusive'},{maxQuantity:0},{discountPercents:[101]},{shippingBasis:'unknown'}])assert.throws(()=>planOrderFinancialCases({...rules,...patch}),/unsupported_order_financial_rules/);
});
