import { evaluateDecision } from './decision-policy.mjs';
import { inspectExportPrivacy } from './privacy-guard.mjs';

export const validSlug = value => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]{0,99}$/i.test(value);
export function normalizeRows(source) {
  if (!Array.isArray(source)) return [];
  return source.map(c => ({
    id: String(c?.id ?? '').trim(),
    status: String(c?.status ?? 'UNKNOWN').trim().toUpperCase(),
    severity: String(c?.severity ?? c?.level ?? '').toUpperCase(),
    http: c?.http ?? '—', latencyMs: c?.latencyMs ?? c?.ms ?? '—',
    observation: String(c?.observation ?? c?.details ?? '')
  }));
}

export function evaluateReportContract(input = {}) {
  const {slug, clientName, plannedTotal} = input;
  const checks = normalizeRows(input.rows ?? input.checks);
  const blockers = [];
  if (!validSlug(slug) || typeof clientName !== 'string' || !clientName.trim() ||
      /placeholder|todo|yourdomain\.com/i.test(clientName)) blockers.push('INVALID_CLIENT_IDENTITY');
  if (input.hasForeignRun || (input.expectedSlug ?? slug) !== slug) blockers.push('CLIENT_RUN_MISMATCH');
  if (input.hasCorruptEvidence) blockers.push('CORRUPT_EVIDENCE');
  if (input.hasSummary === false || input.toolError) blockers.push('INVALID_SUMMARY');
  if (!checks.length) blockers.push('ZERO_CHECKS');
  if (checks.some(c=>!c.id) || new Set(checks.map(c=>c.id)).size !== checks.length)
    blockers.push('INVALID_CHECK_IDS');
  const privacy = inspectExportPrivacy({text:JSON.stringify({clientName,checks,url:input.baseUrl,run:input.runId})});
  blockers.push(...privacy.findings);
  const counts = {pass:0,warn:0,fail:0,total:checks.length};
  for (const c of checks) if (['PASS','WARN','FAIL'].includes(c.status)) counts[c.status.toLowerCase()]++;
  const completed = counts.pass + counts.warn + counts.fail;
  const known = input.hasApprovedPlan === true && Number.isSafeInteger(plannedTotal) && plannedTotal > 0;
  const decision = evaluateDecision({...input, checks, retestEvidenceRows:input.rows ?? input.checks, invalid:blockers.length > 0});
  return {
    runId:input.runId || null, reportId:'QA-' + String(slug || '').toUpperCase(), revision:input.revision || 'rev-1',
    measuredAt:input.measuredAt || input.timestamp || null, exportedAt:new Date().toISOString(),
    acceptanceStatus:decision.approval, counts, completed, checks,
    coverageLabel:known ? completed + '/' + plannedTotal + ' mandatory checks completed' : 'Planned coverage unknown',
    policyDecision:decision.label, policyReason:decision.reason, exitCode:decision.code,
    exportAllowed:!blockers.length, blockers, exportWarnings:decision.code===2?[decision.reason]:[]
  };
}
