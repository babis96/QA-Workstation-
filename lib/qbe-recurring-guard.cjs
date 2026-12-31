'use strict';
// The fixture scheduler must stop an in-flight child when consent or admission changes.
const {createFixtureStopMonitor,readState}=require('./fixture-stop-monitor.cjs');
function createRecurringExecutionGuard({store,scope,admission,readConsent,intervalMs=100}){
 if(!store||!scope||!admission||typeof readConsent!=='function'||
  !Number.isSafeInteger(intervalMs)||intervalMs<10||intervalMs>1000)throw Error('RECURRING_GUARD_INVALID');
 const initial=readState(store),stop=createFixtureStopMonitor(store,initial),controller=new AbortController();
 const signal=AbortSignal.any([stop.signal,controller.signal]);
 function check(){
  try{
   stop.check();
   if(controller.signal.aborted||store.recurringState(scope)!=='fixture-active')throw Error('inactive');
   const current=readConsent();
   if(!current||current.configDigest!==admission.configDigest||current.firstDue!==admission.firstDue||
    current.expiresAt!==admission.expiresAt||current.actorId!==admission.actorId||
    !Number.isSafeInteger(current.expiresAt)||current.expiresAt<=Date.now())throw Error('changed');
  }catch{
   if(!controller.signal.aborted)controller.abort(Error('RECURRING_ADMISSION_REVOKED'));
  }
  if(signal.aborted)throw Error('RECURRING_ADMISSION_REVOKED');
 }
 function poll(){try{check();}catch{}}
 try{check();}catch(e){stop.close();throw e;}
 const timer=setInterval(poll,intervalMs);timer.unref();
 return Object.freeze({signal,stopGeneration:initial.generation,check,close(){clearInterval(timer);stop.close();}});
}
module.exports={createRecurringExecutionGuard};
