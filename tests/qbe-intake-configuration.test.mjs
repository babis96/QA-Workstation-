import test from 'node:test';
import assert from 'node:assert/strict';
import {draftIntakeConfiguration} from '../lib/onboarding/intake-configuration.mjs';
const input={stagingUrl:'https://shop.example.test/',allowedOrigins:['https://shop.example.test'],authorizationReference:'fixture',authorizationExpiry:'2027-01-01',sku:'A',variant:'default',quantity:1,expectedSubtotal:'99',currency:'EUR',taxRule:'excluded',shippingRule:'fixed',couponRule:'percent',safeStop:'before payment',testAccountRequired:false,financialRules:{currency:'EUR',unitCents:9900,maxQuantity:1,shippingCents:350,freeShippingThresholdCents:10000,vatPercent:22,shippingBasis:'after-discount',taxMode:'exclusive-shipping-untaxed',discountPercents:[0,10]}};
const scope={tenantId:'a',orderId:'order',runId:'run'},now=Date.parse('2026-12-22');
test('draft configuration preserves declared rules and isolates tenant scopes',()=>{
 const a=draftIntakeConfiguration(input,scope,now),b=draftIntakeConfiguration(input,{...scope,tenantId:'b'},now);
 assert.notEqual(a.scopeDigest,b.scopeDigest);
 assert.equal(a.executionAuthorized,false);assert.equal(a.liveAuthorized,false);
 const rules=a.configuration.sites[0].checkoutScope.journeys[0].businessRules.financialRules;
 assert.deepEqual(rules,input.financialRules);rules.shippingCents=999;
 assert.equal(b.configuration.sites[0].checkoutScope.journeys[0].businessRules.financialRules.shippingCents,350);
 assert.equal(input.financialRules.shippingCents,350);
 assert.deepEqual(a.configuration.sites[0].checkoutScope.journeys[0].selectors,{});
});
test('inconsistent financial rules never produce configuration',()=>{
 const r=draftIntakeConfiguration({...input,financialRules:{...input.financialRules,unitCents:1}},scope,now);
 assert.equal(r.configuration,null);assert.equal(r.executionAuthorized,false);
});
