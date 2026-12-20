'use strict';
// ΤΒ-020 · Απομόνωση secrets ανά πελάτη, έλεγχος λήξης και audit log χωρίς έκθεση τιμών.

function resolveClientSecret({
  clientId,
  secretName,
  store = {},
  now = Date.now(),
  auditLog = null,
} = {}) {
  const nowMs = typeof now === 'number' || typeof now === 'string' ? Date.parse(now) : now;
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

  if (entry.expiresAt) {
    const expMs = Date.parse(entry.expiresAt);
    if (Number.isNaN(expMs) || expMs <= nowMs) {
      record('denied', 'secret-expired');
      return { ok: false, code: 'SECRET_EXPIRED', reason: `το secret ${secretName} του πελάτη ${clientId} έχει λήξει` };
    }
  }

  record('allowed', 'ok');
  return { ok: true, value: entry.value, version: entry.version || 'v1' };
}

module.exports = { resolveClientSecret };
