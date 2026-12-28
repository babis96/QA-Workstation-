const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {openStore}=require('../lib/qbe-store.cjs');
const proof=require('../fixtures/qbe/common-crawl-proof.json');
test('restore five fixture observations and replay source adapters',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-replay-'));
 const file=path.join(dir,'store.sqlite');let s=openStore(file);
 try{
 const lines=proof.observations.map(r=>JSON.stringify(r)).join('\n');
 const policy={indexId:proof.indexId,sourceUrl:proof.sourceUrl,termsReviewed:true};
 assert.equal(s.importArchive(lines,policy).inserted,5);
 assert.equal(s.importArchive(lines,policy).inserted,0);
 const rows=[{url:'https://example.org'}];
 const h={termsReviewed:true,freeVerified:true,costCents:0,snapshot:'2025-07-01'};
 const d={sourceId:'fixture',licenseReviewed:true,optInVerified:true};
 assert.equal(s.importSource('http-archive',rows,h).inserted,1);
 assert.equal(s.importSource('directory',rows,d).inserted,1);
 assert.equal(s.importSource('directory',rows,d).inserted,0);
 s.close();s=openStore(file);assert.equal(s.archiveCount(),5);assert.equal(s.sourceCount(),2);
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
