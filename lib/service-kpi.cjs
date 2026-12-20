'use strict';
// ΤΒ-035 · Πακέτα υπηρεσίας, πραγματικό κόστος ανά εκτέλεση/πελάτη και τριμηνιαία ανασκόπηση KPI.

function evaluateServiceEconomics({
  clientId,
  packageName = 'starter',
  includedRuns = 30,
  runs = [],
  overageRateUsd = 1.5,
  slaTargetPct = 99.0,
  includedScope = [],
  excludedScope = [],
} = {}) {
  const list = runs || [];
  const totalCostUsd = list.reduce((sum, r) => sum + Number(r.costUsd || 0), 0);
  const totalMinutes = list.reduce((sum, r) => sum + Number(r.minutes || 0), 0);
  const passedRuns = list.filter(r => r.passed === true).length;
  const overageRuns = Math.max(0, list.length - includedRuns);
  const overageCostUsd = Number((overageRuns * overageRateUsd).toFixed(4));
  const actualSlaPct = list.length ? Number(((passedRuns / list.length) * 100).toFixed(2)) : 100;

  return {
    clientId,
    packageName,
    runCount: list.length,
    overageRuns,
    overageCostUsd,
    totalMinutes: Number(totalMinutes.toFixed(2)),
    totalCostUsd: Number((totalCostUsd + overageCostUsd).toFixed(4)),
    avgCostPerRunUsd: list.length ? Number(((totalCostUsd + overageCostUsd) / list.length).toFixed(4)) : 0,
    actualSlaPct,
    slaTargetPct,
    slaMet: actualSlaPct >= slaTargetPct,
    scope: {
      included: includedScope,
      excluded: excludedScope,
    },
  };
}

module.exports = { evaluateServiceEconomics };
