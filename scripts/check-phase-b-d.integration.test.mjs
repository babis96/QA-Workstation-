import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'node:http';
import { createHmac, createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { prepareOnboarding } from '../lib/qbe-onboarding.cjs';
import { contract, draftQuote, assertSaleAllowed } from '../lib/qbe-product-contract.cjs';
import { assertFixtureTarget, fixtureRequestAllowed } from '../lib/qbe-execution-gateway.mjs';
import { withReservedRunner } from '../lib/qbe-reserved-runner.mjs';
import { evaluateAction } from '../lib/onboarding/permission-guard.mjs';
import { inspectExportPrivacy } from '../dashboard/privacy-guard.mjs';
import productionGuard from '../lib/prod-guard.cjs';

const require = createRequire(import.meta.url);
const { openStore } = require('../lib/qbe-store.cjs');
const { canonicalScopeDigest, inspectPackage } = require('../lib/qbe-delivery.cjs');
const sha = value => createHash('sha256').update(value).digest('hex');
// A small valid PDF for the publication privacy checks.
function fixturePdf(text){
 const escaped=text.replace(/[\\()]/g,'\\$&'),stream='BT /F1 12 Tf 72 720 Td ('+escaped+') Tj ET\n';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'endstream'];
 let pdf='%PDF-1.4\n',offsets=[0];
 for(const [i,obj] of objects.entries()){offsets.push(Buffer.byteLength(pdf));pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';}
 const xref=Buffer.byteLength(pdf);pdf+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n';
 for(const offset of offsets.slice(1))pdf+=String(offset).padStart(10,'0')+' 00000 n \n';
 pdf+='trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 return Buffer.from(pdf);
}

test('Phase B-C permission and production policies fail closed on invalid budgets and scope', () => {
  const scope = { tenantId: 'tenant_a', orderId: 'order_a', runId: 'run_a' };
  const permission = {
    status: 'ACTIVE', expiresAt: new Date(Date.now() + 60_000).toISOString(),
    allowedOrigins: ['https://shop.example.invalid'], maxPages: 2, minNavIntervalMs: 1000, scope,
  };
  const action = { url: 'https://shop.example.invalid/products', scope };
  assert.equal(evaluateAction(permission, action).allowed, true);
  assert.equal(evaluateAction(permission, { ...action, scope: { ...scope, tenantId: 'tenant_b' } }).reason, 'SCOPE_MISMATCH');
  assert.equal(evaluateAction({ ...permission, maxPages: NaN }, action).reason, 'PAGE_BUDGET_INVALID');
  assert.equal(evaluateAction(permission, action, { pagesVisited: NaN }).reason, 'PAGE_BUDGET_INVALID');
  assert.equal(evaluateAction({ ...permission, maxPages: 0 }, action).reason, 'MAX_PAGES_REACHED');
  assert.equal(evaluateAction({ ...permission, minNavIntervalMs: -1 }, action).reason, 'RATE_LIMIT_INVALID');
  assert.equal(evaluateAction(permission, action, { executionStopped: true }).reason, 'EXECUTION_STOPPED');
  assert.equal(evaluateAction({ ...permission, allowWriteMethods: true }, { ...action, method: 'TRACE' }).reason, 'METHOD_NOT_ALLOWED');

  const baseline = { userAgent: 'QA-Workstation-Monitor/fixture' };
  assert.equal(productionGuard.evaluateProdRequest({ ...baseline, requestCountInWindow: NaN }).allowed, false);
  assert.equal(productionGuard.evaluateProdRequest({ ...baseline, maxRequestsPerMinute: 0 }).allowed, false);
  const monitored = productionGuard.evaluateProdRequest({ ...baseline, analyticsOptOutHeader: '0' });
  assert.equal(monitored.headers['X-Analytics-Opt-Out'], '1');
  assert.equal(productionGuard.evaluateProdRequest({ ...baseline, method: 'TRACE' }).allowed, false);
});

test('Phase D privacy inspection scans nested exports and permits explicit redaction markers', () => {
  assert.equal(inspectExportPrivacy({ rows: [{ headers: { Authorization: 'Basic dXNlcjpwYXNzd29yZA==' } }] }).safe, false);
  assert.equal(inspectExportPrivacy({ metadata: { cookie: 'session=CANARY_SECRET_VALUE' } }).safe, false);
  assert.equal(inspectExportPrivacy({ text: 'https://user:pass@example.invalid/report' }).safe, false);
  assert.equal(inspectExportPrivacy({ text: 'api_key=synthetic12345', slug: 'tenant-b', expectedSlug: 'tenant-a' }).findings.length, 2);
  assert.equal(inspectExportPrivacy({ headers: { Authorization: 'Bearer [REDACTED]' }, note: 'Customer token [REDACTED]' }).safe, true);
});

test('Phase B-D fixture flow binds quote, guarded execution and approved delivery to one scope', async t => {
  const root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'qbe-phase-b-d-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  const scope = { tenantId: 'tenant_a', orderId: 'order_a', runId: 'run_a' };
  const quote = draftQuote({ sku: contract.sku, version: contract.version, scope: contract.limits });
  assert.equal(quote.currency, 'EUR');
  assert.equal(quote.saleEnabled, false);
  assert.throws(assertSaleAllowed, /QBE_SALE_BLOCKED/);

  const onboarding = prepareOnboarding({
    scope: contract.limits,
    authorityVerified: true,
    preflightPassed: true,
    selectorsVerified: true,
    businessRulesVerified: true,
  });
  assert.equal(onboarding.state, 'fixture_review_ready');
  assert.equal(onboarding.executionAuthorized, false);
  assert.equal(onboarding.liveAuthorized, false);

  const storePath = path.join(root, 'state.sqlite');
  let store = openStore(storePath);
  assert.equal(store.createFixtureOrder(scope), true);
  store.advanceFixtureOrder(scope, 'reviewed');
  const paymentKey = '0123456789abcdef0123456789abcdef';
  const rawEvent = JSON.stringify({
    mode: 'fixture', type: 'fixture.payment', eventId: 'event_a', orderId: scope.orderId,
    timestamp: Date.now(), amountCents: 9900, currency: 'EUR',
  });
  const signature = createHmac('sha256', paymentKey).update(rawEvent).digest('hex');
  assert.equal(store.applyFixturePayment(scope, rawEvent, signature, paymentKey), true);
  assert.equal(store.applyFixturePayment(scope, rawEvent, signature, paymentKey), false, 'a replayed signed event is idempotent');
  assert.deepEqual(store.getFixturePaymentStatus(scope), { state: 'fixture-paid', orders: 1, realPayment: false });
  const secondOrder = { ...scope, orderId: 'order_b' };
  assert.equal(store.createFixtureOrder(secondOrder), true);
  store.advanceFixtureOrder(secondOrder, 'reviewed');
  const collidingEvent = JSON.stringify({
    mode: 'fixture', type: 'fixture.payment', eventId: 'event_a', orderId: secondOrder.orderId,
    timestamp: Date.now(), amountCents: 9900, currency: 'EUR',
  });
  const collidingSignature = createHmac('sha256', paymentKey).update(collidingEvent).digest('hex');
  assert.throws(() => store.applyFixturePayment(secondOrder, collidingEvent, collidingSignature, paymentKey), /event_collision/);
  assert.equal(store.getFixturePaymentStatus(secondOrder).state, 'reviewed', 'event collision cannot advance another order');
  store.close();

  let hits = 0;
  const server = createServer((req, res) => {
    hits++;
    if (req.method === 'GET' && req.url === '/read') {
      res.writeHead(200, { 'content-type': 'text/plain' });
      res.end('fixture-ok');
      return;
    }
    res.writeHead(200);
    res.end('unexpected');
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const target = `http://127.0.0.1:${server.address().port}`;
  const policyPath = path.join(root, 'policy.json');
  const testScopePath = path.join(root, 'test-scope.json');
  const testScope = { target, paths: ['/read'], currency: 'EUR' };
  fs.writeFileSync(testScopePath, JSON.stringify(testScope), { mode: 0o600 });
  const policy = {
    scope, storePath, testScopePath,
    request: { requests: 2, bytes: 1024, costCents: 0, freeVerified: true },
    limits: { requests: 2, bytes: 1024, active: 1 },
  };
  fs.writeFileSync(policyPath, JSON.stringify(policy), { mode: 0o600 });
  const priorPolicy = process.env.QBE_LOCAL_POLICY;
  process.env.QBE_LOCAL_POLICY = policyPath;
  try {
    assert.equal(assertFixtureTarget(target).origin, target);
    assert.equal(fixtureRequestAllowed(target, `${target}/read`, 'GET'), true);
    assert.equal(fixtureRequestAllowed(target, `${target}/read`, 'POST'), false);
    assert.throws(() => assertFixtureTarget('https://example.com'), /QBE_EXTERNAL_EXECUTION_BLOCKED/);
    const execution = await withReservedRunner(target, async ({ fetch }) => {
      const response = await fetch(`${target}/read`);
      assert.equal(response.status, 200);
      const body = await response.text();
      let blockedWrite = '';
      try { await fetch(`${target}/read`, { method: 'POST' }); }
      catch (error) { blockedWrite = error.message; }
      return { body, blockedWrite };
    });
    assert.equal(execution.body, 'fixture-ok');
    assert.equal(execution.blockedWrite, 'QBE_METHOD_BLOCKED');
    assert.equal(hits, 1, 'a blocked write must not reach the fixture server');
  } finally {
    if (priorPolicy === undefined) delete process.env.QBE_LOCAL_POLICY;
    else process.env.QBE_LOCAL_POLICY = priorPolicy;
  }

  const scopeDigest = canonicalScopeDigest(testScope);
  const resultsPath = path.join(root, 'results.json');
  fs.writeFileSync(resultsPath, JSON.stringify({ synthetic: true, scope }));
  const resultsDigest = sha(fs.readFileSync(resultsPath));
  const makePackage = (directory, manifestScope, pdfText='Fixture QA report') => {
    fs.mkdirSync(directory);
    const files = {};
    for (const [name, content] of [['index.html', '<h1>Fixture QA report</h1>'], ['report.pdf', fixturePdf(pdfText)]]) {
      fs.writeFileSync(path.join(directory, name), content, { mode: 0o600 });
      files[name] = sha(content);
    }
    fs.writeFileSync(path.join(directory, 'receipt.json'), JSON.stringify({
      version: 1, scope: manifestScope, scopeDigest, site: 'Fixture', run: resultsDigest, files,
    }), { mode: 0o600 });
    return sha(fs.readFileSync(path.join(directory, 'receipt.json')));
  };
  const publish = (destination, approved) => spawnSync(process.execPath, [
    path.join(path.dirname(new URL(import.meta.url).pathname), 'client-report.mjs'),
    resultsPath, 'Fixture', destination,
  ], {
    cwd: path.dirname(path.dirname(new URL(import.meta.url).pathname)),
    encoding: 'utf8',
    timeout: 20000,
    env: { ...process.env, QBE_LOCAL_POLICY: policyPath, QBE_PUBLISH_APPROVED: approved ? '1' : '0' },
  });

  const unapproved = path.join(root, 'unapproved');
  const unapprovedPending = `${unapproved}.pending`;
  const unapprovedDigest = makePackage(unapprovedPending, scope);
  const denied = publish(unapproved, true);
  assert.equal(denied.status, 1);
  assert.match(denied.stderr, /approval_required/);
  assert.equal(fs.existsSync(unapproved), false);

  store = openStore(storePath);
  assert.equal(store.approveDelivery(scope, unapprovedDigest, 'operator_a'), true);
  const first = publish(unapproved, true);
  assert.equal(first.status, 0, first.stderr);
  assert.equal(inspectPackage(unapproved).length, 64);
  assert.equal(store.recordDelivery(scope, unapprovedDigest, scopeDigest), false);

  const foreign = { ...scope, tenantId: 'tenant_b' };
  const crossTenant = path.join(root, 'cross-tenant');
  const crossTenantPending = `${crossTenant}.pending`;
  const foreignDigest = makePackage(crossTenantPending, foreign);
  assert.equal(store.approveDelivery(scope, foreignDigest, 'operator_a'), true);
  const rejected = publish(crossTenant, true);
  assert.equal(rejected.status, 1);
  assert.match(rejected.stderr, /delivery_scope_mismatch/);
  assert.equal(fs.existsSync(crossTenant), false);
  assert.equal(fs.existsSync(crossTenantPending), true);
  const leakDestination=path.join(root,'leaking-pdf'),leakPending=leakDestination+'.pending';
  const leakDigest=makePackage(leakPending,scope,'Authorization: Bearer CANARY_119');
  assert.equal(store.approveDelivery(scope,leakDigest,'operator_a'),true);
  const leak=publish(leakDestination,true);
  assert.equal(leak.status,1);
  assert.match(leak.stderr,/CLIENT_ARTIFACT_PRIVACY_REVIEW_REQUIRED/);
  assert.equal(fs.existsSync(leakDestination),false);
  assert.equal(fs.existsSync(leakPending),true);
  store.close();
});
