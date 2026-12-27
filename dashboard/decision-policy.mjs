import {retestDisposition} from '../lib/dashboard-retest-proof.mjs';
export function evaluateDecision({ checks = [], hasSummary = true, toolError = false,
  hasApprovedPlan = false, plannedTotal, requiredIds, invalid = false, context, retestEvidenceRows } = {}) {
  const result = (code,label,reason) => ({code,label,reason,approval:'Awaiting decision'});
  const pending = reason => result(2,'INCOMPLETE',reason);
  if (!hasSummary || !Array.isArray(checks) || !checks.length || invalid)
    return pending('Missing or invalid report data.');
  if (checks.some(c => c?.status === 'FAIL' || c?.severity === 'BLOCKER'))
    return result(1,'NO-GO','Resolve blockers and repeat the affected checks.');
  const retests = retestDisposition(context,retestEvidenceRows ?? checks);
  if (retests === 'open')
    return result(1,'NO-GO','Resolve reopened or still-open findings and repeat the affected checks.');
  if (retests === 'incomplete' || toolError || checks.some(c => !['PASS','WARN','FAIL'].includes(c?.status)))
    return pending('Resolve skipped, unknown or unfinished checks.');
  if (hasApprovedPlan !== true || !Number.isSafeInteger(plannedTotal) || plannedTotal <= 0)
    return pending('Confirm the required test plan before release.');
  const ids = new Set(checks.map(c=>c.id));
  if (checks.some(c=>!String(c.id??'').trim()) || ids.size !== checks.length || checks.length !== plannedTotal ||
      (requiredIds != null && (!Array.isArray(requiredIds) || requiredIds.length !== plannedTotal ||
       new Set(requiredIds).size !== plannedTotal || requiredIds.some(id=>!ids.has(id)))))
    return pending('Results do not match the approved plan.');
  if (checks.some(c => c.status === 'WARN' || c.severity === 'CONDITION'))
    return result(3,'GO WITH CONDITIONS','Assign each condition and verify its resolution before approval.');
  return result(0,'GO','All checks in the approved plan passed.');
}
