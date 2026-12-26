import {executeFixtureOrder,prepareFixtureOrder} from './phase-eh-service.mjs';
// T013 is restricted to the approved loopback fixture path.
export const t013Registration=Object.freeze({caseId:'ECJA-T013',runnerId:'ecja-t013-fixture',mode:'local-fixture'});
export function t013Cases(){
 return [{id:'t013',path:'/product/t42',selector:'#product-title',business:{oracleRef:'t013-product-v1',
  expected:{productTitle:'T42',sku:'T42',priceMinor:2400,currency:'EUR'},
  uiSelectors:{productTitle:'#product-title',sku:'#sku',priceMinor:'#price',currency:'#currency'},
  apiPath:'/api/product/t42'
 }}];
}
export function prepareT013(args){
 return prepareFixtureOrder({...args,cases:t013Cases()});
}
export function runT013(args){
 return executeFixtureOrder({...args,cases:t013Cases()});
}
