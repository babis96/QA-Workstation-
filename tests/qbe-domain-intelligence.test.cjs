const test=require('node:test');
const assert=require('node:assert/strict');
const {deduplicateDomains,detectPlatform}=require('../lib/qbe-domain-intelligence.cjs');
test('offline domain dedup and platform hints',()=>{
 assert.deepEqual(deduplicateDomains(['https://EXAMPLE.org/a','http://example.org./b']),['example.org']);
 assert.throws(()=>deduplicateDomains(['https:'+'//user:pass@example.org']));
 assert.equal(detectPlatform('<script src="https://cdn.shopify.com/a.js"></script>').platform,'shopify');
 assert.equal(detectPlatform('/wp-content/plugins/woocommerce/a.js').platform,'woocommerce');
 assert.equal(detectPlatform('cdn.shopify.com /wp-content/plugins/woocommerce/').platform,null);
 assert.equal(detectPlatform('unknown').verified,false);
});
