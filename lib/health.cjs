'use strict';
// ΤΒ-017 · Δείκτης υγείας του εργαλείου QA: ανίχνευση γνωστών βλαβών, ψευδείς αποτυχίες και έλεγχος αναβάθμισης browsers.

function evaluateHealth({
  knownDefectsTotal = 0,
  knownDefectsDetected = 0,
  falsePositives = 0,
  cleanRuns = 1,
  minDetectionRate = 0.95,
  maxFalsePositiveRate = 0.05,
} = {}) {
  const detectionRate = knownDefectsTotal > 0 ? knownDefectsDetected / knownDefectsTotal : 1;
  const falsePositiveRate = cleanRuns > 0 ? falsePositives / cleanRuns : 0;
  const reasons = [];

  if (knownDefectsTotal > 0 && detectionRate < minDetectionRate) {
    reasons.push(`πτώση ανίχνευσης γνωστών βλαβών (${Math.round(detectionRate * 100)}% < ${Math.round(minDetectionRate * 100)}%)`);
  }
  if (falsePositiveRate > maxFalsePositiveRate) {
    reasons.push(`υψηλές ψευδείς αποτυχίες σε καθαρές εκτελέσεις (${Math.round(falsePositiveRate * 100)}% > ${Math.round(maxFalsePositiveRate * 100)}%)`);
  }

  return {
    healthy: reasons.length === 0,
    detectionRate: Number(detectionRate.toFixed(4)),
    falsePositiveRate: Number(falsePositiveRate.toFixed(4)),
    reasons,
  };
}

function compareUpgrade(baseline, candidate) {
  const baseEval = evaluateHealth(baseline);
  const candEval = evaluateHealth(candidate);
  const detectionDelta = Number((candEval.detectionRate - baseEval.detectionRate).toFixed(4));
  const fpDelta = Number((candEval.falsePositiveRate - baseEval.falsePositiveRate).toFixed(4));
  const blockRelease = !candEval.healthy || detectionDelta < -0.02 || fpDelta > 0.02;

  return {
    baseline: baseEval,
    candidate: candEval,
    detectionDelta,
    fpDelta,
    blockRelease,
  };
}

module.exports = { evaluateHealth, compareUpgrade };
