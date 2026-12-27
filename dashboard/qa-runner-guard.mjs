export function evaluateBrowserMatrix(runs = []) {
  const byBrowser = new Map();
  for (const r of runs) {
    const b = String(r.browser || "unknown").toLowerCase();
    const list = byBrowser.get(b) || [];
    list.push({ flow: r.flow, status: r.status, simulatedMobile: Boolean(r.simulatedMobile), retries: Number(r.retries || 0) });
    byBrowser.set(b, list);
  }
  const browsers = [...byBrowser.keys()];
  const failingBrowsers = browsers.filter(b => byBrowser.get(b).some(x => x.status === "FAIL"));
  return { browsers, failingBrowsers, isolatedFailure: failingBrowsers.length === 1, matrix: Object.fromEntries([...byBrowser.entries()].map(([k, v]) => [k, v])) };
}
export function normalizeRunnerExit({ timedOut = false, locked = false, gateExitCode = 0 } = {}) {
  if (locked) return { exitCode: 2, reason: "CONCURRENT_RUN_LOCKED" };
  if (timedOut) return { exitCode: 124, reason: "RUNNER_TIMEOUT" };
  return { exitCode: Number(gateExitCode), reason: gateExitCode === 0 ? "OK" : "GATE_NON_ZERO" };
}