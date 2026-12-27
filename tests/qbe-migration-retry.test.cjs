const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { openStore, SCHEMA_VERSION } = require('../lib/qbe-store.cjs');

test('failed v19 upgrade rolls back DDL, version and evidence cleanup before retry', t => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(require('node:os').tmpdir()), 'qbe-retry-'));
  const file = path.join(dir, 'store.sqlite');
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  const scope = {tenantId:'fixture', orderId:'legacy', runId:'run'};
  const digest = 'a'.repeat(64);
  const store = openStore(file);
  try { store.approveDelivery(scope, digest, 'operator'); }
  finally { store.close(); }

  function inspect(fn) {
    const db = new DatabaseSync(file);
    try { fn(db); } finally { db.close(); }
  }
  inspect(db => db.exec(`
    DROP TABLE fixture_billing_events; DROP TABLE fixture_billing_accounts; DROP TABLE delivery_review_events; DROP TABLE fixture_discovery_pages; DROP TABLE fixture_live_progress; DROP TABLE fixture_retest_jobs; DROP TABLE fixture_resource_usage; DROP TABLE fixture_execution_grants; DROP TABLE publication_intents;
    PRAGMA user_version=19;
    INSERT INTO fixture_evidence(tenant,ord,run,evidence_id,expires_at,payload)
      VALUES ('fixture','legacy','run','expired','2000-01-01','{}'),
             ('fixture','legacy','run','active','2999-01-01','{}');
    CREATE TRIGGER simulate_failure BEFORE DELETE ON fixture_evidence
      BEGIN SELECT RAISE(ABORT,'cleanup_failed'); END;
  `));
  assert.throws(() => openStore(file), /cleanup_failed/);
  inspect(db => {
    assert.equal(db.prepare('PRAGMA user_version').get().user_version, 19);
    assert.equal(db.prepare("SELECT 1 FROM sqlite_schema WHERE name='publication_intents'").get(), undefined);
    assert.equal(db.prepare('SELECT count(*) AS n FROM fixture_evidence').get().n, 2);
    db.exec('DROP TRIGGER simulate_failure');
  });
  const recovered = openStore(file);
  try { assert.ok(recovered.getDeliveryApproval(scope, digest)); }
  finally { recovered.close(); }
  inspect(db => {
    assert.equal(db.prepare('PRAGMA user_version').get().user_version, SCHEMA_VERSION);
    assert.equal(db.prepare('SELECT count(*) AS n FROM publication_intents').get().n, 0);
    assert.deepEqual(db.prepare('SELECT evidence_id FROM fixture_evidence').all().map(row => row.evidence_id), ['active']);
    assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  });
});
