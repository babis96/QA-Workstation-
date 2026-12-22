import {computeCheckoutTotal} from './pricing-rules.mjs';
// Pure planning only: never authorizes a request or invents an approved product.
export function planOrderFinancialCases(r){
 const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
 if(!r||r.currency!=='EUR'||!integer(r.unitCents,0,1000000)||!integer(r.maxQuantity,1,100)||!integer(r.shippingCents,0,1000000)||!integer(r.freeShippingThresholdCents,0,100000000)||!integer(r.vatPercent,0,100)||!['before-discount','after-discount'].includes(r.shippingBasis)||r.taxMode!=='exclusive-shipping-untaxed'||!Array.isArray(r.discountPercents)||!r.discountPercents.length||!r.discountPercents.every(n=>integer(n,0,100)))throw Error('unsupported_order_financial_rules');
 const cases=[],uncovered=[];
 for(const discountPercent of new Set(r.discountPercents)){
 const candidates=new Set([1,r.maxQuantity]);
 const basis=q=>{const s=q*r.unitCents;return r.shippingBasis==='before-discount'?s:s-Math.round(s*discountPercent/100)};
 for(const offset of [-1,0,1]){
 const wanted=r.freeShippingThresholdCents+offset;
 const q=Array.from({length:r.maxQuantity},(_,i)=>i+1).find(q=>basis(q)===wanted);
 if(q)candidates.add(q);else uncovered.push({discountPercent,basisCents:wanted,reason:'unreachable_with_approved_product_quantities'});
 }
 for(const quantity of candidates){
 const base=computeCheckoutTotal({...r,subtotalCents:r.unitCents*quantity,discountPercent});
 const vat=Math.round(base.afterDiscountCents*r.vatPercent/100);
 cases.push({quantity,discountPercent,expected:{shipping:base.appliedShippingCents,vat,total:base.totalCents+vat}});
 }
 }
 return {cases,uncovered,executionAuthorized:false};
}
