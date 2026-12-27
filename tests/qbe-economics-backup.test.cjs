const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {DatabaseSync,backup}=require('node:sqlite');
const {openStore}=require('../lib/qbe-store.cjs');
test('SQLite online backup preserves idempotent economics and tenant isolation',async()=>{
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qbe-backup-'));
 const source=path.join(dir,'source.sqlite'),dest=path.join(dir,'backup.sqlite');
 const c={tenantId:'fixture',orderId:'order',runId:'run'};
 let store,raw,restored;
 try{
 store=openStore(source);
 assert.equal(store.recordEconomics(c,'manual-review',42),true);
 assert.equal(store.recordEconomics(c,'manual-review',42),false);
 assert.throws(()=>store.recordEconomics(c,'manual-review',43));
 assert.throws(()=>store.recordEconomics(c,'paid',1,1));
 raw=new DatabaseSync(source);
 await backup(raw,dest);
 restored=openStore(dest);
 assert.equal(restored.economicsSummary('fixture').laborSeconds,42);
 assert.equal(restored.economicsSummary('other').laborSeconds,0);
 assert.equal(restored.recordEconomics(c,'manual-review',42),false);
 assert.equal(store.recordEconomics(c,'later',10),true);
 assert.equal(restored.economicsSummary('fixture').laborSeconds,42);
 }finally{restored?.close();raw?.close();store?.close();fs.rmSync(dir,{recursive:true,force:true});}
});
