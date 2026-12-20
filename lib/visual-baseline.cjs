'use strict';
// ΤΒ-026 · Οπτικό baseline ανά πελάτη: μάσκες δυναμικού περιεχομένου, εγκεκριμένες αλλαγές και ανίχνευση αποκλίσεων.

function evaluateVisualDiff({
  clientId,
  diffs = [],
  maskedSelectors = [],
  approvedChanges = [],
} = {}) {
  const maskedSet = new Set((maskedSelectors || []).map(String));
  const approvedSet = new Set((approvedChanges || []).map(String));

  const ignored = [];
  const actionable = [];

  for (const d of diffs || []) {
    const selector = String(d.selector || '');
    const key = `${d.screen || 'default'}|${selector}|${d.property || 'pixel'}`;

    if (maskedSet.has(selector)) {
      ignored.push({ ...d, reason: 'masked-dynamic-region' });
      continue;
    }
    if (approvedSet.has(key) || approvedSet.has(selector)) {
      ignored.push({ ...d, reason: 'approved-change' });
      continue;
    }
    actionable.push({ ...d, key });
  }

  return {
    clientId,
    hasUnapprovedDiff: actionable.length > 0,
    actionable,
    ignored,
  };
}

module.exports = { evaluateVisualDiff };
