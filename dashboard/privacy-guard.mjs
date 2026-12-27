const SECRET_ASSIGNMENT = /\b(?:authorization|proxy-authorization|set-cookie|cookie|x-api-key|api[_-]?key|client[_-]?secret|password|passwd|secret|access[_-]?token|refresh[_-]?token|id[_-]?token|sessionid)\b["']?\s*[:=]\s*["']?([^\r\n,;}]+)/gi;
const SENSITIVE_KEY = /^(?:authorization|proxy-authorization|set-cookie|cookie|x-api-key|api[_-]?key|client[_-]?secret|password|passwd|secret|access[_-]?token|refresh[_-]?token|id[_-]?token|sessionid)$/i;
const MASKED = /^(?:\[redacted\]|<redacted>|redacted|\*{3,})$/i;

function isMasked(value) {
  const normalized = String(value || '').trim().replace(/["']+$/g, '').trim();
  return MASKED.test(normalized) || /^bearer\s+\[redacted\]$/i.test(normalized) || /^basic\s+\[redacted\]$/i.test(normalized);
}

function hasSecretAssignment(text) {
  SECRET_ASSIGNMENT.lastIndex = 0;
  for (const match of text.matchAll(SECRET_ASSIGNMENT)) if (!isMasked(match[1])) return true;
  return false;
}

function containsSecret(text) {
  if (hasSecretAssignment(text)) return true;
  if (/\bbearer\s+(?!\[redacted\]|<redacted>|\*{3,})[a-z0-9._~+\/-]{8,}={0,2}/i.test(text)) return true;
  if (/\bbasic\s+(?!\[redacted\]|<redacted>|\*{3,})[a-z0-9+/]{12,}={0,2}/i.test(text)) return true;
  return /https?:\/\/[^/\s:@]+:[^/\s@]+@/i.test(text);
}

export function inspectExportPrivacy(input = {}) {
  const findings = [];
  const slug = typeof input === 'object' && input ? String(input.slug || '').toLowerCase() : '';
  const expectedSlug = typeof input === 'object' && input ? String(input.expectedSlug || slug).toLowerCase() : '';
  if (slug && expectedSlug && slug !== expectedSlug) findings.push('CROSS_CLIENT_SLUG');

  let text;
  if (typeof input === 'string') text = input;
  else {
    try { text = JSON.stringify(input) || ''; }
    catch { text = '[unserializable]'; }
  }
  if (containsSecret(text)) findings.push('SECRET_LEAK');
  if (/\b\d{3}-\d{2}-\d{4}\b|@example\.com|\btest@|synthetic_pii/i.test(text)) findings.push('PII_LEAK');

  if (input && typeof input === 'object') {
    const scan = value => {
      if (Array.isArray(value)) { for (const item of value) scan(item); return; }
      if (!value || typeof value !== 'object') return;
      for (const [key, nested] of Object.entries(value)) {
        if (SENSITIVE_KEY.test(key) && nested !== null && nested !== undefined && String(nested) !== '' && !isMasked(nested)) {
          if (!findings.includes('SECRET_LEAK')) findings.push('SECRET_LEAK');
        }
        scan(nested);
      }
    };
    scan(input);
  }
  return { safe: findings.length === 0, findings };
}
