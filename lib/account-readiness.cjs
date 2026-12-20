'use strict';
// ΤΒ-018 · Έλεγχος κατάστασης δοκιμαστικού λογαριασμού (ξεχωρίζει λήξη/κλείδωμα από βλάβη εφαρμογής).
function evaluateAccountExpiry({ expiresAt, locked = false, now = Date.now() } = {}) {
  if (locked) {
    return { runnable: false, state: 'account-locked', reason: 'ο δοκιμαστικός λογαριασμός είναι κλειδωμένος' };
  }
  if (!expiresAt) {
    return { runnable: true, state: 'account-ok', reason: 'δεν δηλώθηκε ημερομηνία λήξης' };
  }
  const ts = typeof expiresAt === 'number' ? expiresAt : Date.parse(expiresAt);
  if (Number.isNaN(ts)) {
    return { runnable: false, state: 'account-invalid', reason: 'μη έγκυρη ημερομηνία λήξης λογαριασμού' };
  }
  if (ts <= now) {
    return { runnable: false, state: 'account-expired', reason: 'ο δοκιμαστικός λογαριασμός έχει λήξει' };
  }
  return { runnable: true, state: 'account-ok', reason: 'ο δοκιμαστικός λογαριασμός είναι ενεργός' };
}

module.exports = { evaluateAccountExpiry };
