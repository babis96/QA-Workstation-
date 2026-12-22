import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('..', import.meta.url));

const { normalizeGateResult, summarizeGates } = require(path.join(root, 'lib', 'gate-report.cjs'));
const { validateContractResult } = require(path.join(root, 'lib', 'api-contract.cjs'));
const { evaluateSecurityHeaders } = require(path.join(root, 'lib', 'security-headers.cjs'));

test('gate-report keeps GO with SKIP_ENV and switches to NO-GO on FAIL', () => {
  const goSummary = summarizeGates([
    normalizeGateResult({ id: 'TB-OPS', name: 'ops', status: 'PASS', mode: 'executed', durationMs: 12 }),
    normalizeGateResult({ id: 'TB-041', name: 'playwright', status: 'SKIP_ENV', mode: 'env-gated', reason: 'no browser' }),
  ]);
  assert.equal(goSummary.overallStatus, 'GO');
  assert.equal(goSummary.passed, 1);
  assert.equal(goSummary.skipped, 1);
  assert.equal(goSummary.failed, 0);

  const noGoSummary = summarizeGates([
    ...goSummary.gates,
    { id: 'TB-SEC', name: 'secrets', status: 'FAIL', mode: 'executed', reason: 'leak' },
  ]);
  assert.equal(noGoSummary.overallStatus, 'NO-GO');
  assert.equal(noGoSummary.failed, 1);
});

test('api-contract validates status, keys, latency, and case-insensitive headers', () => {
  const okRes = validateContractResult(
    {
      expectedStatus: 200,
      maxLatencyMs: 250,
      requiredKeys: ['status'],
      expectedHeaders: { 'Content-Type': 'application/json' },
    },
    {
      status: 200,
      latencyMs: 40,
      jsonBody: { status: 'ok' },
      headers: { 'content-type': 'application/json; charset=utf-8' },
    }
  );
  assert.equal(okRes.ok, true);

  const badRes = validateContractResult(
    { expectedStatus: 200, requiredKeys: ['status'], expectedHeaders: { 'x-frame-options': 'DENY' } },
    { status: 500, latencyMs: 10, jsonBody: {}, headers: {} }
  );
  assert.equal(badRes.ok, false);
  assert.ok(badRes.errors.some((e) => e.startsWith('status_mismatch')));
  assert.ok(badRes.errors.some((e) => e.includes('missing_key:status')));
  assert.ok(badRes.errors.some((e) => e.includes('header_mismatch:x-frame-options')));
});

test('security-headers flags missing required headers and HTTPS HSTS warning', () => {
  const failRes = evaluateSecurityHeaders({}, { isHttps: true });
  assert.equal(failRes.ok, false);
  assert.ok(failRes.missing.includes('x-content-type-options'));
  assert.ok(failRes.missing.includes('x-frame-options'));
  assert.ok(failRes.warnings.includes('missing_hsts'));

  const passRes = evaluateSecurityHeaders(
    {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'self'",
      'Strict-Transport-Security': 'max-age=31536000',
    },
    { isHttps: true }
  );
  assert.equal(passRes.ok, true);
  assert.equal(passRes.warnings.length, 0);
});


test('API rejects absent response and invalid latency evidence', () => {
  const check = { maxLatencyMs: 100 };
  assert.deepEqual(validateContractResult(check, null).errors, ['missing_response']);
  for (const latencyMs of [undefined, NaN, Infinity, -1, '10']) {
    assert.ok(validateContractResult(check, { status: 200, latencyMs }).errors.includes('invalid_latency_measurement'));
  }
  assert.equal(validateContractResult(check, { status: 200, latencyMs: 100 }).ok, true);
  assert.match(validateContractResult(check, { status: 200, latencyMs: 101 }).errors[0], /^latency_exceeded/);
  assert.ok(validateContractResult({ maxLatencyMs: -1 }, { status: 200 }).errors.includes('invalid_latency_limit'));
});

test('API requires typed and enumerated keys and exact media type', () => {
  const check = { expectedTypes: { count: 'number' }, expectedEnums: { state: ['ok'] }, expectedHeaders: { 'Content-Type': 'application/json' } };
  const good = { status: 200, jsonBody: { count: 1, state: 'ok' }, headers: { 'CONTENT-TYPE': 'Application/JSON; charset=utf-8' } };
  assert.equal(validateContractResult(check, good).ok, true);
  const bad = validateContractResult(check, { ...good, jsonBody: {}, headers: { 'content-type': 'application/jsonp' } });
  for (const e of ['missing_key:count', 'missing_key:state', 'header_mismatch:Content-Type']) assert.ok(bad.errors.includes(e));
  const wrong = validateContractResult(check, { ...good, jsonBody: { count: '1', state: 'bad' } });
  assert.ok(wrong.errors.some(e => e.startsWith('type_mismatch:count')));
  assert.ok(wrong.errors.some(e => e.startsWith('enum_mismatch:state')));
});
