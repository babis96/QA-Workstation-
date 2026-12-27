import tls from 'node:tls';
import {isIP} from 'node:net';
import {assertFixtureTarget} from './qbe-execution-gateway.mjs';

// Certificate inspection uses the same loopback scope and stop signal as HTTP.
export function inspectFixtureTls(value,signal){
 const url=assertFixtureTarget(value);
 if(url.protocol!=='https:'||!signal)throw Error('TLS_SCOPE_REQUIRED');
 signal.throwIfAborted();
 const host=url.hostname.replace(/^\[|\]$/g,'');
 return new Promise((resolve,reject)=>{
  const socket=tls.connect({host,port:Number(url.port)||443,
   ...(isIP(host)?{}:{servername:host}),rejectUnauthorized:false});
  let done=false,timer;
  const finish=(error,result)=>{
   if(done)return;done=true;clearTimeout(timer);signal.removeEventListener('abort',abort);
   socket.destroy();if(error)reject(error);else resolve(result);
  };
  const abort=()=>finish(Error('QBE_EXECUTION_STOPPED'));
  socket.once('error',error=>finish(error));
  socket.once('secureConnect',()=>{
   const cert=socket.getPeerCertificate();
   finish(null,{authorized:socket.authorized,validTo:typeof cert?.valid_to==='string'?cert.valid_to:null});
  });
  signal.addEventListener('abort',abort,{once:true});
  timer=setTimeout(()=>finish(Error('TLS_TIMEOUT')),5000);
  if(signal.aborted)abort();
 });
}
export async function checkFixtureHygiene(runner,value){
 const url=assertFixtureTarget(value),start=Date.now();
 const warn=(id,details,ms=0)=>({id,status:'WARN',level:'CONDITION',http:'-',ms,details});
 const safe=error=>{if(/^QBE_/.test(error?.message||''))throw error;};
 let ssl;
 if(url.protocol!=='https:')ssl=warn('TLS-SSL','Target is not HTTPS');
 else try{
  const result=await runner.inspectTls(url.href);
  const end=Date.parse(result.validTo||''),days=Math.floor((end-Date.now())/86400000);
  if(!result.authorized||!Number.isFinite(days))ssl=warn('TLS-SSL','Certificate is not trusted or has no expiry',Date.now()-start);
  else ssl={id:'TLS-SSL',status:days<7?'FAIL':days<30?'WARN':'PASS',
   level:days<7?'BLOCKER':days<30?'CONDITION':'HEALTHY',http:'-',ms:Date.now()-start,
   details:'Certificate expires in '+days+' days'};
 }catch(error){safe(error);ssl=warn('TLS-SSL','Certificate inspection failed',Date.now()-start);}
 let seo;const seoStart=Date.now();
 try{
  const response=await runner.fetch(url.origin,{signal:AbortSignal.timeout(7000)});
  const html=await response.text(),missing=[];
  if(!/<title[^>]*>[^<]+<\/title>/i.test(html))missing.push('title');
  if(!/<meta[^>]+name=["']description["'][^>]*content=["'][^"']+["']/i.test(html))missing.push('meta-description');
  for(const name of ['robots.txt','sitemap.xml']){
   let ok=false;
   try{ok=(await runner.fetch(url.origin+'/'+name,{signal:AbortSignal.timeout(4000)})).ok;}
   catch(error){safe(error);}
   if(!ok)missing.push(name);
  }
  seo={id:'SEO-META',status:missing.length?'WARN':'PASS',level:'ADVISORY',http:String(response.status),
   ms:Date.now()-seoStart,details:missing.length?'Missing: '+missing.join(', '):'Title, description, robots.txt and sitemap.xml present'};
 }catch(error){safe(error);seo=warn('SEO-META','SEO check failed',Date.now()-seoStart);seo.level='ADVISORY';}
 return {ok:true,target:url.origin,checkedAt:new Date().toISOString(),checks:[ssl,seo]};
}
