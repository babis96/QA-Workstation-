export async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const timeout = AbortSignal.timeout(timeoutMs);
  const signal = options.signal ? AbortSignal.any([options.signal,timeout]) : timeout;
  return fetch(url, { ...options, signal });
}

export async function runGate(name, fn) {
  const start = Date.now();
  try {
    const result = await fn();
    return {
      gate: name,
      durationMs: Date.now() - start,
      ...result,
    };
  } catch (err) {
    return {
      gate: name,
      status: 'FAIL',
      durationMs: Date.now() - start,
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

import {spawn,spawnSync} from 'node:child_process';
export function execute(command,args,{cwd,env,deadline,signal}){
  if(signal.aborted || Date.now()>=deadline)return Promise.resolve(signal.aborted?130:124);
  return new Promise(resolve=>{
    const windows=process.platform==='win32';
    const child=spawn(command,args,{cwd,env,stdio:'inherit',detached:!windows});
    let forced;
    function stop(code){
      if(forced || !child.pid)return;
      forced=code;
      if(windows)spawnSync('taskkill',['/pid',String(child.pid),'/t','/f']);
      else try{process.kill(-child.pid,'SIGKILL')}catch{child.kill()}
    }
    const timer=setTimeout(()=>stop(124),Math.max(1,deadline-Date.now()));
    const cancel=()=>stop(130);
    signal.addEventListener('abort',cancel,{once:true});
    child.once('error',()=>{forced=2});
    child.once('close',code=>{
      clearTimeout(timer);
      signal.removeEventListener('abort',cancel);
      resolve(forced??code??2);
    });
  });
}
