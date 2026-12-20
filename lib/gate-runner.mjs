export async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const signal = options.signal ?? AbortSignal.timeout(timeoutMs);
  return fetch(url, { ...options, signal });
}

export async function runGate(name, fn) {
  const start = Date.now();
  try {
    const result = await fn();
    return {
      gate: name,
      durationMs: Date.now() - start,
      ...result,
    };
  } catch (err) {
    return {
      gate: name,
      status: 'FAIL',
      durationMs: Date.now() - start,
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}
