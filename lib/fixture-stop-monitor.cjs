'use strict';
// A durable stop generation prevents a resumed store from reviving an old run.
function readState(store){
 const state=store?.getExecutionStopState?.();
 if(!state||typeof state.stopped!=='boolean'||!Number.isSafeInteger(state.generation)||state.generation<0)
  throw Error('QBE_EXECUTION_STOPPED');
 return state;
}
function createFixtureStopMonitor(store,initial=readState(store)){
 if(initial.stopped)throw Error('QBE_EXECUTION_STOPPED');
 const controller=new AbortController(),bindings=new Set();
 function cancel(){if(!controller.signal.aborted)controller.abort(Error('QBE_EXECUTION_STOPPED'));}
 function isStopped(){
  if(controller.signal.aborted)return true;
  try{const state=readState(store);if(state.stopped||state.generation!==initial.generation)cancel();}
  catch{cancel();}
  return controller.signal.aborted;
 }
 function check(){if(isStopped())throw Error('QBE_EXECUTION_STOPPED');}
 function bindContext(context){
  check();
  if(!context||typeof context.close!=='function')throw Error('QBE_BROWSER_CONTEXT_REQUIRED');
  const close=()=>{try{Promise.resolve(context.close()).catch(()=>{});}catch{}};
  controller.signal.addEventListener('abort',close,{once:true});bindings.add(close);
  if(typeof context.once==='function')context.once('close',()=>{
   controller.signal.removeEventListener('abort',close);bindings.delete(close);
  });
 }
 const timer=setInterval(isStopped,25);timer.unref();
 function close(){
  clearInterval(timer);
  for(const listener of bindings)controller.signal.removeEventListener('abort',listener);
  bindings.clear();
 }
 return Object.freeze({signal:controller.signal,isStopped,check,bindContext,close});
}
module.exports={readState,createFixtureStopMonitor};
