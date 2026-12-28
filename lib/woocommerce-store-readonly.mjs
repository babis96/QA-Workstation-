import {createHash} from 'node:crypto';
import {Agent,request as httpRequest} from 'node:http';

// This adapter only reads explicitly scoped products on isolated loopback stores.
const id=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
const positive=n=>Number.isSafeInteger(n)&&n>0;
const sku=s=>typeof s==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(s);
const sha=b=>createHash('sha256').update(b).digest('hex');
function fail(code){throw Error('WC_'+code);}
function minor(value){
 if(typeof value!=='string'||!/^[0-9]{1,14}$/.test(value))fail('PRODUCT_UNSUPPORTED');
 const n=Number(value);if(!Number.isSafeInteger(n))fail('PRODUCT_UNSUPPORTED');return n;
}
export function normalizeWooScope(input){
 if(!input||!['tenantId','orderId','runId'].every(k=>id(input[k]))||
  !Array.isArray(input.products)||!input.products.length||input.products.length>100||
  !input.products.every(p=>p&&positive(p.id)&&sku(p.sku))||
  new Set(input.products.map(p=>p.id)).size!==input.products.length||
  new Set(input.products.map(p=>p.sku)).size!==input.products.length||
  !Number.isSafeInteger(input.expiresAt)||input.expiresAt<=Date.now()||
  input.expiresAt>Date.now()+900000)fail('SCOPE_INVALID');
 let url;try{url=new URL(input.origin);}catch{fail('ORIGIN_DENIED');}
 if(url.protocol!=='http:'||url.hostname!=='127.0.0.1'||!url.port||url.username||url.password||
  url.pathname!=='/'||url.search||url.hash||input.origin!==url.origin)fail('ORIGIN_DENIED');
 const l=input.limits;
 if(!l||!positive(l.requests)||l.requests>100||!positive(l.bytes)||l.bytes>2000000||
  !positive(l.durationMs)||l.durationMs>900000)fail('LIMITS_INVALID');
 return Object.freeze({tenantId:input.tenantId,orderId:input.orderId,runId:input.runId,
  origin:url.origin,products:Object.freeze(input.products.map(p=>Object.freeze({id:p.id,sku:p.sku})).sort((a,b)=>a.id-b.id)),
  expiresAt:input.expiresAt,limits:Object.freeze({requests:l.requests,bytes:l.bytes,durationMs:l.durationMs})});
}
export function projectWooProduct(raw,expected){
 if(!raw||raw.id!==expected.id||raw.sku!==expected.sku||raw.type!=='simple'||raw.has_options!==false||
  raw.is_password_protected===true||typeof raw.is_in_stock!=='boolean'||typeof raw.is_purchasable!=='boolean'||
  !raw.prices||!/^[A-Z]{3}$/.test(raw.prices.currency_code||'')||
  !Number.isSafeInteger(raw.prices.currency_minor_unit)||raw.prices.currency_minor_unit<0||raw.prices.currency_minor_unit>6)
  fail('PRODUCT_UNSUPPORTED');
 return {id:raw.id,sku:raw.sku,currency:raw.prices.currency_code,minorUnit:raw.prices.currency_minor_unit,
  priceMinor:minor(raw.prices.price),regularPriceMinor:minor(raw.prices.regular_price),
  inStock:raw.is_in_stock,purchasable:raw.is_purchasable};
}
export function createWooReadonlyAdapter(input){
 const scope=normalizeWooScope(input),scopeDigest=sha(JSON.stringify(scope)),started=performance.now();
 const products=new Map(scope.products.map(p=>[p.id,p])),active=new Set();
 // An explicit agent avoids environment-configured HTTP proxies.
 const agent=new Agent({keepAlive:false,proxyEnv:{}}),port=Number(new URL(scope.origin).port);
 let requests=0,bytes=0,stopped=false;
 const remaining=()=>Math.min(scope.expiresAt-Date.now(),scope.limits.durationMs-(performance.now()-started));
 function stop(){stopped=true;for(const controller of active)controller.abort();agent.destroy();}
 function admit(){
  if(stopped||remaining()<=0){stop();fail('STOPPED');}
  if(requests>=scope.limits.requests){stop();fail('REQUEST_LIMIT');}
  requests++;
 }
 async function readProduct(productId){
  const expected=products.get(productId);
  if(!expected)fail('PRODUCT_NOT_IN_SCOPE');
  admit();
  const controller=new AbortController();active.add(controller);
  const timer=setTimeout(()=>controller.abort(),Math.max(1,Math.min(10000,remaining())));
  try{
   const response=await new Promise((resolve,reject)=>{
    const req=httpRequest({hostname:'127.0.0.1',port,path:'/wp-json/wc/store/v1/products/'+productId,
     method:'GET',agent,signal:controller.signal,headers:{accept:'application/json'}},resolve);
    req.once('error',reject);req.end();
   });
   if(response.statusCode!==200){
    const status=response.statusCode;
    if([401,403,429].includes(status))stop();
    response.destroy();
    fail(status===404?'PRODUCT_UNAVAILABLE':status>=300&&status<400?'REDIRECT_DENIED':'HTTP_DENIED');
   }
   const type=String(response.headers['content-type']||'').split(';')[0].trim().toLowerCase();
   if(type!=='application/json'&&!/^application\/[a-z0-9.+-]+[+]json$/.test(type))fail('CONTENT_TYPE');
   const length=response.headers['content-length'];
   if(length!==undefined&&(!/^[0-9]+$/.test(length)||Number(length)>scope.limits.bytes-bytes)){
    stop();fail('BYTE_LIMIT');
   }
   const chunks=[];
   for await(const chunk of response){
    if(stopped||remaining()<=0){stop();fail('STOPPED');}
    if(bytes+chunk.byteLength>scope.limits.bytes){stop();fail('BYTE_LIMIT');}
    bytes+=chunk.byteLength;chunks.push(Buffer.from(chunk));
   }
   const body=Buffer.concat(chunks);
   let raw;try{raw=JSON.parse(body.toString('utf8'));}catch{fail('INVALID_RESPONSE');}
   const product=projectWooProduct(raw,expected);
   if(stopped||remaining()<=0){stop();fail('STOPPED');}
   return {scope:{tenantId:scope.tenantId,orderId:scope.orderId,runId:scope.runId},
    scopeDigest,bodySha256:sha(body),observedAt:new Date().toISOString(),product};
  }catch(error){
   if(/^WC_/.test(error.message||''))throw error;
   fail(stopped?'STOPPED':'READ_FAILED');
  }finally{clearTimeout(timer);active.delete(controller);controller.abort();}
 }
 return Object.freeze({readProduct,stop,usage:()=>({requests,bytes,stopped})});
}
