// Controlled single-use invitations and short-lived scoped sessions (TB v1.0)
// Covers AO-005 (expiry, revocation, reuse protection) and AO-008 (colleague question scoping).

import crypto from 'node:crypto';

export const DEFAULT_INVITE_TTL_MS = 48 * 60 * 60 * 1000; // 48 hours
export const DEFAULT_SESSION_IDLE_MS = 20 * 60 * 1000;    // 20 minutes

export function hashToken(rawToken) {
  return crypto.createHash('sha256').update(String(rawToken || '')).digest('hex');
}

export function generateOpaqueToken() {
  return crypto.randomBytes(32).toString('base64url');
}

/**
 * Creates a new single-use invitation and returns both:
 * - `rawToken` (to send once to the recipient via approved channel; never stored)
 * - `record` (safe to persist in the store; contains only `tokenHash`)
 */
export function createInvitation({
  tenantId,
  engagementId,
  role = 'owner',
  recipient = '',
  scopedQuestionId = null,
  ttlMs = DEFAULT_INVITE_TTL_MS,
  nowMs = Date.now(),
}) {
  if (!tenantId || !engagementId) {
    throw new Error('INVITE_TARGET_REQUIRED');
  }
  if (!['owner', 'colleague', 'operator'].includes(role)) {
    throw new Error(`INVALID_INVITE_ROLE: ${role}`);
  }
  if (role === 'colleague' && !scopedQuestionId) {
    throw new Error('COLLEAGUE_INVITE_REQUIRES_QUESTION_SCOPE');
  }

  const rawToken = generateOpaqueToken();
  const record = {
    id: `inv_${crypto.randomBytes(6).toString('hex')}`,
    tenantId,
    engagementId,
    role,
    recipient: String(recipient || '').trim(),
    scopedQuestionId: role === 'colleague' ? String(scopedQuestionId) : null,
    tokenHash: hashToken(rawToken),
    createdAt: new Date(nowMs).toISOString(),
    expiresAt: new Date(nowMs + ttlMs).toISOString(),
    redeemedAt: null,
    revokedAt: null,
  };

  return { rawToken, record };
}

/**
 * Revokes any active (unredeemed, non-revoked) invitations for the same engagement + role (+ scope).
 */
export function revokePreviousInvitations(records, { engagementId, role, scopedQuestionId = null, nowMs = Date.now() }) {
  const nowIso = new Date(nowMs).toISOString();
  let revokedCount = 0;
  for (const rec of records) {
    const sameTarget = rec.engagementId === engagementId && rec.role === role && (rec.scopedQuestionId || null) === (scopedQuestionId || null);
    if (sameTarget && !rec.revokedAt) {
      rec.revokedAt = nowIso;
      revokedCount += 1;
    }
  }
  return revokedCount;
}

/**
 * Redeems a single-use invitation token into a short-lived session (20m idle timeout).
 * Rejects expired, revoked, already-redeemed, or unknown tokens.
 */
export function redeemInvitation(records, rawToken, { sessionIdleMs = DEFAULT_SESSION_IDLE_MS, nowMs = Date.now() } = {}) {
  const tokenHash = hashToken(rawToken);
  const rec = records.find((r) => r.tokenHash === tokenHash);
  if (!rec) return { ok: false, error: 'INVITE_NOT_FOUND' };
  if (rec.revokedAt) return { ok: false, error: 'INVITE_REVOKED' };
  if (rec.redeemedAt) return { ok: false, error: 'INVITE_ALREADY_REDEEMED' };
  if (nowMs >= Date.parse(rec.expiresAt)) return { ok: false, error: 'INVITE_EXPIRED' };

  rec.redeemedAt = new Date(nowMs).toISOString();
  const session = {
    sessionId: `ses_${crypto.randomBytes(16).toString('base64url')}`,
    tenantId: rec.tenantId,
    engagementId: rec.engagementId,
    role: rec.role,
    scopedQuestionId: rec.scopedQuestionId,
    invitationId: rec.id,
    createdAt: new Date(nowMs).toISOString(),
    lastActiveAt: new Date(nowMs).toISOString(),
    idleExpiresAt: new Date(nowMs + sessionIdleMs).toISOString(),
    revokedAt: null,
  };

  return { ok: true, session, invitation: rec };
}

/**
 * Validates whether a session is still active and within its idle window.
 */
export function checkSession(session, { nowMs = Date.now(), sessionIdleMs = DEFAULT_SESSION_IDLE_MS, touch = true } = {}) {
  if (!session) return { ok: false, error: 'SESSION_MISSING' };
  if (session.revokedAt) return { ok: false, error: 'SESSION_REVOKED' };
  if (nowMs >= Date.parse(session.idleExpiresAt)) return { ok: false, error: 'SESSION_IDLE_EXPIRED' };

  if (touch) {
    session.lastActiveAt = new Date(nowMs).toISOString();
    session.idleExpiresAt = new Date(nowMs + sessionIdleMs).toISOString();
  }
  return { ok: true, session };
}
