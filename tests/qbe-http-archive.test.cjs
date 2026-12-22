const test=require('node:test');
const assert=require('node:assert/strict');
const {importHttpArchive}=require('../lib/qbe-http-archive.cjs');
test('offline HTTP Archive adapter denies unverified or paid queries',()=>{
 const rows=[{url:'https://example.org/a'},{url:'https://example.org/b'}];
 const policy={termsReviewed:true,freeVerified:true,costCents:0,snapshot:'2025-07-01'};
 assert.equal(importHttpArchive(rows,policy).length,1);
 assert.equal(importHttpArchive(rows,policy)[0].liveAuthorized,false);
 assert.throws(()=>importHttpArchive(rows,{...policy,costCents:1}));
 assert.throws(()=>importHttpArchive(rows,{...policy,freeVerified:false}));
});
