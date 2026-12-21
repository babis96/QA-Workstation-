export function evaluateVisualBaseline(input = {}) {
  const viewport = input.viewport || { width: 1440, height: 900 };
  const captureType = input.captureType || "reference";
  const hasMobile = Boolean(input.hasMobile);
  const baseline = input.baseline || null;
  const candidate = input.candidate || null;
  const thresholdPct = Number.isFinite(Number(input.thresholdPct)) ? Number(input.thresholdPct) : 0.5;
  if (!baseline || baseline.corrupt || !baseline.width || !baseline.height) {
    return { status: "MISSING_BASELINE", canCompare: false, label: "Reference capture only", mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
  }
  if (!candidate) {
    return { status: "REFERENCE_ONLY", canCompare: false, diffPct: null, label: "Reference capture only", mobileNote: hasMobile ? "Captured" : "Mobile not captured", meta: { viewport, browser: input.browser || "unknown", masks: input.masks || [] } };
  }
  if (candidate.corrupt || baseline.width !== candidate.width || baseline.height !== candidate.height || baseline.browser !== candidate.browser) {
    return { status: "MISMATCH_ERROR", canCompare: false, diffPct: null, reason: "Incompatible dimensions, browser, or unreadable file", mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
  }
  if (input.diffPct === undefined || input.diffPct === null || !Number.isFinite(Number(input.diffPct)) || Number(input.diffPct) < 0) {
    return { status: "DIFF_UNCOMPUTED", canCompare: false, diffPct: null, reason: "No pixel diff computed", mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
  }
  const diffPct = Number(input.diffPct);
  const status = diffPct > thresholdPct ? "DIFF_EXCEEDS_THRESHOLD" : "PASS";
  return { status, canCompare: true, diffPct, thresholdPct, captureType, mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
}