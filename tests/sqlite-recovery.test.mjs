import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import storeModule from '../lib/qbe-store.cjs';
import recovery from '../lib/qbe-sqlite-recovery.cjs';
test('instance backup and migrated restore verify hash and exact tenant set without overwriting',async t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-recovery-'));
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const source=path.join(dir,'source.sqlite'),snapshot=path.join(dir,'backup.sqlite'),dest=path.join(dir,'restored.sqlite');
 const a={tenantId:'tenant_a',orderId:'order_a',runId:'run_a'},b={tenantId:'tenant_b',orderId:'order_b',runId:'run_b'};
 let store=storeModule.openStore(source);
 store.put(a,{value:'A'});store.put(b,{value:'B'});store.close();
 // Construct a genuine v19 database to exercise migrations on restore.
 const db=new DatabaseSync(source);
 db.exec('DROP TABLE fixture_billing_events; DROP TABLE fixture_billing_accounts; DROP TABLE delivery_review_events; DROP TABLE fixture_discovery_pages; DROP TABLE fixture_live_progress; DROP TABLE fixture_retest_jobs; DROP TABLE fixture_resource_usage; DROP TABLE fixture_execution_grants; DROP TABLE publication_intents; PRAGMA user_version=19');
 db.close();
 await assert.rejects(recovery.backupInstance({source,destination:snapshot,expectedTenantIds:['tenant_a']}),/TENANT_SET_MISMATCH/);
 assert.equal(fs.existsSync(snapshot),false);
 const receipt=await recovery.backupInstance({source,destination:snapshot,expectedTenantIds:['tenant_a','tenant_b']});
 assert.equal(receipt.version,19);
 assert.throws(()=>recovery.restoreInstance({source:snapshot,destination:dest,expectedSha256:'0'.repeat(64),
  expectedTenantIds:['tenant_a','tenant_b']}),/HASH_MISMATCH/);
 assert.throws(()=>recovery.restoreInstance({source:snapshot,destination:dest,expectedSha256:receipt.sha256,
  expectedTenantIds:['tenant_a']}),/TENANT_SET_MISMATCH/);
 const restored=recovery.restoreInstance({source:snapshot,destination:dest,expectedSha256:receipt.sha256,
  expectedTenantIds:['tenant_a','tenant_b']});
 assert.equal(restored.beforeVersion,19);assert.equal(restored.version,storeModule.SCHEMA_VERSION);assert.ok(restored.version>=28);
 store=storeModule.openStore(dest);
 try{
  assert.deepEqual(store.get(a),{value:'A'});assert.deepEqual(store.get(b),{value:'B'});
  assert.equal(store.get({...a,tenantId:'tenant_b'}),null);
 }finally{store.close();}
 assert.throws(()=>recovery.restoreInstance({source:snapshot,destination:dest,expectedSha256:receipt.sha256,
  expectedTenantIds:['tenant_a','tenant_b']}),/DESTINATION/);
 assert.equal(recovery.inspectSnapshot(source).version,19,'source remains unchanged');
});
