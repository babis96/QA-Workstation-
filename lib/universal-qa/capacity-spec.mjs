export function validateCapacity(s){
  if(!s||Object.keys(s).sort().join(',')!=='abortAfterErrors,concurrency,durationMs,requests,timeoutMs,version,warmup'||
    s.version!==1)throw Error('UQA_CAPACITY_SCENARIO');
  for(const [key,min,max] of [['requests',1,100],['concurrency',1,8],['warmup',0,10],
    ['durationMs',1000,15000],['timeoutMs',100,3000],['abortAfterErrors',1,10]])
    if(!Number.isSafeInteger(s[key])||s[key]<min||s[key]>max)throw Error('UQA_CAPACITY_LIMIT');
  return true;
}
