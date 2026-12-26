'use strict';

const READ_METHODS = new Set(['GET', 'HEAD']);
const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const MUTATING_PATH_RE = /(\/cart(?:\/|$)|\/checkout(?:\/|$)|\/orders?(?:\/|$)|\/signup(?:\/|$)|\/register(?:\/|$)|\/account\/delete(?:\/|$))/i;

function evaluateProdRequest({
  method = 'GET',
  path = '/',
  requestCountInWindow = 0,
  maxRequestsPerMinute = 60,
  userAgent = '',
  toolPrefix = 'QA-Workstation-Monitor',
} = {}) {
  const upperMethod = String(method || '').toUpperCase();
  const requestCount = requestCountInWindow;
  const requestLimit = maxRequestsPerMinute;
  const requestPath = typeof path === 'string' ? path : '';
  const reasons = [];

  if (!READ_METHODS.has(upperMethod)) {
    reasons.push(WRITE_METHODS.has(upperMethod)
      ? `απαγορεύεται μέθοδος εγγραφής (${upperMethod}) στην παραγωγή`
      : `μη υποστηριζόμενη μέθοδος (${upperMethod || 'EMPTY'})`);
  }
  if (MUTATING_PATH_RE.test(requestPath)) reasons.push(`απαγορεύεται διαδρομή μεταβολής κατάστασης (${requestPath})`);

  if (!Number.isSafeInteger(requestCount) || requestCount < 0 || !Number.isSafeInteger(requestLimit) || requestLimit < 1) {
    reasons.push('μη έγκυρο όριο ρυθμού');
  } else if (requestCount >= requestLimit) {
    reasons.push(`υπέρβαση ορίου ρυθμού (${requestCount}/${requestLimit} ανά λεπτό)`);
  }

  const agent = typeof userAgent === 'string' ? userAgent : '';
  const prefix = typeof toolPrefix === 'string' && toolPrefix ? toolPrefix : 'QA-Workstation-Monitor';
  if (!agent.includes(prefix)) reasons.push(`λείπει αναγνωρίσιμο αναγνωριστικό εργαλείου (${prefix})`);

  return {
    allowed: reasons.length === 0,
    readOnly: true,
    reasons,
    headers: {
      'User-Agent': agent || `${prefix}/1.0 (+read-only)`,
      'X-QA-Monitor': 'read-only',
      'X-Analytics-Opt-Out': '1',
    },
  };
}

module.exports = { evaluateProdRequest };
