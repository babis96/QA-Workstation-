const test=require('node:test');
const assert=require('node:assert/strict');
const {importDirectory}=require('../lib/qbe-directory-import.cjs');
test('directory import requires review and strips contact data',()=>{
 const rows=[{url:'https://example.org/a',email:'fixture@invalid.test'},{url:'https://example.org/b'}];
 const policy={sourceId:'synthetic',licenseReviewed:true,optInVerified:true};
 assert.deepEqual(importDirectory(rows,policy),[{domain:'example.org',sourceId:'synthetic',mode:'directory-only',liveAuthorized:false,contactAuthorized:false}]);
 assert.throws(()=>importDirectory(rows,{...policy,optInVerified:false}));
 assert.throws(()=>importDirectory(rows,{...policy,licenseReviewed:false}));
});
