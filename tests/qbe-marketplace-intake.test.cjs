const test=require('node:test');
const assert=require('node:assert/strict');
const {reviewMarketplaceIntake}=require('../lib/qbe-marketplace-intake.cjs');
const fixture={stagingUrl:'https://shop.example.test/cart',allowedOrigins:['https://shop.example.test'],authorizationReference:'fixture',authorizationExpiry:'2027-01-01',sku:'T42',variant:'M',quantity:2,expectedSubtotal:'24.00',currency:'EUR',taxRule:'included',shippingRule:'fixed',couponRule:'none',safeStop:'before payment',testAccountRequired:false};
test('complete intake is only a draft, never execution or sale authority',()=>{
 const r=reviewMarketplaceIntake(fixture,Date.parse('2026-12-22'));
 assert.equal(r.state,'operator_review_required');
 assert.deepEqual(r.missing,[]);assert.deepEqual(r.invalid,[]);
 for(const k of ['liveAuthorized','executionAuthorized','saleEnabled'])assert.equal(r[k],false);
 assert.ok(r.exceptions.includes('authority_verification_required'));
});
test('missing fields, invalid origins, credentials and spoofed approval are rejected',()=>{
 assert.equal(reviewMarketplaceIntake().state,'needs_intake');
 for(const patch of [{quantity:0},{expectedSubtotal:'NaN'},{allowedOrigins:['https://other.example.test']},{stagingUrl:'https://user:pass@shop.example.test/cart'},{authorizationExpiry:'2027-02-30'}])assert.equal(reviewMarketplaceIntake({...fixture,...patch},Date.parse('2026-12-22')).state,'needs_intake');
 assert.throws(()=>reviewMarketplaceIntake({...fixture,authorityVerified:true}));
 assert.throws(()=>reviewMarketplaceIntake({...fixture,password:'fixture'}));
 assert.ok(reviewMarketplaceIntake({...fixture,testAccountRequired:true}).exceptions.includes('private_secret_setup_required'));
});

test('expiry boundary is inclusive through the stated UTC date',()=>{
 assert.equal(reviewMarketplaceIntake(fixture,Date.parse('2027-01-01T23:59:59.999Z')).state,'operator_review_required');
 assert.ok(reviewMarketplaceIntake(fixture,Date.parse('2027-01-02T00:00:00Z')).invalid.includes('authorizationExpiry'));
});
