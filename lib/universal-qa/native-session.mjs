import { request } from 'node:http';
import { createHash } from 'node:crypto';
import { digest,freeze,identifier } from './contracts.mjs';

const keys=(x,k)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join(',')===k;
const hash=b=>createHash('sha256').update(b).digest('hex');
const platformDrivers={Android:'UiAutomator2',iOS:'XCUITest',Windows:'Windows',mac:'Mac2'};
function boundedString(s){return typeof s==='string'&&s.length>0&&s.length<=256&&!/[\u0000-\u001f]/.test(s);}
export function validateNativeConfig(c,now=Date.now()){
  if(!keys(c,'appId,approval,automationName,checks,deviceId,endpoint,limits,platform,screenshotSha256,sessionId')||
    !keys(c.approval,'approvedAt,approver,expiresAt,reference')||
    !keys(c.limits,'maxBytes,timeoutMs')||typeof c.platform!=='string'||!Object.hasOwn(platformDrivers,c.platform)||
    c.automationName!==platformDrivers[c.platform]||!boundedString(c.deviceId)||!boundedString(c.appId)||
    typeof c.sessionId!=='string'||!/^[A-Za-z0-9_-]{1,128}$/.test(c.sessionId))throw Error('UQA_NATIVE_CONFIG');
  const a=c.approval;[a.approver,a.reference].forEach(identifier);
  if(!Number.isSafeInteger(a.approvedAt)||!Number.isSafeInteger(a.expiresAt)||a.approvedAt<0||
    a.approvedAt>now||a.expiresAt<=now||a.expiresAt-a.approvedAt>30*86400000)throw Error('UQA_NATIVE_APPROVAL');
  let u;try{u=new URL(c.endpoint);}catch{throw Error('UQA_NATIVE_ENDPOINT');}
  if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||!u.port||Number(u.port)<1024||u.origin!==c.endpoint)
    throw Error('UQA_NATIVE_ENDPOINT');
  const l=c.limits;
  if(!Number.isSafeInteger(l.maxBytes)||l.maxBytes<1||l.maxBytes>5000000||
    !Number.isSafeInteger(l.timeoutMs)||l.timeoutMs<100||l.timeoutMs>60000||
    !Array.isArray(c.checks)||!c.checks.length||c.checks.length>100||
    !(c.screenshotSha256===null||typeof c.screenshotSha256==='string'&&/^[a-f0-9]{64}$/.test(c.screenshotSha256)))
    throw Error('UQA_NATIVE_LIMIT');
  const ids=new Set(['screenshot']);
  for(const x of c.checks){
    if(!keys(x,'expectedCount,id,locator')||!keys(x.locator,'using,value')||
      !['accessibility id','id'].includes(x.locator.using)||!boundedString(x.locator.value)||
      !Number.isSafeInteger(x.expectedCount)||x.expectedCount<0||x.expectedCount>1000)
      throw Error('UQA_NATIVE_CHECK');
    identifier(x.id);if(ids.has(x.id))throw Error('UQA_NATIVE_CHECK');ids.add(x.id);
  }
  return u;
}
// Uses an already-created, explicitly approved local WebDriver session.
// No session creation, gestures, app installation or arbitrary WebDriver commands are exposed.
export async function checkNativeSession(c,{now=Date.now,isStopped=()=>false}={}){
  const u=validateNativeConfig(c,now()),signal=AbortSignal.timeout(c.limits.timeoutMs);
  let bytes=0,requests=0;
  async function call(method,path,body){
    if(isStopped()||signal.aborted||now()>=c.approval.expiresAt)throw Error('UQA_NATIVE_STOPPED');
    const data=body===undefined?null:Buffer.from(JSON.stringify(body));
    requests++;
    return new Promise((resolve,reject)=>{
      const req=request({hostname:'127.0.0.1',port:Number(u.port),path,method,agent:false,signal,
        headers:{accept:'application/json',...(data?{'content-type':'application/json','content-length':data.length}:{})}},
        async res=>{
          try{
            if(res.statusCode!==200){res.destroy();throw Error('UQA_NATIVE_DRIVER');}
            const chunks=[];
            for await(const chunk of res){
              bytes+=chunk.length;if(bytes>c.limits.maxBytes){res.destroy();throw Error('UQA_NATIVE_BYTES');}
              chunks.push(Buffer.from(chunk));
            }
            if(isStopped()||signal.aborted||now()>=c.approval.expiresAt)throw Error('UQA_NATIVE_STOPPED');
            const result=JSON.parse(Buffer.concat(chunks).toString('utf8'));
            if(!result||!Object.hasOwn(result,'value')||result.value?.error)throw Error('UQA_NATIVE_DRIVER');
            resolve(result.value);
          }catch(e){reject(e);}
        });
      req.once('error',reject);req.end(data);
    });
  }
  const base='/session/'+c.sessionId;
  const session=await call('GET',base+'/appium/capabilities'),caps=session?.capabilities;
  const actualPlatform=caps?.platformName,actualDriver=caps?.['appium:automationName']??caps?.automationName,
    actualDevice=caps?.['appium:udid']??caps?.udid,
    actualApp=caps?.['appium:appPackage']??caps?.['appium:bundleId']??caps?.['appium:app']??caps?.app;
  if(typeof actualPlatform!=='string'||actualPlatform.toLowerCase()!==c.platform.toLowerCase()||
    typeof actualDriver!=='string'||actualDriver.toLowerCase()!==c.automationName.toLowerCase()||
    actualDevice!==c.deviceId||actualApp!==c.appId)throw Error('UQA_NATIVE_SESSION_MISMATCH');
  const results=[];
  for(const x of c.checks){
    const value=await call('POST',base+'/elements',x.locator);
    if(!Array.isArray(value)||value.length>1000||value.some(e=>!e||typeof e['element-6066-11e4-a52e-4f735466cecf']!=='string'))
      throw Error('UQA_NATIVE_DRIVER');
    results.push({id:x.id,expectedCount:x.expectedCount,actualCount:value.length,
      verdict:value.length===x.expectedCount?'PASS':'FAIL'});
  }
  if(c.screenshotSha256!==null){
    const value=await call('GET',base+'/screenshot');
    if(typeof value!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(value))throw Error('UQA_NATIVE_SCREENSHOT');
    const png=Buffer.from(value,'base64');
    if(png.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error('UQA_NATIVE_SCREENSHOT');
    const sha256=hash(png);
    results.push({id:'screenshot',sha256,verdict:sha256===c.screenshotSha256?'PASS':'FAIL'});
  }
  if(isStopped()||signal.aborted||now()>=c.approval.expiresAt)throw Error('UQA_NATIVE_STOPPED');
  return freeze({status:results.every(r=>r.verdict==='PASS')?'PASS':'FAIL',platform:c.platform,
    scopeDigest:digest({endpoint:c.endpoint,platform:c.platform,driver:c.automationName,device:c.deviceId,app:c.appId,
      session:c.sessionId,approval:c.approval,checks:c.checks,screenshot:c.screenshotSha256}),
    results,usage:{requests,bytes},limitations:['Existing local session only','Read-only element counts and optional screenshot hash']});
}
