'use strict';
const {createHash}=require('node:crypto');
const contract=Object.freeze({
 sku:'ECJA-099',version:1,currency:'EUR',priceCents:9900,
 limits:Object.freeze({domains:1,languages:1,currencies:1,environments:1,urls:30,skus:5,journeys:3,retests:1}),
 engines:Object.freeze(['chromium','firefox','webkit']),
 viewports:Object.freeze(['360x800','390x844','768x1024','1440x900']),
 deliveryTargetHours:72,retestWindowDays:30,
 exclusions:Object.freeze(['production_payment','real_order','penetration_testing','compliance_certification','guaranteed_uplift','guaranteed_bug_count','unlimited_revisions','fixes']),
 saleEnabled:false,taxApproved:false,refundTermsApproved:false
});
function validateScope(scope){
 if(!scope||typeof scope!=='object'||Array.isArray(scope)) throw Error('QBE_INVALID_SCOPE');
 const keys=Object.keys(contract.limits);
 if(Object.keys(scope).length!==keys.length||keys.some(k=>!Object.hasOwn(scope,k)||!Number.isSafeInteger(scope[k])||scope[k]<0||scope[k]>contract.limits[k])) throw Error('QBE_SCOPE_LIMIT');
 for(const k of ['domains','languages','currencies','environments','urls','skus','journeys']) if(scope[k]<1) throw Error('QBE_SCOPE_REQUIRED');
 return Object.fromEntries(keys.map(k=>[k,scope[k]]));
}
function draftQuote(input){
 if(!input||input.sku!==contract.sku||input.version!==contract.version) throw Error('QBE_UNKNOWN_CONTRACT');
 const scope=validateScope(input.scope);
 const snapshot={sku:contract.sku,version:contract.version,currency:contract.currency,priceCents:contract.priceCents,scope,deliveryTargetHours:72,retestWindowDays:30,exclusions:contract.exclusions,saleEnabled:false,refundTermsApproved:false,taxApproved:false};
 return {...snapshot,digest:createHash('sha256').update(JSON.stringify(snapshot)).digest('hex')};
}
function assertSaleAllowed(){throw Error('QBE_SALE_BLOCKED_PENDING_TAX_REFUND_AND_PILOT_APPROVAL');}
module.exports={contract,validateScope,draftQuote,assertSaleAllowed};
