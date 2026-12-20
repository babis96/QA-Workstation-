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

module.exports = { authorizePortalAccess };
