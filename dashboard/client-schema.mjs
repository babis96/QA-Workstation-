export function validateClientProfile(raw) {
  const errors = [];
  if (!raw || typeof raw !== 'object') return { ok: false, errors: ['Profile must be an object'] };
  const slug = String(raw.slug || raw.id || '').trim();
  const name = String(raw.name || raw.client?.name || '').trim();
  const targets = Array.isArray(raw.approvedTargets) ? raw.approvedTargets : (raw.url ? [raw.url] : []);
  if (!slug) errors.push('Missing client slug');
  if (!name) errors.push('Missing client name');
  if (!targets.length) errors.push('Missing approved target URL');
  return {
    ok: errors.length === 0,
    errors,
    profile: {
      schemaVersion: '1.0',
      slug,
      name,
      profileType: raw.profileType || 'mixed',
      approvedTargets: targets
    }
  };
}