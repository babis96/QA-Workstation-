import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const libDir = path.join(repoRoot, 'lib');

const libFiles = fs
  .readdirSync(libDir)
  .filter((f) => f.endsWith('.cjs'))
  .sort();

assert.ok(libFiles.length >= 23, `Expected at least 23 lib/*.cjs modules, found ${libFiles.length}`);

const loaded = new Map();
for (const file of libFiles) {
  const fullPath = path.join(libDir, file);
  const mod = require(fullPath);
  assert.ok(mod && (typeof mod === 'object' || typeof mod === 'function'), `Invalid export in ${file}`);
  loaded.set(file, mod);
}

// Sanity contracts on key new modules (fail-fast / no PII leak / recheck gate)
const prodGuard = loaded.get('prod-guard.cjs');
if (prodGuard && typeof prodGuard.evaluateProdGuard === 'function') {
  const blocked = prodGuard.evaluateProdGuard({ environment: 'production', method: 'DELETE' });
  assert.equal(blocked.allowed, false);
}

const triage = loaded.get('assisted-triage.cjs');
if (triage && typeof triage.proposeTriage === 'function') {
  const gated = triage.proposeTriage(
    [{ fingerprint: 'fp-check', title: 'Test finding', severity: 'low' }],
    { allowExternalAi: true, piiRedacted: false, approvedIds: [] }
  );
  assert.equal(gated.externalModelEligible, false);
  assert.equal(gated.proposals[0].applied, false);
}

const closure = loaded.get('ops-closure.cjs');
if (closure && typeof closure.canCloseFinding === 'function') {
  assert.equal(closure.canCloseFinding({ status: 'open' }, { cleanRecheck: false }).allowed, false);
  assert.equal(closure.canCloseFinding({ status: 'fixed' }, { cleanRecheck: true }).allowed, true);
}

const kpi = loaded.get('service-kpi.cjs');
if (kpi && typeof kpi.evaluateServiceEconomics === 'function') {
  const res = kpi.evaluateServiceEconomics({
    clientId: 'demo',
    includedRuns: 1,
    overageRateUsd: 2,
    runs: [{ minutes: 5, costUsd: 1, passed: true }, { minutes: 5, costUsd: 1, passed: true }],
  });
  assert.equal(res.overageRuns, 1);
}

console.log(`PASS · TB-036 lib/*.cjs contract gate: ${libFiles.length} modules verified`);
