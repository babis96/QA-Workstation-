export function evaluateReportContract(input = {}) {
  const slug = String(input.slug || "demo-shop").trim();
  const expectedSlug = input.expectedSlug ? String(input.expectedSlug).trim() : slug;
  const checks = Array.isArray(input.checks) ? input.checks : [];
  const plannedTotal = Number.isFinite(Number(input.plannedTotal)) ? Number(input.plannedTotal) : null;
  const hasApprovedPlan = Boolean(input.hasApprovedPlan);
  const hasForeignRun = Boolean(input.hasForeignRun);
  const hasCorruptEvidence = Boolean(input.hasCorruptEvidence);
  const clientName = String(input.clientName || "").trim();
  const blockers = [];
  const exportWarnings = [];
  if (!clientName || /placeholder|todo|yourdomain\.com/i.test(clientName)) blockers.push("INVALID_CLIENT_IDENTITY");
  if (hasForeignRun || slug.toLowerCase() !== expectedSlug.toLowerCase()) blockers.push("CLIENT_RUN_MISMATCH");
  if (hasCorruptEvidence) blockers.push("CORRUPT_EVIDENCE");
  if (checks.length === 0) blockers.push("ZERO_CHECKS");
  const pass = checks.filter(c => String(c.status).toUpperCase() === "PASS").length;
  const warn = checks.filter(c => String(c.status).toUpperCase() === "WARN").length;
  const fail = checks.filter(c => String(c.status).toUpperCase() === "FAIL").length;
  const incompleteChecks = checks.filter(c => {
    const s = String(c.status || "").toUpperCase();
    return s !== "PASS" && s !== "WARN" && s !== "FAIL";
  }).length;
  const partialCoverage = plannedTotal !== null && plannedTotal > 0 && checks.length < plannedTotal;
  const hasBlocker = checks.some(c => String(c.severity).toUpperCase() === "BLOCKER") || fail > 0;
  let policyDecision = "GO";
  let policyReason = "All scoped checks passed with required evidence.";
  if (blockers.length > 0 || hasBlocker) {
    policyDecision = hasBlocker ? "NO-GO" : "INCOMPLETE";
    policyReason = blockers.length > 0 ? "Export blocked: " + blockers.join(", ") : "Confirmed blocker present in scoped checks.";
  } else if (!hasApprovedPlan || plannedTotal === null || plannedTotal <= 0) {
    policyDecision = "INCOMPLETE";
    policyReason = "Planned coverage unknown; release readiness cannot be established.";
    exportWarnings.push("PARTIAL_ASSESSMENT_MISSING_PLAN");
  } else if (partialCoverage || incompleteChecks > 0) {
    policyDecision = "INCOMPLETE";
    policyReason = partialCoverage
      ? `Incomplete coverage: ${checks.length}/${plannedTotal} mandatory checks executed.`
      : `Non-terminal check statuses present (${incompleteChecks}).`;
    exportWarnings.push(partialCoverage ? "PARTIAL_COVERAGE" : "NON_TERMINAL_CHECK_STATUS");
  } else if (warn > 0 || checks.some(c => String(c.severity).toUpperCase() === "CONDITION")) {
    policyDecision = "GO WITH CONDITIONS";
    policyReason = "Open conditions require named owner, deadline, and acceptance evidence.";
  }
  const coverageLabel = (plannedTotal && plannedTotal > 0) ? `${checks.length}/${plannedTotal} mandatory checks` : "Planned coverage unknown";
  return {
    reportId: `QA-${slug.toUpperCase()}`,
    revision: input.revision || "rev-1",
    measuredAt: input.measuredAt || null,
    exportedAt: input.exportedAt || new Date().toISOString(),
    acceptanceStatus: "Awaiting decision",
    counts: { pass, warn, fail, total: checks.length },
    coverageLabel, policyDecision, policyReason,
    exportAllowed: blockers.length === 0, blockers, exportWarnings
  };
}