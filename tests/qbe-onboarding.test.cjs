const test=require('node:test');
const assert=require('node:assert/strict');
const {prepareOnboarding}=require('../lib/qbe-onboarding.cjs');
const {contract}=require('../lib/qbe-product-contract.cjs');
test('onboarding creates exceptions and cannot authorize execution',()=>{
 const empty=prepareOnboarding();
 assert.equal(empty.exceptions.length,5);
 const ready={scope:contract.limits,authorityVerified:true,preflightPassed:true,selectorsVerified:true,businessRulesVerified:true};
 assert.equal(prepareOnboarding(ready).state,'fixture_review_ready');
 assert.equal(prepareOnboarding(ready).executionAuthorized,false);
 assert.equal(prepareOnboarding({...ready,secretReferenceRequired:true}).exceptions[0].code,'private_secret_setup_required');
 assert.throws(()=>prepareOnboarding({...ready,password:'synthetic'}));
 assert.equal(prepareOnboarding({...ready,scope:{...contract.limits,urls:31}}).state,'needs_review');
});
