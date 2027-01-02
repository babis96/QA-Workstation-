import { assertFixtureTarget } from '../qbe-execution-gateway.mjs';
import { assertAdmission, digest, freeze } from './contracts.mjs';
import { discoverLinks, inspectDocument } from './discovery.mjs';
import { installScopedGuard,assertBrowserMatrix } from './transport.mjs';

// This adapter is intentionally limited to loopback fixtures and read-only navigation.
// The existing gateway owns network enforcement. No live target or form submission is supported.
export async function inspectLocalFixture({ browser, plan, grant, startPath, engine=null, transport = null,
  limits = { pages: 10, requests: 100, bytes: 2_000_000, durationMs: 20000 },
  isStopped = () => false, clock = Date.now }) {
  if (grant.environment !== 'fixture') throw Error('UQA_FIXTURE_REQUIRED');
  assertBrowserMatrix(plan,browser,engine);
  const origin = assertFixtureTarget(grant.origin).origin;
  for (const [k, max] of Object.entries({ pages: 20, requests: 200, bytes: 5_000_000, durationMs: 60000 })) {
    if (!Number.isSafeInteger(limits[k]) || limits[k] < 1 || limits[k] > max) throw Error('UQA_BROWSER_BUDGET');
  }
  const admit = url => {
    if (isStopped()) throw Error('UQA_STOPPED');
    return assertAdmission(plan, grant, { url, action: 'read', now: clock() });
  };
  admit(origin + startPath);
  const allowed = plan.cases.filter(c => c.executable && ['navigation','content','forms'].includes(c.capability)
    && c.steps.some(s => s.action === 'read')).map(c => c.path);
  const usage = { requests: 0, bytes: 0, pages: 0, startedAt: Date.now() };
  const context = await browser.newContext({ serviceWorkers: 'block' });
  // Every explicitly planned path is attempted even when it is not linked from the start page.
  const records = [], visited = new Set(), queue = [...new Set([startPath, ...allowed])];
  try {
    await installScopedGuard({transport,context,origin,limits,isStopped,usage,authorize:req => {
      try { return ['GET','HEAD'].includes(req.method()) && admit(req.url()); } catch { return false; }
    }});
    const page = await context.newPage();
    while (queue.length && visited.size < limits.pages && !usage.exhausted && !isStopped()) {
      const path = queue.shift();
      if (visited.has(path)) continue;
      visited.add(path);
      try {
        admit(origin + path);
        const remaining = limits.durationMs - (Date.now() - usage.startedAt);
        if (remaining <= 0) break;
        const response = await page.goto(origin + path, { waitUntil: 'domcontentloaded', timeout: remaining });
        if (!response) throw Error('UQA_RESPONSE_MISSING');
        const document = await page.evaluate(inspectDocument);
        const found = discoverLinks({ base: origin + path, hrefs: document.links, allowedPaths: allowed, limit: limits.pages });
        const summary = { path, status: response.status(), images: document.images, forms: document.forms,
          links: found.paths, rejected: found.rejected };
        records.push({ ...summary, digest: digest(summary) });
        for (const next of found.paths) if (!visited.has(next) && !queue.includes(next)) queue.push(next);
      } catch {
        records.push({ path, state: 'ERROR', reason: isStopped() ? 'stopped' : 'navigation_or_driver_error' });
      }
    }
    return freeze({ planDigest: plan.digest, tenant: grant.tenant, project: grant.project,
      records, usage: { ...usage }, remainingPaths: queue.filter(p => !visited.has(p)),
      stopped: isStopped() || !!usage.exhausted });
  } finally { await context.close(); }
}
