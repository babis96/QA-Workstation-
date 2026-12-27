'use strict';
// ΤΒ-030 · Έλεγχος email συναλλαγών: απουσία, καθυστέρηση παράδοσης, σύγκριση ποσού και σύνδεσμοι.

function evaluateTransactionalEmail({
  kind = 'order_confirmation',
  received = false,
  delaySeconds = null,
  maxDelaySeconds = 60,
  expectedTotal = null,
  actualTotal = null,
  links = [],
} = {}) {
  const issues = [];

  if (!received) {
    issues.push({ code: 'MAIL-MISSING', message: `δεν παραλήφθηκε email για ${kind}` });
    return { ok: false, status: 'missing', issues };
  }

  if (typeof delaySeconds === 'number' && delaySeconds > maxDelaySeconds) {
    issues.push({
      code: 'MAIL-DELAYED',
      message: `καθυστέρηση ${delaySeconds}s πέρα από το όριο ${maxDelaySeconds}s`,
    });
  }

  if (typeof expectedTotal === 'number' && actualTotal !== expectedTotal) {
    issues.push({
      code: 'MAIL-TOTAL-MISMATCH',
      message: `αναμενόμενο σύνολο ${expectedTotal}, βρέθηκε ${actualTotal}`,
    });
  }

  for (const link of links || []) {
    if (!link.url || link.ok === false || (typeof link.status === 'number' && link.status >= 400)) {
      issues.push({
        code: 'MAIL-BROKEN-LINK',
        message: `σπασμένος σύνδεσμος (${link.url || 'missing'})`,
      });
    }
  }

  const status = issues.some(i => i.code !== 'MAIL-DELAYED')
    ? 'invalid'
    : issues.length
      ? 'delayed'
      : 'ok';

  return { ok: issues.length === 0, status, issues };
}

module.exports = { evaluateTransactionalEmail };
