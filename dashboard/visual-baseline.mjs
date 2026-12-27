export function evaluateVisualBaseline(input = {}) {
  const viewport = input.viewport || { width: 1440, height: 900 };
  const captureType = input.captureType || "reference";
  const hasMobile = Boolean(input.hasMobile);
  const baseline = input.baseline || null;
  const candidate = input.candidate || null;
  const thresholdPct = input.thresholdPct ?? 0.5;
  if (!Number.isFinite(thresholdPct) || thresholdPct < 0 || thresholdPct > 100)
    return { status:'INVALID_THRESHOLD', canCompare:false, diffPct:null };
  if (!baseline || baseline.corrupt || !baseline.width || !baseline.height) {
    return { status: "MISSING_BASELINE", canCompare: false, label: "Reference capture only", mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
  }
  if (!candidate) {
    return { status: "REFERENCE_ONLY", canCompare: false, diffPct: null, label: "Reference capture only", mobileNote: hasMobile ? "Captured" : "Mobile not captured", meta: { viewport, browser: input.browser || "unknown", masks: input.masks || [] } };
  }
  if (candidate.corrupt || baseline.width !== candidate.width || baseline.height !== candidate.height || baseline.browser !== candidate.browser) {
    return { status: "MISMATCH_ERROR", canCompare: false, diffPct: null, reason: "Incompatible dimensions, browser, or unreadable file", mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
  }
  if (!Number.isFinite(input.diffPct) || input.diffPct > 100 || input.diffPct < 0) {
    return { status: "DIFF_UNCOMPUTED", canCompare: false, diffPct: null, reason: "No pixel diff computed", mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
  }
  const diffPct = Number(input.diffPct);
  const status = diffPct > thresholdPct ? "DIFF_EXCEEDS_THRESHOLD" : "PASS";
  return { status, canCompare: true, diffPct, thresholdPct, captureType, mobileNote: hasMobile ? "Captured" : "Mobile not captured" };
}
export function comparePixels(reference, candidate) {
  if (!reference?.length || reference.length % 4 || reference.length !== candidate?.length)
    throw new Error('Invalid RGBA buffers');
  let changed = 0;
  for (let i=0; i<reference.length; i+=4) {
    for (let channel=0; channel<4; channel++) {
      if (reference[i+channel] !== candidate[i+channel]) {
        changed++;
        break;
      }
    }
  }
  return changed * 400 / reference.length;
}
