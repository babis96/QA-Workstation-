'use strict';

function validateContractResult(check, response) {
  const errors = [];
  if (!check || typeof check !== 'object') {
    return { ok: false, errors: ['invalid_check_definition'] };
  }
  const expectedStatus = Number(check.expectedStatus ?? 200);
  if (response.status !== expectedStatus) {
    errors.push(`status_mismatch: expected ${expectedStatus}, got ${response.status}`);
  }
  if (typeof check.maxLatencyMs === 'number' && response.latencyMs > check.maxLatencyMs) {
    errors.push(`latency_exceeded: ${response.latencyMs}ms > ${check.maxLatencyMs}ms`);
  }
  const requiredKeys = Array.isArray(check.requiredKeys) ? check.requiredKeys : [];
  if (requiredKeys.length > 0) {
    const body = response.jsonBody;
    if (!body || typeof body !== 'object') {
      errors.push('json_body_missing');
    } else {
      for (const key of requiredKeys) {
        if (!Object.prototype.hasOwnProperty.call(body, key)) {
          errors.push(`missing_key:${key}`);
        }
      }
    }
  }
  return { ok: errors.length === 0, errors };
}

module.exports = { validateContractResult };
