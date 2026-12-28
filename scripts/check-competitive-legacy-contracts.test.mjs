import test from 'node:test';
import assert from 'node:assert/strict';
import a11y from '../lib/a11y-consent.cjs';
import account from '../lib/account-readiness.cjs';
import analytics from '../lib/analytics-guard.cjs';
import api from '../lib/api-contract.cjs';
test('legacy consent and missing labels',()=>{
 assert.equal(a11y.evaluateA11yAndConsent().ok,true);
 assert.deepEqual(a11y.evaluateA11yAndConsent({loadedTrackers:['fixture'],missingFormLabels:['email']}).issues.map(x=>x.code),['CONSENT-TRACKERS-AFTER-REJECT','WCAG-MISSING-LABEL']);
});
test('legacy account expiry boundary and lock',()=>{
 assert.equal(account.evaluateAccountExpiry({expiresAt:101,now:100}).runnable,true);
 assert.equal(account.evaluateAccountExpiry({expiresAt:100,now:100}).state,'account-expired');
 assert.equal(account.evaluateAccountExpiry({locked:true}).state,'account-locked');
});
test('legacy analytics consent duplicate and amount',()=>{
 const e={event:'purchase',value:10,currency:'EUR',transactionId:'fixture'};
 assert.equal(analytics.validateAnalyticsEvents([e],{consentGranted:true,expectedTotal:10}).ok,true);
 assert.match(analytics.validateAnalyticsEvents([e]).errors[0],/NO-CONSENT/);
 const r=analytics.validateAnalyticsEvents([e,e],{consentGranted:true,expectedTotal:11});
 assert.ok(r.errors.some(x=>x.includes('DUPLICATE-PURCHASE')));assert.ok(r.errors.some(x=>x.includes('AMOUNT-MISMATCH')));
});
test('legacy API contract type status and header',()=>{
 const check={expectedStatus:200,expectedTypes:{price:'number'},expectedHeaders:{'content-type':'application/json'}};
 const response={status:200,jsonBody:{price:10},headers:{'Content-Type':'application/json; charset=utf-8'}};
 assert.equal(api.validateContractResult(check,response).ok,true);
 const r=api.validateContractResult(check,{status:500,jsonBody:{price:'10'},headers:{}});
 assert.equal(r.errors.length,3);assert.equal(r.ok,false);
});
