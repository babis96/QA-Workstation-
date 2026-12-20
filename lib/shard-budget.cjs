'use strict';
// ΤΒ-021 · Ενορχήστρωση με shards και προϋπολογισμό χρόνου/κόστους ανά εκτέλεση και ανά πελάτη.

function planShardedRun({
  clientId,
  shards = [],
  timeBudgetMinutes = 30,
  costBudgetUsd = 5,
  costPerMinuteUsd = 0.12,
} = {}) {
  let usedMinutes = 0;
  let usedCostUsd = 0;
  const scheduled = [];
  const uncovered = [];
  let stoppedByBudget = false;

  for (const shard of shards) {
    const minutes = Number(shard.estimatedMinutes ?? 0);
    const shardCost = Number(shard.costUsd ?? minutes * costPerMinuteUsd);

    if (stoppedByBudget || usedMinutes + minutes > timeBudgetMinutes || usedCostUsd + shardCost > costBudgetUsd) {
      stoppedByBudget = true;
      uncovered.push({
        id: shard.id,
        required: Boolean(shard.required),
        reason: usedMinutes + minutes > timeBudgetMinutes ? 'time-budget-exceeded' : 'cost-budget-exceeded',
      });
      continue;
    }

    usedMinutes += minutes;
    usedCostUsd += shardCost;
    scheduled.push({
      id: shard.id,
      estimatedMinutes: minutes,
      costUsd: Number(shardCost.toFixed(4)),
      required: Boolean(shard.required),
    });
  }

  const missingRequired = uncovered.filter(u => u.required).map(u => u.id);

  return {
    clientId,
    partial: uncovered.length > 0,
    stoppedByBudget,
    usedMinutes: Number(usedMinutes.toFixed(2)),
    usedCostUsd: Number(usedCostUsd.toFixed(4)),
    scheduled,
    uncovered,
    missingRequired,
  };
}

module.exports = { planShardedRun };
