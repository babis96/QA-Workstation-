import assert from 'node:assert/strict';
import { evaluateDecision } from '../dashboard/decision-policy.mjs';
import { validateClientProfile } from '../dashboard/client-schema.mjs';
import { buildImmutableSnapshot } from '../dashboard/snapshot-store.mjs';

assert.equal(evaluateDecision({ hasApprovedPlan:true, plannedTotal:1, checks: [{ id:'CHECK', status: 'PASS', severity: 'HEALTHY' }] }).code, 0);
assert.equal(evaluateDecision({ hasApprovedPlan:true, plannedTotal:1, checks: [{ id:'CHECK', status: 'FAIL', severity: 'BLOCKER' }] }).code, 1);
assert.equal(evaluateDecision({ hasApprovedPlan:true, plannedTotal:1, checks: [] }).code, 2);
assert.equal(evaluateDecision({ hasApprovedPlan:true, plannedTotal:1, checks: [{ id:'CHECK', status: 'WARN', severity: 'CONDITION' }] }).code, 3);

const vOk = validateClientProfile({ slug: 'demo-shop', name: 'Demo Shop', url: 'https://fakestoreapi.com' });
assert.equal(vOk.ok, true);
const vBad = validateClientProfile({});
assert.equal(vBad.ok, false);

const s1 = buildImmutableSnapshot({ slug: 'demo-shop', runId: 'r1', checks: [{ id:'CHECK', status: 'PASS' }], capturedAt: '2026-12-21T00:00:00.000Z' });
const s2 = buildImmutableSnapshot({ slug: 'demo-shop', runId: 'r1', checks: [{ id:'CHECK', status: 'PASS' }], capturedAt: '2026-12-21T00:00:00.000Z' });
assert.equal(s1.snapshotId, s2.snapshotId);
assert.equal(s1.immutable, true);

console.log('VERIFY_OK');
assert.equal(evaluateDecision({hasApprovedPlan:true, plannedTotal:1, checks:[{status:'PASS'}]}).code,2);
