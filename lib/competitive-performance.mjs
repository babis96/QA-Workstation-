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
 return {measurementType:'lab',fieldData:false,sampleCount:samples.length,medians,findings};
}
