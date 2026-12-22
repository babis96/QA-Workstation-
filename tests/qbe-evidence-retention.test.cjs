const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {openStore}=require('../lib/qbe-store.cjs');
const {prepareFixtureEvidence}=require('../lib/qbe-fixture-evidence.cjs');
test('evidence replay preserves run and expired rows disappear on reopen',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-retention-'));
 const file=path.join(dir,'store.sqlite');let s=openStore(file);
 const scope={tenantId:'tenant',orderId:'order',runId:'run'};
 try{
 s.put(scope,{original:true});
 const rows=prepareFixtureEvidence([{rule:'broken-link',target:'/fixture'}],scope).evidence;
 assert.equal(s.putFixtureEvidence(scope,rows),1);
 assert.equal(s.putFixtureEvidence(scope,rows),0);
 assert.deepEqual(s.get(scope),{original:true});
 assert.equal(s.getFixtureEvidence({...scope,tenantId:'other'}).length,0);
 assert.throws(()=>s.putFixtureEvidence({...scope,tenantId:'other'},rows));
 s.close();
 const db=new DatabaseSync(file);db.exec("UPDATE fixture_evidence SET expires_at='2000-01-01T00:00:00.000Z'");db.close();
 s=openStore(file);assert.equal(s.getFixtureEvidence(scope).length,0);assert.deepEqual(s.get(scope),{original:true});
 }finally{s.close();fs.rmSync(dir,{recursive:true,force:true});}
});
