// Fail-closed admission for external execution. Local fixtures remain separate.
export function assertFixtureTarget(value) {
  const u=new URL(value);
  if (!['http:','https:'].includes(u.protocol)||u.username||u.password||!['127.0.0.1','[::1]'].includes(u.hostname)) throw Error('QBE_EXTERNAL_EXECUTION_BLOCKED');
  return u;
}
export function assertLocalPilotSites(sites) {
  if (!Array.isArray(sites)||!sites.length) throw Error('QBE_INVALID_FIXTURE_SITES');
  for(const site of sites) assertFixtureTarget(site.baseUrl);
}

 // Defense in depth: browser routing is not an OS-level network sandbox.
export function fixtureRequestAllowed(target, requestUrl, method) {
  try {
    return assertFixtureTarget(target).origin === assertFixtureTarget(requestUrl).origin &&
      ['GET','HEAD'].includes(method);
  } catch { return false; }
}
export async function installFixtureBrowserGuard(context, target, budget = null) {
  let requests = 0;
  if (budget !== null && (!Number.isSafeInteger(budget.requests) || budget.requests < 0)) throw Error('QBE_INVALID_REQUEST_BUDGET');
  assertFixtureTarget(target);
  if (typeof context.routeWebSocket !== 'function') throw Error('QBE_WEBSOCKET_GUARD_UNAVAILABLE');
  await context.routeWebSocket('**/*', socket => socket.close());
  await context.route('**/*', async route => {
    const req = route.request();
    if (!fixtureRequestAllowed(target, req.url(), req.method())) return route.abort('blockedbyclient');
    // Do not let the browser automatically follow redirects beyond the route handler.
    if (budget !== null && requests >= budget.requests) return route.abort('blockedbyclient');
    requests++;
    const response = await route.fetch({maxRedirects:0, timeout:10000});
    if (response.status() >= 300 && response.status() < 400) return route.abort('blockedbyclient');
    return route.fulfill({response});
  });
}
