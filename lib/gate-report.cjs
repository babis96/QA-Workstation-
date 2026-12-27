'use strict';

const ALLOWED_STATUSES = new Set(['PASS', 'SKIP_ENV', 'FAIL']);

function normalizeGateResult(raw) {
  const status = ALLOWED_STATUSES.has(raw && raw.status) ? raw.status : 'FAIL';
  return {
    id: String((raw && raw.id) || 'UNKNOWN'),
    name: String((raw && raw.name) || 'gate'),
    status,
    mode: String((raw && raw.mode) || 'unknown'),
    durationMs: Number.isFinite(raw && raw.durationMs) ? Math.max(0, Math.round(raw.durationMs)) : 0,
    reason: raw && raw.reason ? String(raw.reason) : '',
    artifacts: Array.isArray(raw && raw.artifacts) ? raw.artifacts.map(String) : [],
  };
}

function summarizeGates(gates) {
  const normalized = (Array.isArray(gates) ? gates : []).map(normalizeGateResult);
  const passed = normalized.filter((g) => g.status === 'PASS').length;
  const skipped = normalized.filter((g) => g.status === 'SKIP_ENV').length;
  const failed = normalized.filter((g) => g.status === 'FAIL').length;

  return {
    total: normalized.length,
    passed,
    skipped,
    failed,
    overallStatus: failed ? 'NO-GO' : !passed || normalized.some(g=>g.status==='SKIP_ENV' && !['TB-041','TB-042','TB-044'].includes(g.id)) ? 'INCOMPLETE' : 'GO',
    gates: normalized,
  };
}

module.exports = { normalizeGateResult, summarizeGates };
