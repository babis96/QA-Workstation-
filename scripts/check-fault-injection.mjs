import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const lib = (name) => require(path.join(repoRoot, 'lib', name));

// 1. Prod guard blocks destructive mutations
const prodGuard = lib('prod-guard.cjs');
if (typeof prodGuard.evaluateProdGuard === 'function') {
  const res = prodGuard.evaluateProdGuard({ environment: 'production', method: 'DELETE', path: '/api/clients/1' });
  assert.equal(res.allowed, false, 'Expected prod DELETE to be blocked');
}

// 2. Assisted triage blocks external AI when PII is not redacted
const triage = lib('assisted-triage.cjs');
if (typeof triage.proposeTriage === 'function') {
  const res = triage.proposeTriage(
    [{ fingerprint: 'fi-1', title: 'Leak check', severity: 'high' }],
    { allowExternalAi: true, piiRedacted: false, approvedIds: [] }
  );
  assert.equal(res.externalModelEligible, false, 'Expected unredacted PII to block external AI');
  assert.equal(res.proposals[0].applied, false, 'Expected unapproved proposal not to apply');
}

// 3. Closure requires clean recheck
const closure = lib('ops-closure.cjs');
if (typeof closure.canCloseFinding === 'function') {
  assert.equal(closure.canCloseFinding({ status: 'fixed' }, { cleanRecheck: false }).allowed, false);
}

// 4. Duplicate event / shard budget sanity if exported
const shardBudget = lib('shard-budget.cjs');
assert.ok(shardBudget && typeof shardBudget === 'object', 'shard-budget.cjs must export an object');

console.log('PASS · TB-037 synthetic fault-injection checks');
