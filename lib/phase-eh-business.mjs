import {financialOracle,compareFinancial} from './competitive-finance.mjs';
import {sha} from './phase-eh-gates.mjs';
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const int=n=>Number.isSafeInteger(n)&&n>=0;
export function boundaryCases(rules){
 if(!rules||!int(rules.unitMinor)||!int(rules.thresholdMinor)||!int(rules.couponMinor)||!int(rules.shippingMinor))throw Error('INVALID_APPROVED_RULES');
 const quantities=[...new Set([1,2,3,rules.maxQuantity].filter(n=>Number.isSafeInteger(n)&&n>0&&n<=1000))];
 const cases=[];
 for(const q of quantities)for(const delta of [-1,0,1]){
  const target=rules.thresholdMinor+delta;if(target<0)continue;
  // A separate line allows exact threshold boundaries even when the unit price does not divide it.
  const unit=Math.floor(target/q),rest=target-unit*q;
  const lines=[{unitMinor:unit,quantity:q},...(rest?[{unitMinor:rest,quantity:1}]:[])];
  for(const coupon of [...new Set([0,Math.min(rules.couponMinor,target)])]){
   const input={currency:rules.currency,precision:rules.precision,lines,couponMinor:coupon,
    shippingMinor:rules.shippingMinor,freeShippingThresholdMinor:rules.thresholdMinor,
    taxBps:rules.taxBps,taxShipping:rules.taxShipping,thresholdBasis:rules.thresholdBasis,rounding:rules.rounding};
   const expected=financialOracle(input);
   cases.push({id:'boundary-'+cases.length,input,expected});
  }
 }
 return cases;
}
// Compare only fields covered by an approved rule. Missing observations remain findings requiring review.
export function detectBusiness({scope,scenarioId,expected,observations}){
 if(!scope||![scope.tenantId,scope.orderId,scope.runId,scenarioId].every(id)||!expected||!Array.isArray(observations)||observations.length>50)throw Error('INVALID_BUSINESS_INPUT');
 const fields={productTitle:'product-title',sku:'sku',priceMinor:'price',currency:'currency',precision:'precision',subtotalMinor:'subtotal',discountMinor:'discount',
  shippingMinor:'shipping',taxMinor:'tax',totalMinor:'total',stock:'stock',orderCount:'duplicate-order',quantity:'quantity'};
 const seen=new Set(),mismatches=new Map();
 for(const o of observations){
  if(!id(o.captureId)||seen.has(o.captureId)||!['ui','api'].includes(o.source)||
   !['tenantId','orderId','runId'].every(k=>o.scope?.[k]===scope[k])||o.scenarioId!==scenarioId)throw Error('OBSERVATION_SCOPE_MISMATCH');
  seen.add(o.captureId);
  for(const [field,rule] of Object.entries(fields)){
   if(!Object.hasOwn(expected,field))continue;
   const wanted=expected[field],actual=o.values?.[field]??null;
   if(actual===wanted)continue;
   const signature=JSON.stringify([field,o.source,wanted,actual]);
   if(!mismatches.has(signature))mismatches.set(signature,{field,rule,source:o.source,expected:wanted,actual,captures:[]});
   mismatches.get(signature).captures.push(o.captureId);
  }
 }
 return [...mismatches.values()].map(m=>{
  const confirmed=m.captures.length>=2;
  const fingerprint=sha(JSON.stringify([scope,scenarioId,m.field,m.source,m.expected,m.actual]));
  return {...m,fingerprint,confirmed,status:confirmed?'reproduced':'needs-replay',
   impact:impactFor(m.rule),reviewRequired:true};
 });
}
export function impactFor(rule){
 const categories={'product-title':'incorrect product title shown',sku:'incorrect product identifier shown',price:'missing or incorrect product price shown',total:'incorrect total shown',tax:'incorrect tax shown',shipping:'incorrect delivery charge shown',
  discount:'incorrect discount shown',subtotal:'incorrect subtotal shown',currency:'incorrect currency shown',
  precision:'incorrect monetary precision',stock:'availability may be incorrect','duplicate-order':'duplicate order may be created',
  quantity:'incorrect quantity may be ordered'};
 return {description:categories[rule]||'requires review',severity:'unassessed',chargedAmountVerified:false};
}
export function benchmark(cases){
 if(!Array.isArray(cases)||!cases.length)throw Error('INVALID_BENCHMARK');
 let tp=0,fp=0,fn=0,tn=0;
 for(const c of cases){
  const found=detectBusiness(c.input).filter(f=>f.confirmed).map(f=>f.field);
  const truth=new Set(c.truth);
  for(const field of new Set(found))truth.has(field)?tp++:fp++;
  for(const field of truth)if(!found.includes(field))fn++;
  if(!truth.size&&!found.length)tn++;
 }
 return {tp,fp,fn,tn,recall:tp+fn?tp/(tp+fn):null,precision:tp+fp?tp/(tp+fp):null};
}
export {compareFinancial};
