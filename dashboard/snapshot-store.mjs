import crypto from 'node:crypto';
import { evaluateDecision } from './decision-policy.mjs';

export function buildImmutableSnapshot({ slug, runId, checks = [], hasSummary = true, toolError = false, capturedAt = new Date().toISOString() }) {
  const decision = evaluateDecision({ checks, hasSummary, toolError });
  const payload = JSON.stringify({ slug, runId, checks, decision, capturedAt });
  const snapshotId = 'snap_' + crypto.createHash('sha256').update(payload).digest('hex').slice(0, 12);
  return {
    snapshotId,
    slug,
    runId: runId || ('run-' + snapshotId),
    capturedAt,
    immutable: true,
    decision,
    counts: {
      pass: checks.filter(c => String(c?.status).toUpperCase() === 'PASS').length,
      warn: checks.filter(c => String(c?.status).toUpperCase() === 'WARN').length,
      fail: checks.filter(c => String(c?.status).toUpperCase() === 'FAIL').length
    },
    checks
  };
}