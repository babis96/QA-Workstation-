const test=require('node:test');
const assert=require('node:assert/strict');
const {scoreCandidate,countryPolicy,contactEligibility}=require('../lib/qbe-lead-policy.cjs');
test('review priority never grants outreach',()=>{
 assert.deepEqual(scoreCandidate({status:'recent',platform:'shopify',verifiedFindingCount:100}),{score:100,purpose:'manual-review-priority',contactAuthorized:false,liveAuthorized:false});
 assert.throws(()=>scoreCandidate({verifiedFindingCount:-1}));
 assert.equal(countryPolicy('__proto__').status,'unknown');
 for(const country of ['GR','IT','DE','FR','GB','unknown'])assert.equal(contactEligibility({country,suppressed:false,consent:true}).allowed,false);
 assert.equal(contactEligibility({country:'GR',suppressed:true,consent:true}).reason,'suppression_unknown_or_active');
});
