export function inspectExportPrivacy(input = {}) {
  const findings = [];
  const text = String(input.text || "");
  const slug = String(input.slug || "").toLowerCase();
  const expectedSlug = String(input.expectedSlug || slug).toLowerCase();
  if (slug && expectedSlug && slug !== expectedSlug) findings.push("CROSS_CLIENT_SLUG");
  if (/bearer\s+[a-z0-9._-]+|api[_-]?key\s*[:=]\s*["\x27]?[a-z0-9_-]{8,}|password\s*[:=]/i.test(text)) findings.push("SECRET_LEAK");
  if (/\b\d{3}-\d{2}-\d{4}\b|@example\.com|test@|synthetic_pii/i.test(text)) findings.push("PII_LEAK");
  return { safe: findings.length === 0, findings };
}