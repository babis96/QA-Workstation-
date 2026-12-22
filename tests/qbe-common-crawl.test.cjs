const test=require('node:test');
const assert=require('node:assert/strict');
const {importIndex}=require('../lib/qbe-common-crawl.cjs');
test('offline archive import preserves provenance without granting live access',()=>{
 const policy={indexId:'CC-MAIN-2026-01',sourceUrl:'https://index.commoncrawl.org/CC-MAIN-2026-01-index',termsReviewed:true};
 const row={url:'https://merchant.invalid/shop',timestamp:'20260101000000',status:'200',digest:'synthetic'};
 const result=importIndex(JSON.stringify(row),policy);
 assert.equal(result[0].domain,'merchant.invalid');
 assert.equal(result[0].liveAuthorized,false);
 assert.equal(result[0].country,null);
 assert.deepEqual(result,importIndex(JSON.stringify(row),policy));
 assert.throws(()=>importIndex(JSON.stringify(row),{...policy,termsReviewed:false}));
 assert.throws(()=>importIndex(JSON.stringify({...row,url:'file:///secret'}),policy));
 assert.throws(()=>importIndex(JSON.stringify(row),{...policy,sourceUrl:'https://other.invalid'}));
});
