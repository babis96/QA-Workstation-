const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===k;
export function validateStackScenario(s,paths){
  if(!keys(s,'apiPath,attempts,dataPath,delayMs,recordId,uiPath,version')||s.version!==1||
    !['record1'].includes(s.recordId)||!['/stack/ui','/stack/ui-stale'].includes(s.uiPath)||
    !['/stack/api','/stack/api-stale'].includes(s.apiPath)||s.dataPath!=='/stack/data'||
    !Number.isSafeInteger(s.attempts)||s.attempts<1||s.attempts>3||
    !Number.isSafeInteger(s.delayMs)||s.delayMs<0||s.delayMs>200||
    ![s.uiPath,s.apiPath,s.dataPath].every(p=>paths.includes(p)))throw Error('UQA_STACK_SCENARIO');
  return true;
}
