'use strict';
// ΤΒ-020 · Απομόνωση secrets ανά πελάτη, έλεγχος λήξης και audit log χωρίς έκθεση τιμών.

function toEpochMs(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : Date.now();
  if (value instanceof Date) return Number.isFinite(value.getTime()) ? value.getTime() : Date.now();
  const parsed = Date.parse(String(value ?? ''));
  return Number.isFinite(parsed) ? parsed : Date.now();
}

function resolveClientSecret({
  clientId,
  secretName,
  store = {},
  now = Date.now(),
  auditLog = null,
} = {}) {
  const nowMs = toEpochMs(now);
  const entry = store?.[clientId]?.[secretName];

  const record = (outcome, reason) => {
    if (Array.isArray(auditLog)) {
      auditLog.push({
        at: new Date(nowMs).toISOString(),
        clientId,
        secretName,
        outcome,
        reason,
      });
    }
  };

  if (!entry || !entry.value) {
    record('denied', 'secret-missing-or-unauthorized');
    return { ok: false, code: 'SECRET_UNAVAILABLE', reason: `δεν βρέθηκε secret ${secretName} για τον πελάτη ${clientId}` };
  }

  if (entry.expiresAt != null) {
    const expMs = typeof entry.expiresAt==='number' ? entry.expiresAt : entry.expiresAt instanceof Date ? entry.expiresAt.getTime() : Date.parse(entry.expiresAt);
    if (!Number.isFinite(expMs) || expMs <= nowMs) {
      record('denied', 'secret-expired');
      return { ok: false, code: 'SECRET_EXPIRED', reason: `το secret ${secretName} του πελάτη ${clientId} έχει λήξει` };
    }
  }

  record('allowed', 'ok');
  return { ok: true, value: entry.value, version: entry.version || 'v1' };
}

module.exports = { resolveClientSecret };
