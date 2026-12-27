'use strict';
// A code at the start of an assertion identifies the reported check.
// Unlabelled errors remain unclassified.
const fields=Object.freeze({
 'CART-SKU':'sku','CART-VARIANT':'variant','CART-QUANTITY':'quantity',
 'CART-CURRENCY':'currency','CART-SUBTOTAL':'subtotal','CART-TOTAL':'total',
 'CART-PRICE':'price','CART-TAX':'tax','CART-SHIPPING':'shipping',
 'CART-DISCOUNT':'discount','CART-PRECISION':'precision','CART-STOCK':'stock',
 'CHECKOUT-ENTRY':null,'CHECKOUT-FORM':null,'SELECTOR-VISIBILITY':null
});
function classifyLegacyFailure(error){
 const text=typeof error==='string'?error.slice(0,16384).replace(/\u001b\[[0-9;]*m/g,''):'';
 const candidate=/^\s*(?:Error:\s*)?([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+)\b/.exec(text)?.[1];
 if(!candidate||!Object.hasOwn(fields,candidate))
  return {code:null,field:null,reason:'UNCLASSIFIED_TEST_FAILURE'};
 return {code:candidate,field:fields[candidate],reason:'REPORTED_'+candidate.replace(/-/g,'_')};
}
module.exports={classifyLegacyFailure};
