'use strict';
// Authorization code flow for a public desktop client. The configured issuer,
// endpoints and signing keys come from the protected review trust policy.
const http=require('node:http');
const {randomBytes,createHash,timingSafeEqual}=require('node:crypto');
const {reviewIdentityNonce}=require('./qbe-review-identity.cjs');
const fail=()=>{throw Error('DELIVERY_OIDC_CONFIGURATION_INVALID');};
function endpoint(value,allowLoopback){
 let u;try{u=new URL(value);}catch{fail();}
 if(u.username||u.password||u.hash||!(u.protocol==='https:'||
  (allowLoopback&&u.protocol==='http:'&&u.hostname==='127.0.0.1')))fail();
 return u;
}
function equal(a,b){
 if(typeof a!=='string'||typeof b!=='string')return false;
 const x=Buffer.from(a),y=Buffer.from(b);
 return x.length===y.length&&timingSafeEqual(x,y);
}
async function tokenBody(response){
 if(!response.ok||!response.body)throw Error('DELIVERY_OIDC_EXCHANGE_FAILED');
 const reader=response.body.getReader(),chunks=[];
 let size=0;
 try{
  for(;;){
   const {done,value}=await reader.read();if(done)break;
   size+=value.length;if(size>65536)throw Error('DELIVERY_OIDC_EXCHANGE_FAILED');
   chunks.push(Buffer.from(value));
  }
 }finally{await reader.cancel().catch(()=>{});}
 let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{}
 if(typeof body?.id_token!=='string'||body.id_token.length>16384)throw Error('DELIVERY_OIDC_EXCHANGE_FAILED');
 return body.id_token;
}
// allowLoopback is for local integration tests only. The CLI never enables it.
async function authenticateReview(provider,payload,{onAuthorizationUrl,allowLoopback=false,timeoutMs=300000}={}){
 if(!provider||typeof provider.audience!=='string'||!provider.audience||
  !Array.isArray(provider.humanAcr)||!provider.humanAcr.length||
  provider.humanAcr.some(s=>typeof s!=='string'||!s||/\s/.test(s))||
  !Number.isInteger(provider.redirectPort)||provider.redirectPort<0||provider.redirectPort>65535||
  (!allowLoopback&&provider.redirectPort<1024)||typeof onAuthorizationUrl!=='function'||
  !Number.isSafeInteger(timeoutMs)||timeoutMs<100||timeoutMs>300000)fail();
 const issuer=endpoint(provider.issuer,allowLoopback),auth=endpoint(provider.authorizationEndpoint,allowLoopback);
 const exchange=endpoint(provider.tokenEndpoint,allowLoopback);
 if(issuer.search||exchange.search||auth.search||issuer.origin!==auth.origin||issuer.origin!==exchange.origin)fail();
 const state=randomBytes(32).toString('base64url'),verifier=randomBytes(32).toString('base64url');
 const challenge=createHash('sha256').update(verifier).digest('base64url');
 const nonce=reviewIdentityNonce(payload);
 let resolveCode,rejectCode,timer,used=false;
 const codePromise=new Promise((resolve,reject)=>{resolveCode=resolve;rejectCode=reject;});
 const server=http.createServer((req,res)=>{
  const reply=(status,message)=>{res.writeHead(status,{'content-type':'text/plain','cache-control':'no-store',
   'connection':'close','x-content-type-options':'nosniff'});res.end(message);};
  if(req.method!=='GET'||req.headers.host!==('127.0.0.1:'+server.address()?.port)){reply(400,'Invalid request');return;}
  let url;try{url=new URL(req.url,'http://127.0.0.1');}catch{reply(400,'Invalid request');return;}
  if(url.pathname!=='/callback'||url.searchParams.getAll('state').length!==1||
   !equal(url.searchParams.get('state'),state)||used){reply(400,'Invalid request');return;}
  used=true;
  const codes=url.searchParams.getAll('code'),issuers=url.searchParams.getAll('iss');
  if(url.searchParams.has('error')||codes.length!==1||!codes[0]||codes[0].length>4096||
   issuers.length>1||(issuers.length===1&&issuers[0]!==provider.issuer)){
   reply(400,'Authentication failed');rejectCode(Error('DELIVERY_OIDC_AUTHENTICATION_FAILED'));return;
  }
  reply(200,'Authentication received. Return to the review command.');
  resolveCode(codes[0]);
 });
 try{
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(provider.redirectPort,'127.0.0.1',resolve);});
  const redirect='http://127.0.0.1:'+server.address().port+'/callback';
  const params={client_id:provider.audience,redirect_uri:redirect,response_type:'code',scope:'openid',
   state,nonce,code_challenge:challenge,code_challenge_method:'S256',max_age:'300',prompt:'login',
   acr_values:provider.humanAcr.join(' ')};
  for(const [k,v] of Object.entries(params))auth.searchParams.set(k,v);
  timer=setTimeout(()=>rejectCode(Error('DELIVERY_OIDC_TIMEOUT')),timeoutMs);
  Promise.resolve().then(()=>onAuthorizationUrl(auth.href)).catch(()=>rejectCode(Error('DELIVERY_OIDC_AUTHENTICATION_FAILED')));
  const code=await codePromise;
  clearTimeout(timer);
  let response;
  try{
   response=await fetch(exchange,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),
    headers:{'content-type':'application/x-www-form-urlencoded','accept':'application/json'},
    body:new URLSearchParams({grant_type:'authorization_code',client_id:provider.audience,
     redirect_uri:redirect,code,code_verifier:verifier})});
  }catch{throw Error('DELIVERY_OIDC_EXCHANGE_FAILED');}
  return await tokenBody(response);
 }finally{clearTimeout(timer);server.close();}
}
module.exports={authenticateReview};
