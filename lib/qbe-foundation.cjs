'use strict';
function createFoundation(){
  const validId = x => typeof x === 'string' && /^[a-z0-9][a-z0-9_-]{0,63}$/.test(x);
  function tenantKey(tenant,order,run){
    if (![tenant,order,run].every(validId)) throw new Error('invalid_identity');
    return `${tenant}/${order}/${run}`;
  }
  function authorizeRecord(context,record){
    return !!context && !!record && validId(context.tenantId) && validId(record.tenantId) && context.tenantId===record.tenantId && validId(context.orderId) && context.orderId===record.orderId && validId(context.runId) && context.runId===record.runId;
  }
  function reserveBudget(state,request,limits){
    const count=x=>Number.isSafeInteger(x)&&x>=0;
    if(!state||!request||!limits||![state.requests,state.bytes,state.active,request.requests,request.bytes,request.costCents,limits.requests,limits.bytes,limits.active].every(count)) return {allowed:false,reason:'invalid_budget'};
    if(request.costCents!==0||request.freeVerified!==true) return {allowed:false,reason:'cost_not_verified_zero'};
    if(state.active>=limits.active||request.requests>limits.requests-state.requests||request.bytes>limits.bytes-state.bytes) return {allowed:false,reason:'capacity_exceeded'};
    return {allowed:true,state:{requests:state.requests+request.requests,bytes:state.bytes+request.bytes,active:state.active+1}};
  }
  return {tenantKey,authorizeRecord,reserveBudget};
}
module.exports = createFoundation();
