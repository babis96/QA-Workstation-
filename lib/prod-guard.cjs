'use strict';
// ΤΒ-024 · Λειτουργία παρακολούθησης παραγωγής: μόνο ανάγνωση, όριο ρυθμού, αναγνωρίσιμο εργαλείο και εξαίρεση από analytics.

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const MUTATING_PATH_RE = /(\/cart\/add|\/checkout|\/order|\/orders|\/signup|\/register|\/account\/delete)/i;

function evaluateProdRequest({
  method = 'GET',
  path = '/',
  requestCountInWindow = 0,
  maxRequestsPerMinute = 60,
  userAgent = '',
  toolPrefix = 'QA-Workstation-Monitor',
  analyticsOptOutHeader = '1',
} = {}) {
  const upperMethod = String(method || 'GET').toUpperCase();
  const reasons = [];

  if (WRITE_METHODS.has(upperMethod)) {
    reasons.push(`απαγορεύεται μέθοδος εγγραφής (${upperMethod}) στην παραγωγή`);
  }
  if (MUTATING_PATH_RE.test(String(path || ''))) {
    reasons.push(`απαγορεύεται διαδρομή μεταβολής κατάστασης (${path})`);
  }
  if (Number(requestCountInWindow) >= Number(maxRequestsPerMinute)) {
    reasons.push(`υπέρβαση ορίου ρυθμού (${requestCountInWindow}/${maxRequestsPerMinute} ανά λεπτό)`);
  }
  if (!String(userAgent || '').includes(toolPrefix)) {
    reasons.push(`λείπει αναγνωρίσιμο αναγνωριστικό εργαλείου (${toolPrefix})`);
  }

  return {
    allowed: reasons.length === 0,
    readOnly: true,
    reasons,
    headers: {
      'User-Agent': userAgent || `${toolPrefix}/1.0 (+read-only)`,
      'X-QA-Monitor': 'read-only',
      'X-Analytics-Opt-Out': String(analyticsOptOutHeader),
    },
  };
}

module.exports = { evaluateProdRequest };
