const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {openStore}=require('../lib/qbe-store.cjs');
test('v1 migration preserves records and fails closed on legacy reservations',()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-migrate-'));
 const file=path.join(dir,'store.sqlite');
 const old=new DatabaseSync(file);
 old.exec("CREATE TABLE records(tenant TEXT,ord TEXT,run TEXT,payload TEXT,PRIMARY KEY(tenant,ord,run)); CREATE TABLE reservations(tenant TEXT,token TEXT,requests INTEGER,bytes INTEGER,active INTEGER,PRIMARY KEY(tenant,token)); INSERT INTO records VALUES('a','o','r','{}'); INSERT INTO reservations VALUES('a','legacy',1,1,1); PRAGMA user_version=1;");
 old.close();
 const store=openStore(file);
 const scope={tenantId:'a',orderId:'o',runId:'r'};
 try{
  assert.deepEqual(store.get(scope),{});
  assert.equal(store.release(scope,'legacy'),false);
  const review={tenantId:'a',token:'legacy',actor:'operator',reason:'Verified process stopped',confirmedStopped:true};
  assert.throws(()=>store.reconcileLegacy({...review,confirmedStopped:false}));
  assert.equal(store.reconcileLegacy({...review,tenantId:'b'}),false);
  assert.equal(store.reconcileLegacy(review),true);
  assert.equal(store.reconcileLegacy(review),false);
  assert.equal(store.reserve(scope,'new',{requests:1,bytes:1,costCents:0,freeVerified:true},{requests:2,bytes:2,active:2}),true);
  assert.equal(store.release({...scope,orderId:'other'},'new'),false);
  assert.equal(store.release({...scope,runId:'other'},'new'),false);
  assert.equal(store.release(scope,'new'),true);
  assert.equal(store.reserve(scope,'extra',{requests:1,bytes:1,costCents:0,freeVerified:true},{requests:2,bytes:2,active:2}),false);
 }finally{store.close();fs.rmSync(dir,{recursive:true,force:true});}
});
