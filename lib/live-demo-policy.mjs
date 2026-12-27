// Live demo requests require an explicit operator allowlist for every origin.
export function requireLiveDemoApproval(value,env=process.env){
 let url,origins;
 try{url=new URL(value);}catch{throw Error('LIVE_DEMO_TARGET_INVALID');}
 if(url.protocol!=='https:'||url.username||url.password||url.hash)throw Error('LIVE_DEMO_TARGET_INVALID');
 if(env.QA_ALLOW_LIVE_DEMO!=='1')throw Error('LIVE_DEMO_APPROVAL_REQUIRED');
 try{origins=JSON.parse(env.QA_DEMO_APPROVED_ORIGINS||'null');}catch{throw Error('LIVE_DEMO_APPROVAL_INVALID');}
 if(!Array.isArray(origins)||!origins.length||origins.length>16||new Set(origins).size!==origins.length||
  origins.some(origin=>{
   try{const u=new URL(origin);return typeof origin!=='string'||u.protocol!=='https:'||
    u.username||u.password||origin!==u.origin;}catch{return true;}
  }))throw Error('LIVE_DEMO_APPROVAL_INVALID');
 if(!origins.includes(url.origin))throw Error('LIVE_DEMO_ORIGIN_NOT_APPROVED');
 return url.href;
}
export async function fetchLiveDemo(value,{env=process.env,fetchImpl=globalThis.fetch,readBody=true}={}){
 const url=requireLiveDemoApproval(value,env),start=Date.now();
 try{
  const response=await fetchImpl(url,{redirect:'error',signal:AbortSignal.timeout(12000),
   headers:{'user-agent':'QA-Workstation-Audit/1.2'}});
  const h=Object.fromEntries(response.headers.entries());
  let body='';
  if(response.body){
   const reader=response.body.getReader(),chunks=[];let size=0;
   try{
    if(!readBody){await reader.cancel();}
    else{
     for(;;){
      const {done,value:chunk}=await reader.read();if(done)break;
      size+=chunk.byteLength;
      if(size>1048576){await reader.cancel();throw Error('RESPONSE_LIMIT');}
      chunks.push(Buffer.from(chunk));
     }
     body=Buffer.concat(chunks).toString('utf8');
    }
   }finally{reader.releaseLock();}
  }
  return {ok:true,st:response.status,ms:Date.now()-start,h,body};
 }catch{return {ok:false,st:0,ms:Date.now()-start,h:{},body:'',err:'REQUEST_FAILED'};}
}
