import { installFixtureBrowserGuard } from '../qbe-execution-gateway.mjs';

export function assertBrowserMatrix(plan,browser,engine=null){
  const selected=engine??(plan.matrix.length===1?plan.matrix[0]:null);
  if(!['chromium','firefox','webkit'].includes(selected)||!plan.matrix.includes(selected)||
    browser?.browserType?.().name()!==selected)throw Error('UQA_BROWSER_MATRIX');
}
// The reserved runner owns enforcement when present. The standalone preview
// retains the existing fixture guard and has no access to a reservation store.
export function installScopedGuard({transport,context,origin,limits,isStopped,usage,authorize}) {
  if (!transport) return installFixtureBrowserGuard(context,origin,limits,isStopped,usage,authorize);
  if (typeof transport.guard!=='function') throw Error('UQA_TRANSPORT');
  return transport.guard(context,{isStopped,sharedBudget:usage,pageLimit:limits.pages,
    requestLimit:limits.requests,byteLimit:limits.bytes,durationLimitMs:limits.durationMs,
    authorizeRequest:authorize});
}
