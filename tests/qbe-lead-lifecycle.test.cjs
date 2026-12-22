const test=require('node:test');
const assert=require('node:assert/strict');
const {transitionLead,reviewPolicy,prepareManualReview}=require('../lib/qbe-lead-lifecycle.cjs');
test('manual-only lifecycle cannot escalate to outreach',()=>{
 assert.equal(transitionLead('discovered','reviewed').contactAuthorized,false);
 assert.throws(()=>transitionLead('discovered','drafted'));
 assert.throws(()=>transitionLead('drafted','sent'));
 assert.throws(()=>transitionLead('__proto__','reviewed'));
 assert.equal(reviewPolicy({approved:true,expiresAt:'2020-01-01'}).status,'blocked');
 assert.equal(reviewPolicy({approved:true,expiresAt:'2099-01-01'}).outreachAllowed,false);
 for(const key of ['bulk','guessedAddress','tracking'])assert.throws(()=>prepareManualReview({channel:'phone',[key]:true}));
 assert.throws(()=>prepareManualReview({channel:'email'}));
 assert.equal(prepareManualReview({channel:'phone'}).contactAuthorized,false);
});
