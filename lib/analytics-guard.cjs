'use strict';
// ΤΒ-029 · Έλεγχος γεγονότων analytics αγοράς: συναίνεση, σχήμα, μοναδικότητα purchase και ακρίβεια ποσού.

const REQUIRED_FIELDS = ['event', 'value', 'currency'];

function validateAnalyticsEvents(events = [], { consentGranted = false, expectedTotal = null } = {}) {
  const errors = [];
  const seenPurchases = new Set();

  for (const ev of events || []) {
    if (!consentGranted) {
      errors.push(`ANALYTICS-NO-CONSENT: εστάλη γεγονός ${ev.event || 'unknown'} χωρίς συναίνεση`);
      continue;
    }

    for (const field of REQUIRED_FIELDS) {
      if (ev[field] === undefined || ev[field] === null || ev[field] === '') {
        errors.push(`ANALYTICS-MISSING-FIELD: λείπει το ${field} από το ${ev.event || 'event'}`);
      }
    }

    if (ev.event === 'purchase') {
      if (!ev.transactionId) {
        errors.push('ANALYTICS-MISSING-TXID: λείπει transactionId από purchase');
      } else if (seenPurchases.has(ev.transactionId)) {
        errors.push(`ANALYTICS-DUPLICATE-PURCHASE: διπλό purchase για ${ev.transactionId}`);
      } else {
        seenPurchases.add(ev.transactionId);
      }

      if (typeof expectedTotal === 'number' && Number(ev.value) !== Number(expectedTotal)) {
        errors.push(`ANALYTICS-AMOUNT-MISMATCH: αναμενόμενο ${expectedTotal}, στάλθηκε ${ev.value}`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    purchaseCount: seenPurchases.size,
    errors,
  };
}

module.exports = { validateAnalyticsEvents };
