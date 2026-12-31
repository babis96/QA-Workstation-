// Loopback TLS and mixed-content observations. The certificate is ephemeral.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import https from 'node:https';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {chromium,firefox,webkit} from 'playwright';
const browsers={chromium,firefox,webkit},engines=Object.keys(browsers);
const ids=['ECJA-T093','ECJA-T094'];
const check=(ok,code)=>{if(!ok)throw Error(code);};
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export const localTransportCaseIds=()=>[...ids];

async function fixture(){
 const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-tls-lab-'));
 fs.chmodSync(dir,0o700);
 let server,origin,requests=0;
 try{
  const key=path.join(dir,'key.pem'),cert=path.join(dir,'cert.pem');
  execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1',
   '-subj','/CN=localhost','-addext','subjectAltName=IP:127.0.0.1','-keyout',key,'-out',cert],
   {stdio:'ignore',timeout:15000});
  fs.chmodSync(key,0o600);fs.chmodSync(cert,0o600);
  server=https.createServer({key:fs.readFileSync(key),cert:fs.readFileSync(cert)},(req,res)=>{
   if(req.headers.host!==new URL(origin).host||req.method!=='GET'){res.writeHead(403);res.end();return;}
   requests++;
   if(req.url==='/safe.js'){res.writeHead(200,{'content-type':'text/javascript'});res.end('window.safeLoaded=true');return;}
   if(!['/','/mixed'].includes(req.url)){res.writeHead(404);res.end();return;}
   res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});
   res.end('<!doctype html><title>TLS lab</title><h1>Owned secure fixture</h1><script src="/safe.js"></script>'+
    (req.url==='/mixed'?'<script src="http://mixed-content.invalid/unsafe.js"></script>':''));
  });
  server.on('tlsClientError',()=>{});
  await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});
  origin='https://127.0.0.1:'+server.address().port;
  return {origin,requests:()=>requests,close:async()=>{
   try{await new Promise((ok,bad)=>server.close(e=>e?bad(e):ok()));}
   finally{fs.rmSync(dir,{recursive:true,force:true});}
  }};
 }catch(error){if(server?.listening)await new Promise(ok=>server.close(ok));fs.rmSync(dir,{recursive:true,force:true});throw error;}
}
async function observe(browser,id){
 const site=await fixture();let context,result;
 try{
  // Only the mixed-content experiment trusts this isolated self-signed fixture.
  // The certificate-warning case explicitly retains normal browser validation.
  context=await browser.newContext({ignoreHTTPSErrors:id==='ECJA-T093',serviceWorkers:'block'});
  const page=await context.newPage(),messages=[];
  page.on('console',m=>messages.push(m.text()));
  await context.route('**/*',route=>{
   const u=new URL(route.request().url());
   if(u.origin!==site.origin||!['/','/mixed','/safe.js'].includes(u.pathname)||route.request().method()!=='GET')
    return route.abort('blockedbyclient');
   return route.continue();
  });
  if(id==='ECJA-T094'){
   let error;try{await page.goto(site.origin+'/',{timeout:15000});}catch(e){error=e;}
   check(Boolean(error),'TLS_NAVIGATION_NOT_REJECTED');
   check(site.requests()===0,'TLS_HTTP_REQUEST_REACHED_SERVER');
   check(/cert|ssl|tls|issuer|authority|trust/i.test(error.message),'TLS_ERROR_UNCLASSIFIED');
   result={certificateValidation:'rejected',bypass:false,httpRequests:0};
  }else{
   const safe=await page.goto(site.origin+'/',{waitUntil:'load',timeout:15000});
   check(safe?.status()===200&&await page.evaluate(()=>window.safeLoaded===true),'TLS_SAFE_RESOURCE');
   const mixed=await page.goto(site.origin+'/mixed',{waitUntil:'load',timeout:15000});
   check(mixed?.status()===200,'MIXED_PAGE_STATUS');
   check(await page.evaluate(()=>window.safeLoaded===true&&window.insecureLoaded!==true),'MIXED_RESOURCE_EXECUTION');
   check(messages.some(m=>/mixed[ -](?:active[ -]|display[ -])?content|insecure (script|resource|content)/i.test(m)),
    'MIXED_CONTENT_WARNING_MISSING');
   result={secureResourceLoaded:true,mixedScriptExecuted:false,browserWarning:true,
    selfSignedFixtureTrustOverride:true};
  }
 }finally{try{if(context)await context.close();}finally{await site.close();}}
 const evidence={caseId:id,scope:'owned-loopback-tls',result,cleanupVerified:true};
 return {...evidence,sha256:sha(evidence)};
}
export async function runLocalTransportCoverage(input={}){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!['ids','engines'].includes(k)))
  throw Error('TLS_PLAN_INVALID');
 const selected=input.ids??ids,targets=input.engines??engines;
 if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||selected.some(x=>!ids.includes(x))||
  !Array.isArray(targets)||!targets.length||new Set(targets).size!==targets.length||targets.some(x=>!engines.includes(x)))
  throw Error('TLS_PLAN_INVALID');
 const rows=selected.map(id=>({id,projects:[]}));
 for(const engine of targets){
  let browser;try{browser=await browsers[engine].launch({headless:true});}catch{
   for(const row of rows)row.projects.push({engine,status:'blocked',reason:'BROWSER_UNAVAILABLE'});continue;
  }
  try{for(const row of rows){
   try{row.projects.push({engine,status:'observed',evidence:await observe(browser,row.id)});}
   catch(error){row.projects.push({engine,status:'failed',reason:/^[A-Z_]+$/.test(error.message)?error.message:'TLS_OBSERVATION_FAILED'});}
  }}finally{await browser.close();}
 }
 return {version:1,scope:'owned-loopback-tls',complete:targets.length===engines.length&&
  rows.every(r=>r.projects.length===engines.length&&r.projects.every(p=>p.status==='observed')),
  independentlyCertified:false,releaseAuthorized:false,rows};
}
