const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
test('archive import survives reopen and deduplicates replay',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-archive-'));
 const file=path.join(dir,'archive.sqlite');
 const policy={indexId:'CC-MAIN-2026-01',sourceUrl:'https://index.commoncrawl.org/CC-MAIN-2026-01-index',termsReviewed:true};
 const row=JSON.stringify({url:'https://merchant.invalid/shop',timestamp:'20260101000000',status:'200',digest:'synthetic'});
 let store=openStore(file);
 try{
  assert.deepEqual(store.importArchive(row+'\n'+row,policy),{received:2,inserted:1,duplicates:1});
  store.close();store=openStore(file);
  assert.equal(store.archiveCount(),1);
  assert.deepEqual(store.importArchive(row,policy),{received:1,inserted:0,duplicates:1});
  assert.throws(()=>store.importArchive(row.replace('merchant','another')+'\n{}',policy));
  assert.equal(store.archiveCount(),1);
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
