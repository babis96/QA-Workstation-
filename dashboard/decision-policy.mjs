export function evaluateDecision({ checks = [], hasSummary = true, toolError = false }) {
  if (toolError || !hasSummary || !Array.isArray(checks) || checks.length === 0) {
    return { code: 2, label: 'INCOMPLETE', approval: 'Automated approval blocked' };
  }
  const hasBlocker = checks.some(c =>
    String(c?.severity || '').toUpperCase() === 'BLOCKER' ||
    String(c?.status || '').toUpperCase() === 'FAIL'
  );
  if (hasBlocker) {
    return { code: 1, label: 'NO-GO', approval: 'Release blocked' };
  }
  const hasCondition = checks.some(c =>
    String(c?.severity || '').toUpperCase() === 'CONDITION' ||
    String(c?.status || '').toUpperCase() === 'WARN'
  );
  if (hasCondition) {
    return { code: 3, label: 'GO WITH CONDITIONS', approval: 'Client approval pending' };
  }
  return { code: 0, label: 'GO', approval: 'Within agreed scope' };
}