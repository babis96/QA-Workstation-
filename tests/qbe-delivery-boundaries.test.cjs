const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { openStore, SCHEMA_VERSION } = require('../lib/qbe-store.cjs');

test('v19 upgrade preserves receipts and requires intent for new deliveries', t => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(require('node:os').tmpdir()), 'qbe-v19-'));
  const file = path.join(dir, 'store.sqlite');
  const legacy = { tenantId:'fixture', orderId:'legacy', runId:'run' };
  const next = { ...legacy, orderId:'next' };
  const digest = 'a'.repeat(64), scope = 'b'.repeat(64);
  let db;
  t.after(() => {
    db?.close();
    fs.rmSync(dir, {recursive:true, force:true});
  });
  db = openStore(file);
  db.approveDelivery(legacy, digest, 'operator');
  db.recordDelivery(legacy, digest, scope);
  db.close();
  db = new DatabaseSync(file);
  // Restore the v19 schema by removing later additive tables.
  db.exec('DROP TABLE fixture_billing_events; DROP TABLE fixture_billing_accounts; DROP TABLE delivery_review_events; DROP TABLE fixture_discovery_pages; DROP TABLE fixture_live_progress; DROP TABLE fixture_retest_jobs; DROP TABLE fixture_resource_usage; DROP TABLE fixture_execution_grants; DROP TABLE publication_intents; PRAGMA user_version=19');
  db.close();
  db = openStore(file);
  assert.equal(db.recordDelivery(legacy, digest, scope, {requireIntent:true}), false);
  assert.equal(db.claimRetest(legacy, digest, 'retry', scope), true);
  db.approveDelivery(next, digest, 'operator');
  assert.throws(() => db.recordDelivery(next, digest, scope, {requireIntent:true}), /publication_intent_required/);
  const started = db.beginPublication(next, digest, scope);
  db.close();
  db = new DatabaseSync(file);
  assert.equal(db.prepare('PRAGMA user_version').get().user_version, SCHEMA_VERSION);
  assert.deepEqual(db.prepare('SELECT ord FROM publication_intents').all().map(row => row.ord), ['next']);
  db.close();
  db = openStore(file);
  assert.equal(db.beginPublication(next, digest, scope), started);
  assert.equal(db.recordDelivery(next, digest, scope, {requireIntent:true}), true);
});

test('PDF renderer completes while denying HTTP and WebSocket traffic', async t => {
  const {createServer} = require('node:http');
  const {execFile} = require('node:child_process');
  const {promisify} = require('node:util');
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'qbe-pdf-'));
  const server = createServer((req,res) => res.end('unexpected'));
  let connections = 0;
  server.on('connection', () => connections++);
  server.on('upgrade', (req,socket) => socket.destroy());
  t.after(() => {
    server.close();
    server.closeAllConnections();
    fs.rmSync(dir, {recursive:true, force:true});
  });
  await new Promise((resolve,reject) => server.once('error',reject).listen(0,'127.0.0.1',resolve));
  const host = '127.0.0.1:' + server.address().port;
  fs.mkdirSync(path.join(dir,'docs'),{mode:0o700});
  fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify({suites:[{title:'Fixture',
    specs:[{title:'Offline',tests:[{projectName:'chromium',status:'expected',results:[{status:'passed'}],
      annotations:[{type:'checkout-scope',description:JSON.stringify({client:'fixture',environment:'local',
        origin:'http://127.0.0.1',id:'offline',variant:'default'})}]}]}]}]}),{mode:0o600});
  fs.writeFileSync(path.join(dir,'docs/index.html'), `<!doctype html>
    <main id="app">Offline QA report</main>
    <script>
      const socket = new WebSocket('ws://${host}/socket');
      const closed = new Promise(resolve => socket.onclose = resolve);
      const denied = fetch('http://${host}/probe',{mode:'no-cors'}).then(() => false, () => true);
      Promise.all([closed, denied]).then(([,blocked]) => {
        if (blocked) document.querySelector('#app').dataset.ready = 'true';
      });
    </script>`);
  const env={...process.env,QA_REPORT_SITE:'Fixture',QA_SYNTHETIC_DEMO:'1'};
  for(const key of Object.keys(env))if(/^(?:QA_PRIVATE_|QBE_)/.test(key))delete env[key];
  await promisify(execFile)(process.execPath, [path.resolve(__dirname,'../report-pdf.mjs')],
    {cwd:dir,env,timeout:45000});
  assert.equal(connections, 0);
  const pdf = fs.readFileSync(path.join(dir,'docs/report.pdf'));
  assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
  assert.ok(pdf.includes(Buffer.from('%%EOF')));
});
