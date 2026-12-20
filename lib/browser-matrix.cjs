'use strict';
// ΤΒ-028 · Μήτρα browsers και συσκευών: αναφορά μόνο όσων εκτελέστηκαν και εντοπισμός browser-specific σφαλμάτων.

function summarizeBrowserMatrix(entries = []) {
  const executed = (entries || []).filter(e => e && e.executed === true);
  const byTest = new Map();

  for (const row of executed) {
    const key = row.testKey || row.title || 'unknown';
    if (!byTest.has(key)) byTest.set(key, []);
    byTest.get(key).push(row);
  }

  const browserSpecificFailures = [];
  for (const [testKey, rows] of byTest.entries()) {
    const failed = rows.filter(r => r.status === 'failed');
    const passed = rows.filter(r => r.status === 'passed');
    if (failed.length === 1 && passed.length >= 1) {
      browserSpecificFailures.push({
        testKey,
        browser: failed[0].browser,
        device: failed[0].device || 'desktop',
      });
    }
  }

  return {
    executedCount: executed.length,
    browsers: [...new Set(executed.map(r => r.browser).filter(Boolean))],
    executed,
    browserSpecificFailures,
  };
}

module.exports = { summarizeBrowserMatrix };
