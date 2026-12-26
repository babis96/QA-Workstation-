const budgets=new WeakMap();
const keys=['tenantId','orderId','runId'];
const sameScope=(a,b)=>a&&b&&Object.keys(a).length===3&&Object.keys(b).length===3&&
 keys.every(k=>typeof a[k]==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(a[k])&&a[k]===b[k]);
export function createFixtureBatchBudget(scope,limits){
 if(!sameScope(scope,scope)||!limits||!['requests','bytes','durationMs'].every(k=>Number.isSafeInteger(limits[k])&&limits[k]>0)||
  (limits.pages!==undefined&&(!Number.isSafeInteger(limits.pages)||limits.pages<1)))
  throw Error('ECJA_BATCH_BUDGET_INVALID');
 const token=Object.freeze({});
 budgets.set(token,{scope:{...scope},limits:{...limits,pages:limits.pages??limits.requests},usage:{requests:0,bytes:0,pages:0,startedAt:Date.now(),exhausted:false}});
 return token;
}
export function fixtureBatchBudgetSnapshot(token){
 const state=budgets.get(token);
 if(!state)throw Error('ECJA_BATCH_BUDGET_INVALID');
 return {...state.usage,exhausted:state.usage.exhausted||state.usage.requests>=state.limits.requests||
  state.usage.bytes>=state.limits.bytes||state.usage.pages>=state.limits.pages||Date.now()-state.usage.startedAt>=state.limits.durationMs};
}
// Used by the guarded runner. The stricter of the policy and batch limits applies.
export function withFixtureBatchBudget(token,scope,policy,install){
 const state=budgets.get(token);
 if(!state||!sameScope(state.scope,scope))throw Error('ECJA_BATCH_SCOPE_MISMATCH');
 if(!policy||!Number.isSafeInteger(policy.requests)||!Number.isSafeInteger(policy.bytes))throw Error('ECJA_BATCH_POLICY_INVALID');
 const limits={...policy,requests:Math.min(policy.requests,state.limits.requests),bytes:Math.min(policy.bytes,state.limits.bytes),
  durationMs:Math.min(policy.durationMs??Number.MAX_SAFE_INTEGER,state.limits.durationMs),
  pages:Math.min(policy.pages??Number.MAX_SAFE_INTEGER,state.limits.pages)};
 if(fixtureBatchBudgetSnapshot(token).exhausted)throw Error('ECJA_BATCH_BUDGET_EXHAUSTED');
 return install(limits,state.usage);
}
