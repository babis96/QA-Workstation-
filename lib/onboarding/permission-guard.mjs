const deny = reason => ({ allowed: false, reason });
const READ_METHODS = new Set(['GET', 'HEAD']);
const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const KNOWN_METHODS = new Set([...READ_METHODS, ...WRITE_METHODS]);

function normalizedOrigin(value) {
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
    return url.origin;
  } catch { return null; }
}

function validNonnegativeInteger(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

export function evaluateAction(permission, action = {}, state = {}) {
  if (!permission || permission.status !== 'ACTIVE') {
    return deny(`PERMISSION_${permission?.status || 'MISSING'}`);
  }
  if (permission.revokedAt) return deny('PERMISSION_REVOKED');

  const expiry = typeof permission.expiresAt === 'string' ? Date.parse(permission.expiresAt) : NaN;
  if (!Number.isFinite(expiry) || expiry <= Date.now()) return deny('PERMISSION_EXPIRED');
  if (permission.executionStopped === true || state.executionStopped === true) return deny('EXECUTION_STOPPED');

  let target;
  try { target = new URL(action.url); } catch { return deny('INVALID_URL'); }
  if (!['http:', 'https:'].includes(target.protocol) || target.username || target.password) return deny('INVALID_URL');

  const origins = Array.isArray(permission.allowedOrigins)
    ? permission.allowedOrigins.map(normalizedOrigin).filter(Boolean)
    : [];
  if (!origins.includes(target.origin)) return deny('ORIGIN_NOT_ALLOWED');

  const method = String(action.method || 'GET').toUpperCase();
  if (!KNOWN_METHODS.has(method)) return deny('METHOD_NOT_ALLOWED');
  if (Array.isArray(permission.allowedMethods) && !permission.allowedMethods.includes(method)) return deny('METHOD_NOT_ALLOWED');
  if (WRITE_METHODS.has(method) && permission.allowWriteMethods !== true) return deny('WRITE_METHOD_BLOCKED');

  const maxPages = permission.maxPages === undefined ? 20 : permission.maxPages;
  const pagesVisited = state.pagesVisited === undefined ? 0 : state.pagesVisited;
  if (!validNonnegativeInteger(maxPages) || !validNonnegativeInteger(pagesVisited)) return deny('PAGE_BUDGET_INVALID');
  if (pagesVisited >= maxPages) return deny('MAX_PAGES_REACHED');

  const minInterval = permission.minNavIntervalMs === undefined ? 2000 : permission.minNavIntervalMs;
  const nowMs = state.nowMs === undefined ? Date.now() : state.nowMs;
  const lastNavMs = state.lastNavMs === undefined ? 0 : state.lastNavMs;
  if (![minInterval, nowMs, lastNavMs].every(Number.isSafeInteger) || minInterval < 0 || nowMs < 0 || lastNavMs < 0) {
    return deny('RATE_LIMIT_INVALID');
  }
  if (lastNavMs > 0 && (nowMs < lastNavMs || nowMs - lastNavMs < minInterval)) return deny('RATE_LIMIT_WAIT');

  if (permission.scope !== undefined) {
    const wanted = permission.scope;
    const actual = action.scope;
    if (!wanted || !actual || !['tenantId', 'orderId', 'runId'].every(key =>
      typeof wanted[key] === 'string' && wanted[key].length > 0 && actual[key] === wanted[key])) return deny('SCOPE_MISMATCH');
  }
  // This guard admits read-only inspection. Boolean flags cannot authorize an effect.
  // The owned cart lab has a separate signed, one-use capability.
  const kind = action.kind === undefined ? 'read' : action.kind;
  if (!['read', 'cart-mutation', 'checkout-submit'].includes(kind)) return deny('ACTION_KIND_BLOCKED');
  if (kind === 'cart-mutation') return deny('CART_MUTATION_BLOCKED');
  if (kind === 'checkout-submit') return deny('CHECKOUT_SUBMIT_BLOCKED');
  if (!READ_METHODS.has(method)) return deny('WRITE_METHOD_BLOCKED');

  return { allowed: true, reason: 'OK' };
}
