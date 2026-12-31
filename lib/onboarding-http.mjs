import http from 'node:http';
import {isIP} from 'node:net';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {equal,email,validateSelectors,RULE_FIELDS} from './customer-onboarding.mjs';
import {SELECTORS} from '../scripts/preflight.mjs';

const assets=new Map([
 ['/', ['../../portal/onboarding.html','text/html; charset=utf-8']],
 ['/portal/onboarding.html',['../../portal/onboarding.html','text/html; charset=utf-8']],
 ['/app.js',['app.js','text/javascript; charset=utf-8']],
 ['/style.css',['style.css','text/css; charset=utf-8']]
]);
const assetRoot=fileURLToPath(new URL('../public/onboarding/',import.meta.url));
const operator={role:'operator',subject:'operator'};
function error(code,status=400){const e=Error(code);e.status=status;throw e;}
async function body(req){
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||''))error('JSON_REQUIRED',415);
 if(Number(req.headers['content-length']||0)>65536)error('BODY_TOO_LARGE',413);
 let size=0;const chunks=[];
 for await(const chunk of req){size+=chunk.length;if(size>65536)error('BODY_TOO_LARGE',413);chunks.push(chunk);}
 try{const v=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!v||typeof v!=='object'||Array.isArray(v))throw Error();return v;}
 catch{error('INVALID_JSON');}
}
function cookie(req,name){
 const c=(req.headers.cookie||'').split(';').map(s=>s.trim()).filter(s=>s.startsWith(name+'='));
 return c.length===1?c[0].slice(name.length+1):null;
}
function clientView(a,role){
 const {domainSource,domainProof,challenge,draft,selectors,certification,...rest}=a;
 return {...rest,challenge:challenge?{name:challenge.payload.queryName,value:challenge.payload.token,
  expiresAt:challenge.payload.expiresAt}:null,
  ...(role==='operator'?{selectors:selectors||null,certification:certification||null}:{}),
  domainVerifiedAt:domainProof?.payload?.issuedAt||null};
}
export function createOnboardingServer({config,store,signer,resolver}){
 const secure=config.origin.startsWith('https://'),name=secure?'__Host-qa-onboard':'qa-onboard';
 function peer(req){
  const remote=req.socket.remoteAddress||'unknown';
  if(!config.trustLoopbackProxy)return remote;
  if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(remote))error('PROXY_REQUIRED',403);
  const forwarded=req.headers['x-forwarded-for'];
  if(typeof forwarded!=='string'||!isIP(forwarded))error('PROXY_HEADER_REQUIRED',403);
  return forwarded;
 }
 function setCookie(res,token,clear=false){
  res.setHeader('Set-Cookie',name+'='+(clear?'':token)+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+(clear?0:86400)+(secure?'; Secure':''));
 }
 return http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
  if(secure)res.setHeader('Strict-Transport-Security','max-age=31536000');
  const json=(v,status=200)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(v));};
  try{
   const url=new URL(req.url,'http://localhost'),p=url.pathname,token=cookie(req,name),actor=store.auth(token);
   if(req.method==='GET'&&assets.has(p)){
    const [file,type]=assets.get(p);res.writeHead(200,{'Content-Type':type});res.end(fs.readFileSync(assetRoot+file));return;
   }
   if(!p.startsWith('/api/'))error('NOT_FOUND',404);
   if(req.method==='POST'){
    if(req.headers.origin!==config.origin)error('ORIGIN_REJECTED',403);
    if(!store.rate('http:'+peer(req),300,60000))error('RATE_LIMIT',429);
   }
   const need=()=>{if(!actor)error('UNAUTHORIZED',401);return actor;};
   const op=()=>{if(need().role!=='operator')error('FORBIDDEN',403);};
   if(req.method==='GET'&&p==='/api/meta')return json({selectors:SELECTORS,limits:{paths:30,skus:5,journeys:3},
    product:'ECJA-099',ruleFields:RULE_FIELDS,saleEnabled:false});
   if(req.method==='GET'&&p==='/api/me')return json({actor:actor?{role:actor.role,subject:actor.subject}:null});
   if(req.method==='POST'&&p==='/api/login'){
    if(!store.rate('login-ip:'+peer(req),10,900000))error('RATE_LIMIT',429);
    const b=await body(req);if(!config.mailReady)error('MAIL_UNAVAILABLE',503);
    store.loginRequest(email(b.email),config.origin);return json({accepted:true},202);
   }
   if(req.method==='POST'&&p==='/api/verify'){
    if(!store.rate('verify-ip:'+peer(req),60,900000))error('RATE_LIMIT',429);
    const b=await body(req),s=store.consume(b.token);store.logout(token);setCookie(res,s);return json({ok:true});
   }
   if(req.method==='POST'&&p==='/api/operator/login'){
    if(!store.rate('operator-ip:'+peer(req),8,900000))error('RATE_LIMIT',429);
    const b=await body(req);if(!equal(b.token,config.operatorToken))error('UNAUTHORIZED',401);
    store.logout(token);setCookie(res,store.session('operator','operator'));return json({ok:true});
   }
   if(req.method==='POST'&&p==='/api/logout'){
    await body(req);store.logout(token);setCookie(res,'',true);return json({ok:true});
   }
   if(p==='/api/colleague'&&req.method==='GET')return json(store.colleagueQuestion(need()));
   if(p==='/api/colleague'&&req.method==='POST'){
    const b=await body(req);store.answerColleague(need(),b.value);store.logout(token);setCookie(res,'',true);return json({ok:true});
   }
   if(req.method==='GET'&&p==='/api/apps')return json({apps:store.list(need())});
   if(req.method==='POST'&&p==='/api/apps'){
    await body(req);return json({app:clientView(store.create(need()),actor.role)},201);
   }
   if(req.method==='POST'&&p==='/api/mail/retry'){
    op();await body(req);return json({retried:store.retryMail()});
   }
   if(req.method==='GET'&&p==='/api/health'){
    op();return json({mail:store.mailHealth(),mailConfigured:config.mailReady,jobErrors:store.jobErrors(),
     intakePending:store.pendingStates('intake_export_pending').length,
     configPending:store.pendingStates('export_pending').length});
   }
   const match=p.match(/^\/api\/apps\/(qa-[a-f0-9]{16})(?:\/(save|submit|dns|reopen|approve|certify|archive|revoke|invite|proof-request|events))?$/);
   if(!match)error('NOT_FOUND',404);
   const [,id,action]=match;need();
   if(req.method==='GET'&&!action)return json({app:clientView(store.load(id,actor),actor.role)});
   if(req.method==='GET'&&action==='events')return json({events:store.history(id,actor)});
   if(req.method==='GET'&&action==='proof-request'){
    op();const a=store.load(id,actor);
    const {proofRequest}=await import('./customer-onboarding.mjs');
    return json(proofRequest(a));
   }
   if(req.method!=='POST'||!action)error('METHOD_NOT_ALLOWED',405);
   const b=await body(req);
   if(!Number.isSafeInteger(b.version))error('VERSION_REQUIRED');
   let a=store.load(id,actor);
   if(a.version!==b.version)error('VERSION_CONFLICT',409);
   if(action==='save')a=store.save(id,actor,b.version,b.data);
   else if(action==='submit')a=store.submit(id,actor,b.version,signer);
   else if(action==='reopen')a=store.reopen(id,actor,b.version);
   else if(action==='dns'){
    if(actor.role==='client'&&a.state!=='awaiting_dns')error('INVALID_STATE',409);
    if(!store.rate('dns:'+id,1,15000))error('RATE_LIMIT',429);
    store.dnsAttempt(id);a=await store.verifyDns(id,actor,signer,resolver);
   }else if(action==='approve'){
    op();
    // Refresh the signed DNS observation before admitting technical configuration.
    if(a.state!=='intake_complete')error('INVALID_STATE',409);
    validateSelectors(b.selectors,a.data.journeys);
    if(b.review?.selectorsReviewed!==true||b.review?.businessReviewed!==true)error('TECHNICAL_REVIEW_REQUIRED');
    a=await store.verifyDns(id,actor,signer,resolver);
    a=store.approve(id,actor,a.version,b.selectors,b.review);
   }else if(action==='revoke'){a=store.revoke(id,actor,b.version);}
   else if(action==='invite'){
    store.inviteColleague(id,actor,b.version,b.field,b.email);return json({ok:true});
   }
   else if(action==='archive'){op();a=store.archive(id,actor,b.version);}
   else if(action==='certify'){
    op();try{a=store.certify(id,actor,b.version,b.representative);}
    catch(e){if(/^INTAKE_/.test(e.message))error(e.message,422);throw e;}
   }
   return json({app:clientView(a,actor.role)});
  }catch(e){
   if(res.headersSent){res.end();return;}
   const code=/^[A-Z][A-Z0-9_]{2,100}$/.test(e.message||'')?e.message:'REQUEST_FAILED';
   json({error:code},e.status||500);
  }
 });
}

