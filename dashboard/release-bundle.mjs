export function computeCoverage(completedMandatory, applicableMandatory, approvedNa = 0) {
  const denom = Math.max(0, Number(applicableMandatory || 0) - Math.max(0, Number(approvedNa || 0)));
  if (denom <= 0) return { applicable: false, ratioText: "not calculated", coveragePct: null };
  const num = Math.min(denom, Math.max(0, Number(completedMandatory || 0)));
  return { applicable: true, ratioText: `${num}/${denom}`, coveragePct: Math.round((num / denom) * 1000) / 10 };
}
export function deduplicateFindings(occurrences = []) {
  const map = new Map();
  for (const o of occurrences) {
    const id = String(o.id || "FINDING").trim();
    const entry = map.get(id) || { id, severity: o.severity || "CONDITION", browsers: new Set(), occurrences: 0 };
    if (o.browser) entry.browsers.add(String(o.browser).toLowerCase());
    entry.occurrences += 1;
    map.set(id, entry);
  }
  return [...map.values()].map(e => ({ id: e.id, severity: e.severity, browsers: [...e.browsers], occurrences: e.occurrences }));
}
export function createApprovalRecord({ reportId, revision, buildId, decision = "Awaiting decision", reviewer = null, expiresAt = null } = {}) {
  const allowed = new Set(["Awaiting decision", "Approved", "Approved with risk acceptance", "Rejected"]);
  const status = allowed.has(decision) ? decision : "Awaiting decision";
  const hasHumanSignoff = status !== "Awaiting decision" && Boolean(reviewer);
  return { reportId, revision, buildId, status, hasHumanSignoff, reviewer: hasHumanSignoff ? reviewer : null, expiresAt: hasHumanSignoff ? expiresAt : null };
}
export function buildReleaseManifest(input = {}) {
  const measuredAt = input.measuredAt || null;
  const exportedAt = input.exportedAt || new Date().toISOString();
  const blockers = Array.isArray(input.blockers) ? [...input.blockers] : [];
  const isForeign = Boolean(input.foreignRun);
  const hasPlaceholder = /placeholder|todo|yourdomain\.com/i.test(String(input.clientName || ""));
  if (isForeign) blockers.push("FOREIGN_RUN");
  if (hasPlaceholder) blockers.push("PLACEHOLDER_IDENTITY");
  const approval = createApprovalRecord(input.approval || { reportId: input.reportId, revision: input.revision, buildId: input.buildId });
  return {
    reportId: input.reportId,
    revision: input.revision || "rev-1",
    measuredAt,
    exportedAt,
    refreshesLiveTelemetryOnExport: false,
    approval,
    exportAllowed: blockers.length === 0,
    blockers,
    artifacts: ["report.pdf", "appendix.json", "manifest.json"]
  };
}