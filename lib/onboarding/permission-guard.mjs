// Runtime fail-closed Permission Guard (TB v1.0, AO-003)
// Validates origin, method, rate limit, page budget, and kill-switch before any navigation/fetch.

export function evaluateAction(permission, action, state = {}) {
  if (!permission || permission.status !== 'ACTIVE') {
    return { allowed: false, reason: `PERMISSION_${permission?.status || 'MISSING'}` };
  }
  if (permission.revokedAt) {
    return { allowed: false, reason: 'PERMISSION_REVOKED' };
  }
  if (!Number.isFinite(Date.parse(permission.expiresAt)) || Date.now() >= Date.parse(permission.expiresAt)) {
    return { allowed: false, reason: 'PERMISSION_EXPIRED' };
  }

  // Validate target origin (prevents staging -> production drift & cross-domain leaks)
  let targetOrigin;
  try {
    targetOrigin = new URL(action.url).origin;
  } catch {
    return { allowed: false, reason: 'INVALID_URL' };
  }
  if (!Array.isArray(permission.allowedOrigins) || !permission.allowedOrigins.includes(targetOrigin)) {
    return { allowed: false, reason: 'ORIGIN_NOT_ALLOWED' };
  }

  // Page budget check
  const pagesVisited = Number(state.pagesVisited || 0);
  if (pagesVisited >= Number(permission.maxPages || 20)) {
    return { allowed: false, reason: 'MAX_PAGES_REACHED' };
  }

  // Rate-limit check (default: 1 nav per 2000ms)
  const nowMs = Number(state.nowMs || Date.now());
  const lastNavMs = Number(state.lastNavMs || 0);
  if (lastNavMs > 0 && nowMs - lastNavMs < Number(permission.minNavIntervalMs || 2000)) {
    return { allowed: false, reason: 'RATE_LIMIT_WAIT' };
  }

  // Write-method & checkout guards
  const method = String(action.method || 'GET').toUpperCase();
  if (!['GET', 'HEAD'].includes(method) && permission.allowWriteMethods !== true) {
    return { allowed: false, reason: 'WRITE_METHOD_BLOCKED' };
  }
  if (action.kind === 'cart-mutation' && permission.allowCartMutation !== true) {
    return { allowed: false, reason: 'CART_MUTATION_BLOCKED' };
  }
  if (action.kind === 'checkout-submit' && permission.allowCheckoutSubmit !== true) {
    return { allowed: false, reason: 'CHECKOUT_SUBMIT_BLOCKED' };
  }

  return { allowed: true, reason: 'OK' };
}
