// Local dashboard requests must originate from the loopback operator interface.
export function dashboardAccess(req,{action=false}={}){
 const remote=req.socket?.remoteAddress,host=req.headers?.host,origin=req.headers?.origin,
  site=req.headers?.['sec-fetch-site'];
 if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(remote)||
  typeof host!=='string'||!/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/i.test(host))return false;
 let local;
 try{local=new URL('http://'+host).origin;}catch{return false;}
 if(origin!==undefined&&origin!==local)return false;
 if(site!==undefined&&!['same-origin','none'].includes(site))return false;
 // State changes and command execution need an explicit same-origin signal.
 if((action||!['GET','HEAD'].includes(req.method))&&origin!==local&&site!=='same-origin')return false;
 return true;
}
export function readDashboardJson(req,limit=50000){
 if(typeof req.headers['content-type']!=='string'||
  req.headers['content-type'].split(';')[0].trim().toLowerCase()!=='application/json')
  return Promise.reject(Error('JSON_REQUIRED'));
 const length=req.headers['content-length'];
 if(length!==undefined&&(!/^\d+$/.test(length)||Number(length)>limit)){
  req.resume();return Promise.reject(Error('BODY_TOO_LARGE'));
 }
 return new Promise((resolve,reject)=>{
  let size=0,overflow=false;const chunks=[];
  req.on('data',chunk=>{
   size+=chunk.length;
   if(size>limit){overflow=true;chunks.length=0;return;}
   if(!overflow)chunks.push(chunk);
  });
  req.on('end',()=>{
   if(overflow)return reject(Error('BODY_TOO_LARGE'));
   try{resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));}
   catch{reject(Error('INVALID_JSON'));}
  });
  req.on('error',()=>reject(Error('REQUEST_FAILED')));
 });
}
