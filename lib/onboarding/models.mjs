// Core domain models and strict validators for QA Workstation Store Onboarding (TB v1.0)
// Covers AO-002 (unified profile & versioning) and AO-003 (permission boundaries).

import crypto from 'node:crypto';

export const ENGAGEMENT_STATES = [
  'Draft',
  'Waiting for permission',
  'Discovering',
  'Review changes',
  'Ready',
  'Running',
  'Review evidence',
  'Delivered',
  'Paused',
  'Revoked',
  'Expired',
];

export const PERMISSION_PROFILES = [
  'public-read-only',
  'session-cart',
  'staging-transaction',
  'api',
];

export function sha256Json(value) {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(value))
    .digest('hex');
}

export function isValidSlug(slug) {
  return typeof slug === 'string' && /^[a-zA-Z0-9._-]+$/.test(slug) && !slug.includes('..');
}

export function normalizeOrigin(rawUrl) {
  const u = new URL(String(rawUrl || '').trim());
  if (!['http:', 'https:'].includes(u.protocol)) {
    throw new Error('INVALID_PROTOCOL: Only http and https origins are allowed');
  }
  return u.origin;
}

export function createDefaultPermission({
  actor = 'system',
  allowedOrigin,
  expiresAt,
  profile = 'public-read-only',
}) {
  if (!PERMISSION_PROFILES.includes(profile)) {
    throw new Error(`INVALID_PERMISSION_PROFILE: ${profile}`);
  }
  const origin = normalizeOrigin(allowedOrigin);
  const exp = expiresAt ? new Date(expiresAt).toISOString() : new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString();

  return {
    version: 1,
    actor,
    status: 'PENDING',
    profile,
    allowedOrigins: [origin],
    maxPages: 20,
    minNavIntervalMs: 2000,
    allowWriteMethods: false,
    allowCartMutation: false,
    allowCheckoutSubmit: false,
    stopPoint: 'Before payment / no live orders',
    evidenceRetentionDays: 14,
    autoStartApproved: false,
    expiresAt: exp,
    revokedAt: null,
    updatedAt: new Date().toISOString(),
  };
}

export function createEngagement({
  tenantId,
  engagementId,
  storeName,
  targetUrl,
  environment = 'staging',
  packageName = 'checkout-audit',
  currency = 'EUR',
  locale = 'en',
}) {
  if (!isValidSlug(tenantId)) throw new Error('INVALID_TENANT_ID');
  if (!isValidSlug(engagementId)) throw new Error('INVALID_ENGAGEMENT_ID');
  const origin = normalizeOrigin(targetUrl);

  return {
    tenantId,
    engagementId,
    storeName: String(storeName || tenantId).trim(),
    targetUrl: origin,
    environment: environment === 'production' ? 'production' : 'staging',
    packageName,
    currency: String(currency).toUpperCase(),
    locale,
    state: 'Draft',
    version: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function createObservation({ field, value, source, browser = null, evidenceRef = null }) {
  return {
    id: `obs_${crypto.randomBytes(6).toString('hex')}`,
    kind: 'OBSERVATION',
    field: String(field),
    value,
    source: String(source || 'discovery'),
    browser,
    evidenceRef,
    observedAt: new Date().toISOString(),
  };
}

export function createRule({ id, version = 1, scope, exampleInput, expectedOutput, source, approvedBy, expiresAt = null }) {
  if (!approvedBy) {
    throw new Error('RULE_APPROVER_REQUIRED: Observations cannot become Rules without approvedBy');
  }
  return {
    id: String(id),
    kind: 'RULE',
    version,
    scope: String(scope || 'checkout'),
    exampleInput,
    expectedOutput,
    source: String(source || 'customer-onboarding'),
    approvedBy: String(approvedBy),
    expiresAt,
    approvedAt: new Date().toISOString(),
  };
}

export function createDecision({ actor, role, action, previousValue = null, nextValue = null, reason = '', version = 1 }) {
  return {
    id: `dec_${crypto.randomBytes(6).toString('hex')}`,
    actor: String(actor),
    role: String(role),
    action: String(action),
    previousValue,
    nextValue,
    reason: String(reason),
    version,
    timestamp: new Date().toISOString(),
  };
}
