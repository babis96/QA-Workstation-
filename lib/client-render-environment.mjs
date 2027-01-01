// Child renderers receive only the settings admitted for this delivery.
// In particular, inherited report input paths, output roots, and browser
// overrides must never affect a real client report.
const hostKeys = [
  'PATH', 'HOME', 'USERPROFILE', 'SystemRoot', 'SYSTEMROOT', 'WINDIR',
  'TMP', 'TEMP', 'TMPDIR', 'XDG_CACHE_HOME', 'PLAYWRIGHT_BROWSERS_PATH',
  'LANG', 'LC_ALL'
];

function loopbackOrigin(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' && url.origin === value &&
      !url.username && !url.password &&
      ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  } catch { return false; }
}

// A diagnostic browser and synthetic label are allowed only for a complete
// loopback fixture. The policy and every result must agree on the origin.
export function isLoopbackReportFixture(results, policyScope) {
  if (!results || typeof policyScope?.target !== 'string') return false;
  let origin;
  try {
    const target = new URL(policyScope.target);
    origin = target.origin;
    if (target.href !== origin + '/' || !loopbackOrigin(origin)) return false;
  } catch { return false; }
  let count = 0;
  function visit(suite) {
    if (!suite || typeof suite !== 'object') return false;
    for (const spec of suite.specs || []) {
      for (const result of spec.tests || []) {
        const scopes = (result.annotations || []).filter(a =>
          ['checkout-scope', 'fixture-render-scope'].includes(a.type));
        if (scopes.length !== 1) return false;
        let scope;
        try { scope = JSON.parse(scopes[0].description); } catch { return false; }
        if (!scope || !['local', 'fixture'].includes(scope.environment) ||
            scope.origin !== origin || !loopbackOrigin(scope.origin)) return false;
        count++;
      }
    }
    return Array.isArray(suite.suites || []) && (suite.suites || []).every(visit);
  }
  return Array.isArray(results.suites) && results.suites.every(visit) && count > 0;
}

export function clientRenderEnvironment(parent, {site, stage, scopeDigest, policyPath, lang, synthetic = false}) {
  const env = {};
  for (const key of hostKeys) if (typeof parent[key] === 'string') env[key] = parent[key];
  Object.assign(env, {
    QBE_LOCAL_POLICY: policyPath,
    QA_REPORT_SITE: site,
    QA_REPORT_LANG: lang,
    QA_PREMIUM_REPORT: '1',
    QA_PRIVATE_RENDER_ROOT: stage,
    QA_PRIVATE_RENDER_SCOPE_DIGEST: scopeDigest
  });
  if (synthetic) {
    env.QA_SYNTHETIC_DEMO = '1';
    if (typeof parent.QA_EH_CHROMIUM === 'string') env.QA_EH_CHROMIUM = parent.QA_EH_CHROMIUM;
  }
  return env;
}
