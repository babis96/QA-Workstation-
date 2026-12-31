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
export async function installFixtureBrowserGuard(context, target, budget = null, isExecutionStopped = () => false, sharedBudget = null, authorizeRequest = null) {
  let latencyMs=0;
  let requests = 0;
  const usage=sharedBudget||{requests:0,bytes:0,startedAt:Date.now()};
 usage.pages??=0;
 if(!Number.isSafeInteger(usage.pages)||usage.pages<0||
  (budget?.pages!==undefined&&(!Number.isSafeInteger(budget.pages)||budget.pages<0)))throw Error('QBE_INVALID_PAGE_BUDGET');
  if(![usage.requests,usage.bytes,usage.startedAt].every(n=>Number.isSafeInteger(n)&&n>=0)||
   (budget?.durationMs!==undefined&&(!Number.isSafeInteger(budget.durationMs)||budget.durationMs<1)))throw Error('QBE_INVALID_SHARED_BUDGET');
  let stopped = false;
  let remaining = budget?.bytes ?? Infinity;
  if(budget?.bytes !== undefined && (!Number.isSafeInteger(remaining)||remaining<0)) throw Error('QBE_INVALID_BYTE_BUDGET');
  if (budget !== null && (!Number.isSafeInteger(budget.requests) || budget.requests < 0)) throw Error('QBE_INVALID_REQUEST_BUDGET');
  assertFixtureTarget(target);
  if (typeof context.routeWebSocket !== 'function') throw Error('QBE_WEBSOCKET_GUARD_UNAVAILABLE');
  await context.routeWebSocket('**/*', socket => socket.close());
  let tail=Promise.resolve();
  await context.route('**/*', route => {
    const task=tail.then(async()=>{
    const req = route.request();
    if (stopped || usage.exhausted || isExecutionStopped() || !fixtureRequestAllowed(target, req.url(), req.method())) return route.abort('blockedbyclient');
    // Do not let the browser automatically follow redirects beyond the route handler.
    if (budget !== null && (usage.requests >= budget.requests ||
     (budget.durationMs!==undefined&&Date.now()-usage.startedAt>=budget.durationMs))) {usage.exhausted=true;return route.abort('blockedbyclient');}
    if(budget?.pages!==undefined&&typeof req.isNavigationRequest!=='function'){
     usage.exhausted=true;return route.abort('blockedbyclient');
    }
    const navigation=typeof req.isNavigationRequest==='function'&&req.isNavigationRequest();
    if(navigation&&budget?.pages!==undefined&&usage.pages>=budget.pages){
     usage.exhausted=true;return route.abort('blockedbyclient');
    }
    if(authorizeRequest!==null){
     let allowed=false;
     try{allowed=authorizeRequest(req)===true;}catch{}
     if(!allowed)return route.abort('blockedbyclient');
    }
    if(navigation)usage.pages++;
    requests++;usage.requests++;
    let response;
    try {
      const timeLeft=budget?.durationMs===undefined?10000:budget.durationMs-(Date.now()-usage.startedAt);
      response = await route.fetch({maxRedirects:0,maxRetries:0,timeout:Math.max(1,Math.min(10000,timeLeft))});
      if (isExecutionStopped()) { stopped=true; return await route.abort('blockedbyclient'); }
      if ([401,403,429].includes(response.status())) { stopped=true; return await route.abort('blockedbyclient'); }
      if (response.status() >= 300 && response.status() < 400) { stopped=true; return await route.abort('blockedbyclient'); }
      const body=await response.body();
      if(budget?.durationMs!==undefined&&Date.now()-usage.startedAt>=budget.durationMs){
       usage.exhausted=true;return await route.abort('blockedbyclient');
      }
      if(body.byteLength>remaining||(budget?.bytes!==undefined&&usage.bytes+body.byteLength>budget.bytes)){remaining=0;usage.exhausted=true;return await route.abort('blockedbyclient');}
      remaining-=body.byteLength;usage.bytes+=body.byteLength;
      if(latencyMs)await new Promise(resolve=>setTimeout(resolve,latencyMs));
      if(isExecutionStopped()){stopped=true;return await route.abort('blockedbyclient');}
      return await route.fulfill({response,body});
    } catch { await route.abort('blockedbyclient').catch(()=>{}); }
    finally { if(response) await response.dispose(); }
    });
    tail=task.catch(()=>{});
    return task;
  });
  return Object.freeze({setLabLatency(ms){if(![0,200].includes(ms))throw Error('INVALID_GATEWAY_LATENCY');latencyMs=ms;}});
}
