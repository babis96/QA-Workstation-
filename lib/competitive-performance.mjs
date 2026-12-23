export const profiles=Object.freeze({baseline:Object.freeze({latency:0,downloadThroughput:-1,uploadThroughput:-1}),slow:Object.freeze({latency:200,downloadThroughput:200000,uploadThroughput:100000})});
export async function configureLabNetwork(context,page,profile){
 if(!Object.hasOwn(profiles,profile))throw Error('INVALID_LAB_PROFILE');
 const session=await context.newCDPSession(page);
 await session.send('Network.enable');
 await session.send('Network.setCacheDisabled',{cacheDisabled:true});
 await session.send('Network.emulateNetworkConditions',{offline:false,...profiles[profile]});
 return session;
}
export function summarizeLab(samples,thresholds){
 if(!Array.isArray(samples)||![3,5,7].includes(samples.length))throw Error('INVALID_LAB_SAMPLES');
 const metrics=['lcp','cls','ttfb'],medians={},findings=[];
 for(const key of metrics){
 const values=samples.map(s=>s[key]);
 if(values.some(v=>!Number.isFinite(v)||v<0||(key!=='cls'&&v===0))||!Number.isFinite(thresholds?.[key])||thresholds[key]<=0)throw Error('INVALID_LAB_METRIC');
 values.sort((a,b)=>a-b);medians[key]=values[values.length>>1];
 if(medians[key]>=thresholds[key])findings.push({metric:key,median:medians[key],threshold:thresholds[key]});
 }
 return {measurementType:'lab',fieldData:false,sampleCount:samples.length,medians,thresholds:Object.fromEntries(metrics.map(k=>[k,thresholds[k]])),findings};
}

export function createClsAccumulator(){
 let first=null,last=0,sum=0,max=0;
 return entries=>{for(const e of entries){if(e.hadRecentInput)continue;if(first===null||e.startTime-last>=1000||e.startTime-first>=5000){first=e.startTime;sum=0;}last=e.startTime;sum+=e.value;max=Math.max(max,sum);}return max;};
}

export async function measureGuardedLab(context,page,url,{profile,thresholds,samples=3},guard){
 if(![3,5,7].includes(samples))throw Error('INVALID_LAB_SAMPLES');
 if(typeof guard?.setLabLatency!=='function')throw Error('LAB_GUARD_REQUIRED');
 const session=await configureLabNetwork(context,page,profile);
 try{
 guard.setLabLatency(profiles[profile].latency);
 await page.addInitScript({content:'('+function(factory){window.__competitiveLab={lcp:0,cls:0};const accumulate=factory();new PerformanceObserver(l=>{for(const e of l.getEntries())window.__competitiveLab.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{window.__competitiveLab.cls=accumulate(l.getEntries());}).observe({type:'layout-shift',buffered:true});}.toString()+')('+createClsAccumulator.toString()+');'});
 const runs=[];
 for(let i=0;i<samples;i++){const response=await page.goto(url,{waitUntil:'load',timeout:15000});if(!response?.ok()||page.url()!==url)throw Error('LAB_NAVIGATION_BLOCKED');await page.waitForTimeout(1000);runs.push(await page.evaluate(()=>({...window.__competitiveLab,ttfb:performance.getEntriesByType('navigation')[0]?.responseStart})));}
 return {...summarizeLab(runs,thresholds),profile,runs,thresholds:{lcp:thresholds.lcp,cls:thresholds.cls,ttfb:thresholds.ttfb},contextMode:'reused-cache-disabled',networkScope:'guarded-response-latency; upstream bandwidth not throttled'};
 }finally{guard.setLabLatency(0);await session.send('Network.emulateNetworkConditions',{offline:false,...profiles.baseline});await session.detach();}
}
