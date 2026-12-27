'use strict';
const {isDeepStrictEqual}=require('node:util');
const {validateScope,draftQuote}=require('./qbe-product-contract.cjs');

// Accepted intake is the source of the assignment quantities. Direct
// loopback-only test harnesses have no customer intake and describe one
// synthetic journey, with URLs and any explicitly named fixture SKUs.
function fixtureOrderScope(plan,order,cases){
 if(plan){
  if(!order||!isDeepStrictEqual(plan.scope,order)||plan.environment!=='local-fixture'||
   !/^[a-f0-9]{64}$/.test(plan.digest||'')||!Array.isArray(plan.urls)||
   !Array.isArray(plan.skus)||!Array.isArray(plan.journeys)||
   new Set(plan.urls).size!==plan.urls.length||new Set(plan.skus).size!==plan.skus.length||
   new Set(plan.journeys).size!==plan.journeys.length||
   !['el','en'].includes(plan.language)||plan.currency!=='EUR')
   throw Error('FIXTURE_ORDER_SCOPE_INVALID');
  const scope=validateScope({domains:1,languages:1,currencies:1,environments:1,
   urls:plan.urls.length,skus:plan.skus.length,journeys:plan.journeys.length,retests:plan.retests});
  const quote=draftQuote({sku:'ECJA-099',version:1,scope});
  if(!isDeepStrictEqual(quote,plan.quote))throw Error('FIXTURE_ORDER_QUOTE_MISMATCH');
  return scope;
 }
 if(!Array.isArray(cases)||!cases.length||cases.some(c=>typeof c.path!=='string'))
  throw Error('FIXTURE_ORDER_SCOPE_INVALID');
 const skus=new Set(cases.map(c=>c.business?.expected?.sku).filter(Boolean));
 return validateScope({domains:1,languages:1,currencies:1,environments:1,
  urls:new Set(cases.map(c=>c.path)).size,skus:Math.max(1,skus.size),journeys:1,retests:0});
}
module.exports={fixtureOrderScope};
