import { createServer } from 'node:http';
import { once } from 'node:events';
import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { compilePlan, profileFor } from '../lib/universal-qa/contracts.mjs';
import { executeLocalPlan } from '../lib/universal-qa/execute.mjs';
import { executeLocalApi } from '../lib/universal-qa/api.mjs';
import { auditLocalQuality } from '../lib/universal-qa/quality.mjs';
import { auditLocalForms } from '../lib/universal-qa/form-fixture.mjs';
import { executeLocalCrud } from '../lib/universal-qa/crud-fixture.mjs';

async function listen(server,port) {
  server.listen(port,'127.0.0.1'); await once(server,'listening');
  return 'http://127.0.0.1:'+server.address().port;
}
async function close(server) {
  if (!server.listening) return;
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
}
async function readJson(req) {
  let bytes=0; const chunks=[];
  for await (const chunk of req) {
    bytes+=chunk.length;
    if (bytes>32000) throw Error('UQA_REQUEST_LIMIT');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
export async function startPreview({port=0,playwrightModule=process.env.PLAYWRIGHT_MODULE||'playwright',
  chromiumBin=process.env.CHROMIUM_BIN}={}) {
  if (!Number.isInteger(port)||port<0||port>65535) throw Error('UQA_PORT');
  const [html,js]=await Promise.all(['preview.html','preview-ui.js'].map(name=>
    readFile(new URL('../lib/universal-qa/'+name,import.meta.url))));
  const fixture=createServer((req,res)=>{
    if(req.method!=='GET'){res.writeHead(405);return res.end();}
    if(req.url==='/api/items'){
      res.setHeader('content-type','application/json');return res.end(JSON.stringify({items:[{id:'sample1',amount:1250,currency:'EUR'}]}));
    }
    res.setHeader('content-type','text/html; charset=utf-8');
    if(req.url==='/')return res.end('<!doctype html><html lang="en"><title>Local fixture</title><main><h1>Local fixture</h1><a href="/about">About</a><a href="/missing">Broken link</a><form><label>Email<input type="email" required></label></form></main></html>');
    if(req.url==='/about')return res.end('<!doctype html><title>About</title><a href="/">Home</a>');
    res.writeHead(404);res.end('Fixture page not found');
  });
  let origin, busy=false;
  const token=randomBytes(32).toString('hex');
  const send=(res,status,data)=>{
    res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});
    res.end(JSON.stringify(data));
  };
  const app=createServer(async(req,res)=>{
    res.setHeader('x-content-type-options','nosniff');
    res.setHeader('x-frame-options','DENY');
    res.setHeader('content-security-policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'");
    if(!origin || req.headers.host!==new URL(origin).host) return send(res,403,{error:'host_denied'});
    if(req.method==='GET' && req.url==='/'){
      res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});return res.end(html);
    }
    if(req.method==='GET' && req.url==='/ui.js'){
      res.writeHead(200,{'content-type':'text/javascript; charset=utf-8'});return res.end(js);
    }
    if(req.method==='GET' && req.url==='/api/session')return send(res,200,{token});
    if(req.method!=='POST'||req.url!=='/api/run')return send(res,404,{error:'not_found'});
    const supplied=req.headers['x-uqa-token'];
    if(req.headers.origin!==origin || !req.headers['content-type']?.startsWith('application/json') ||
      typeof supplied!=='string' || supplied.length!==token.length ||
      !timingSafeEqual(Buffer.from(supplied),Buffer.from(token)))return send(res,403,{error:'request_denied'});
    if(busy)return send(res,409,{error:'runner_busy'});
    busy=true;let browser;
    try {
      const body=await readJson(req);
      if(!['website','api','quality','forms','crud'].includes(body.profile)||!Array.isArray(body.cases)||body.cases.length>20)
        throw Error('UQA_PREVIEW_SCOPE');
      const paths=body.profile==='api'?['/api/items']:body.profile==='crud'?['/records']:['/','/about','/missing'];
      const grant={id:'local-grant',tenant:'local',project:'preview',build:'fixture-v1',
        environment:'fixture',origin:fixtureOrigin,revision:1,expiresAt:Date.now()+60000,
        revoked:false,costCents:0,paths,actions:body.profile==='forms'?['validate']:body.profile==='crud'?['read','submit','update','delete']:['read']};
      const plan=compilePlan({profile:profileFor(body.profile==='crud'?'saas':['quality','forms'].includes(body.profile)?'website':body.profile),grant,cases:body.cases});
      const run='run-'+randomUUID();
      let result;
      if(body.profile==='crud')result=executeLocalCrud({plan,grant,run});
      else if(body.profile==='api')result=await executeLocalApi({plan,grant,run});
      else if(['quality','forms'].includes(body.profile)){
        const pw=await import(playwrightModule);
        browser=await pw.chromium.launch({executablePath:chromiumBin,args:['--no-sandbox']});
        result=await (body.profile==='quality'?auditLocalQuality:auditLocalForms)({browser,plan,grant,run});
      }else {
        const pw=await import(playwrightModule);
        browser=await pw.chromium.launch({executablePath:chromiumBin,args:['--no-sandbox']});
        const first=plan.cases.find(c=>c.executable);
        if(!first || plan.cases.some(c=>c.executable && c.path!==first.path && !paths.includes(c.path)))
          throw Error('UQA_PREVIEW_SCOPE');
        // The fixture index links the other pages. Unlinked cases remain explicitly blocked.
        const startPath=plan.cases.find(c=>c.executable && c.path==='/')?'/':first.path;
        result=await executeLocalPlan({browser,plan,grant,run,startPath});
      }
      send(res,200,{run,planDigest:plan.digest,...result});
    }catch(e){send(res,400,{error:String(e.message).startsWith('UQA_')?e.message:'preview_failed'});}
    finally{await browser?.close();busy=false;}
  });
  let fixtureOrigin;
  try { fixtureOrigin=await listen(fixture,0); origin=await listen(app,port); }
  catch(e){await close(app);await close(fixture);throw e;}
  return {url:origin,close:async()=>{await close(app);await close(fixture);}};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const preview=await startPreview({port:Number(process.env.UQA_PORT||4177)});
  console.log('QA Workstation 2.0 local preview: '+preview.url);
  for(const signal of ['SIGINT','SIGTERM'])process.once(signal,async()=>{await preview.close();process.exit(0);});
}
