'use strict';
// ΤΒ-019 · Μητρώο πελατών και προγραμματισμός παραθύρων/ουράς χωρίς αλληλοκαθυστέρηση.

function isWithinWindow(nowDate, windowCfg, tz = 'UTC') {
  if (!windowCfg) return true;
  const from = Number(windowCfg.fromHour ?? 0);
  const to = Number(windowCfg.toHour ?? 24);
  const hour = Number(new Intl.DateTimeFormat('en-GB', {
    hour: 'numeric',
    hour12: false,
    timeZone: windowCfg.tz || tz,
  }).format(nowDate)) % 24;

  if (from === to) return true;
  if (from < to) return hour >= from && hour < to;
  return hour >= from || hour < to;
}

function scheduleClients(clients, { now = new Date(), maxDelayMinutes = 30, perClientBudgetMinutes = 15 } = {}) {
  const nowDate = typeof now === 'number' || typeof now === 'string' ? new Date(now) : now;
  const queued = [];
  const deferred = [];

  const sorted = [...(clients || [])].sort((a, b) => {
    const prio = { critical: 0, high: 1, standard: 2 };
    return (prio[a.tier] ?? 2) - (prio[b.tier] ?? 2) || String(a.id).localeCompare(String(b.id));
  });

  let cumulativeOffset = 0;

  for (const client of sorted) {
    const active = client.enabled !== false;
    const inWindow = isWithinWindow(nowDate, client.window, client.tz || 'UTC');
    const budget = Number(client.budgetMinutes ?? perClientBudgetMinutes);

    if (!active || !inWindow) {
      deferred.push({
        clientId: client.id,
        reason: !active ? 'client-disabled' : 'outside-window',
        effectiveSchedule: client.window || null,
      });
      continue;
    }

    const expectedDelay = cumulativeOffset;
    const capped = expectedDelay > maxDelayMinutes;

    queued.push({
      clientId: client.id,
      tier: client.tier || 'standard',
      startOffsetMinutes: expectedDelay,
      budgetMinutes: budget,
      delayExceeded: capped,
      effectiveSchedule: client.window || null,
    });

    cumulativeOffset += budget;
  }

  return {
    evaluatedAt: nowDate.toISOString(),
    queued,
    deferred,
    anyDelayExceeded: queued.some(q => q.delayExceeded),
  };
}

module.exports = { isWithinWindow, scheduleClients };
