'use strict';
// ΤΒ-027 · Πακέτο προσβασιμότητας (WCAG 2.1 AA) και συναίνεσης cookies με δήλωση μη νομικής συμβουλής.

const LEGAL_DISCLAIMER = 'Το πακέτο ελέγχου προσβασιμότητας και συναίνεσης δεν αποτελεί νομική γνωμάτευση.';

function evaluateA11yAndConsent({
  consentChoice = 'rejected',
  loadedTrackers = [],
  missingFormLabels = [],
} = {}) {
  const normalizedChoice = String(consentChoice || 'rejected').toLowerCase();
  const issues = [];

  if (normalizedChoice === 'rejected' && (loadedTrackers || []).length > 0) {
    issues.push({
      code: 'CONSENT-TRACKERS-AFTER-REJECT',
      wcag: 'Privacy/Consent',
      message: `φορτώθηκαν trackers (${loadedTrackers.join(', ')}) μετά από απόρριψη συναίνεσης`,
    });
  }

  for (const field of missingFormLabels || []) {
    issues.push({
      code: 'WCAG-MISSING-LABEL',
      wcag: '1.3.1 Info and Relationships / 3.3.2 Labels or Instructions',
      message: `λείπει ετικέτα φόρμας για το πεδίο ${field}`,
    });
  }

  return {
    ok: issues.length === 0,
    consentChoice: normalizedChoice,
    legalDisclaimer: LEGAL_DISCLAIMER,
    issues,
  };
}

module.exports = { evaluateA11yAndConsent, LEGAL_DISCLAIMER };
