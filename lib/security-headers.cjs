'use strict';

function evaluateSecurityHeaders(headers, options = {}) {
  const isHttps = Boolean(options && options.isHttps);
  const map = {};
  if (headers && typeof headers === 'object') {
    for (const [k, v] of Object.entries(headers)) {
      map[String(k).toLowerCase()] = String(v);
    }
  }

  const required = ['x-content-type-options', 'x-frame-options'];
  const missing = required.filter((h) => !map[h] || map[h].trim() === '');

  const warnings = [];
  if (!map['referrer-policy']) warnings.push('missing_referrer_policy');
  if (!map['content-security-policy']) warnings.push('missing_csp');
  if (isHttps && !map['strict-transport-security']) warnings.push('missing_hsts');

  return {
    ok: missing.length === 0,
    missing,
    warnings,
  };
}

module.exports = { evaluateSecurityHeaders };
