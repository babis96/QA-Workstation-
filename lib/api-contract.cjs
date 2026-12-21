'use strict';

function detectType(val) {
  if (val === null) return 'null';
  if (Array.isArray(val)) return 'array';
  return typeof val;
}

function validateContractResult(check, response) {
  const errors = [];
  if (!check || typeof check !== 'object') {
    return { ok: false, errors: ['invalid_check_definition'] };
  }
  if (response && response.timedOut) {
    errors.push('request_timeout');
    return { ok: false, errors };
  }
  if (response && response.networkError) {
    errors.push(`network_error:${response.networkError}`);
    return { ok: false, errors };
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
  if (check.expectedTypes && typeof check.expectedTypes === 'object') {
    const body = response.jsonBody;
    if (!body || typeof body !== 'object') {
      errors.push('json_body_missing_for_types');
    } else {
      for (const [k, expectedType] of Object.entries(check.expectedTypes)) {
        if (Object.prototype.hasOwnProperty.call(body, k)) {
          const actualType = detectType(body[k]);
          if (actualType !== expectedType) {
            errors.push(`type_mismatch:${k}: expected ${expectedType}, got ${actualType}`);
          }
        }
      }
    }
  }
  if (check.expectedEnums && typeof check.expectedEnums === 'object') {
    const body = response.jsonBody;
    if (!body || typeof body !== 'object') {
      errors.push('json_body_missing_for_enums');
    } else {
      for (const [k, allowed] of Object.entries(check.expectedEnums)) {
        if (Array.isArray(allowed) && Object.prototype.hasOwnProperty.call(body, k)) {
          if (!allowed.includes(body[k])) {
            errors.push(`enum_mismatch:${k}: got ${String(body[k])}`);
          }
        }
      }
    }
  }
  const rawBody = typeof response.rawText === 'string' ? response.rawText : (response.jsonBody ? JSON.stringify(response.jsonBody) : '');
  if (check.allowStackTrace !== true && /(at\s+\S+\s+\(.*:\d+:\d+\)|"stack"\s*:)/i.test(rawBody)) {
    errors.push('stack_trace_leaked');
  }
  const expectedHeaders = check.expectedHeaders && typeof check.expectedHeaders === 'object'
    ? check.expectedHeaders
    : null;
  if (expectedHeaders) {
    const actualHeaders = response.headers || {};
    const lowerMap = {};
    for (const [k, v] of Object.entries(actualHeaders)) {
      lowerMap[String(k).toLowerCase()] = String(v);
    }
    for (const [k, expectedVal] of Object.entries(expectedHeaders)) {
      const actualVal = lowerMap[String(k).toLowerCase()];
      if (!actualVal || !actualVal.includes(String(expectedVal))) {
        errors.push(`header_mismatch:${k}`);
      }
    }
  }
  return { ok: errors.length === 0, errors };
}

module.exports = { validateContractResult, detectType };
