'use strict';
// ΤΒ-032 · Πύλη πελάτη: απομόνωση tenant, έλεγχος λήξης συνδέσμου και μόνο εγκεκριμένα τεκμήρια.

function authorizePortalAccess({
  sessionClientId,
  targetClientId,
  expiresAt,
  now = Date.now(),
  readOnly = true,
  artifacts = [],
} = {}) {
  const nowMs = typeof now === 'number' || now instanceof Date ? new Date(now).getTime() : Date.parse(String(now ?? ''));
  const validNow = Number.isFinite(nowMs) ? nowMs : Date.now();

  if (!sessionClientId || !targetClientId || sessionClientId !== targetClientId) {
    return { allowed: false, code: 'TENANT-MISMATCH', reason: 'μη επιτρεπτή πρόσβαση σε δεδομένα άλλου πελάτη', artifacts: [] };
  }

  if (expiresAt) {
    const expMs = typeof expiresAt === 'number' || expiresAt instanceof Date ? new Date(expiresAt).getTime() : Date.parse(String(expiresAt));
    if (!Number.isFinite(expMs) || expMs <= validNow) {
      return { allowed: false, code: 'LINK-EXPIRED', reason: 'ο σύνδεσμος πρόσβασης έχει λήξει', artifacts: [] };
    }
  }

  const approvedArtifacts = (artifacts || []).filter(a => a && a.clientId === sessionClientId && a.approved === true);

  return {
    allowed: true,
    readOnly: Boolean(readOnly),
    clientId: sessionClientId,
    artifacts: approvedArtifacts,
  };
}


function exportBugsForTracker({
  clientId,
  bugs = [],
  format = 'generic',
  now = new Date(),
} = {}) {
  if (!clientId) {
    return { ok: false, error: 'CLIENT_ID_REQUIRED', issues: [] };
  }

  const secretPattern = /bearer\s+[a-z0-9._-]+|api[_-]?key\s*[:=]\s*["']?[a-z0-9_-]{8,}|password\s*[:=]/i;
  const openStatuses = new Set(['NEW', 'OPEN', 'FAIL', 'REOPENED', 'WAIVED_WITH_OWNER']);
  const issues = [];

  for (const bug of (bugs || [])) {
    if (!bug || (bug.clientId && bug.clientId !== clientId)) continue;
    const status = String(bug.status || 'OPEN').toUpperCase();
    if (!openStatuses.has(status)) continue;

    const serialized = JSON.stringify(bug);
    if (secretPattern.test(serialized)) {
      return { ok: false, error: 'PRIVACY_GATE_BLOCKED', reason: 'SECRET_LEAK', bugId: bug.bugId || bug.id || null, issues: [] };
    }

    const id = bug.bugId || bug.id || 'UNKNOWN';
    issues.push({
      ticketId: `QA-${id}`,
      bugId: id,
      clientId,
      format,
      severity: bug.severity || 'HIGH',
      status,
      title: bug.title || `Issue ${id}`,
      observed: bug.observed || '',
      expected: bug.expected || '',
      retestCommand: bug.retestCommand || `.\\qa.ps1 retest -Client ${clientId} -RunId ${bug.runId || '<runId>'}`,
      acceptanceCriteria: bug.acceptanceCriteria || 'Retest passes with exit code 0 and matches expected contract.',
    });
  }

  return {
    ok: true,
    clientId,
    format,
    exportedAt: (now instanceof Date ? now : new Date(now)).toISOString(),
    total: issues.length,
    issues,
  };
}

module.exports = { authorizePortalAccess, exportBugsForTracker };
