'use strict';
// ΤΒ-034 · Ημιαυτόματη διαλογή ευρημάτων: ομαδοποίηση διπλότυπων, πρόταση μόνο με έγκριση QA, πύλη PII/AI και μέτρηση σφαλμάτων.

function proposeTriage(findings = [], { allowExternalAi = false, piiRedacted = false, approvedIds = [] } = {}) {
  const approved = new Set(approvedIds || []);
  const byKey = new Map();

  for (const f of findings || []) {
    const key = f.fingerprint || `${f.file || ''}|${f.title || ''}`;
    if (!byKey.has(key)) {
      byKey.set(key, {
        key,
        count: 0,
        suggestedSeverity: f.severity || 'medium',
        suggestedSummary: `[Πρόταση] ${f.title || key}`,
        requiresHumanApproval: true,
        applied: false,
      });
    }
    const group = byKey.get(key);
    group.count += 1;
  }

  const externalAllowed = Boolean(allowExternalAi && piiRedacted);
  const proposals = [...byKey.values()].map(g => {
    const canApply = approved.has(g.key);
    return {
      ...g,
      applied: canApply,
      externalModelEligible: externalAllowed,
    };
  });

  return {
    externalModelEligible: externalAllowed,
    blockedReason: externalAllowed ? null : 'απαιτείται ρητή συμφωνία AI και απόκρυψη PII πριν από εξωτερικό μοντέλο',
    proposals,
  };
}

function measureSuggestionErrorRate(reviews = []) {
  const list = reviews || [];
  if (!list.length) return { total: 0, incorrect: 0, errorRate: 0 };
  const incorrect = list.filter(r => r && r.accepted === false).length;
  return {
    total: list.length,
    incorrect,
    errorRate: Number((incorrect / list.length).toFixed(4)),
  };
}

module.exports = { proposeTriage, measureSuggestionErrorRate };
