import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createServer} from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {createHmac,randomBytes} from 'node:crypto';
import os from 'node:os';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'.qa-sandbox-')); fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir');
const {openStore}=createRequire(import.meta.url)('../lib/qbe-store.cjs');
const privateDir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-payment-'));
const paymentStore=openStore(path.join(privateDir,'store.sqlite'));
const paymentKey=randomBytes(32).toString('hex');
let faulty=false;
let catalogOverlap=false;
let redirectHits = 0;
const paymentTokens=new Set();
const orders=new Map(),receipts=new Map();
const send=(res,body,status=200)=>{res.statusCode=status;res.setHeader('content-type','application/json');res.end(JSON.stringify(body));};
const html=(res,body)=>{res.setHeader('content-type','text/html');res.end('<!doctype html><meta charset="utf-8">'+body);};
const server=createServer(async (req,res)=>{
  const u=new URL(req.url,'http://fixture'),token=u.searchParams.get('token');
  if (u.pathname === '/api/page') {
    const page = Number(u.searchParams.get('page'));
    res.setHeader('content-type', faulty && page === 2 ? 'application/json-seq' : 'application/vnd.shop+json; charset=utf-8');
    const skus = page === 1 ? ['T42', 'T43'] : [catalogOverlap ? 'T43' : 'T44'];
    return res.end(JSON.stringify({items: skus.map(sku => ({page, sku})), next: page === 1 ? 2 : null}));
  }
  if (u.pathname === '/api/stock') {
    res.setHeader('x-stock-version', faulty ? 'v1' : 'v2');
    res.statusCode = req.method === 'HEAD' ? 200 : 405;
    return res.end();
  }
  if (u.pathname === '/api/empty') {
    res.statusCode = faulty ? 200 : 204;
    return res.end();
  }
  if (u.pathname === '/api/moved') {
    res.writeHead(302, {location: '/api/destination'});
    return res.end();
  }
  if (u.pathname === '/api/destination') {
    redirectHits++;
    return send(res, {});
  }
  if (u.pathname === '/api/document') {
    res.setHeader('content-type', 'application/json');
    return res.end(faulty ? '{' : '{"active":false}');
  }
  if (u.pathname === '/api/discontinued') return send(res, {}, faulty ? 403 : 404);
  if (u.pathname==='/api/product') return send(res,{sku:'T42',price:faulty?'1200':1200,available:true});
  if (u.pathname==='/api/missing') return send(res,{error:'not found'},404);
  if (u.pathname==='/payment') return html(res,`<select id="outcome"><option>success</option><option>declined</option><option>cancelled</option><option>timeout-before</option><option>timeout-after</option></select><button id="submit">Pay</button><p id="status"></p><script>document.querySelector('#submit').onclick=async()=>{const outcome=document.querySelector('#outcome').value;try{await fetch('/pay?token='+encodeURIComponent(new URLSearchParams(location.search).get('token')),{method:'POST',body:outcome});document.querySelector('#status').textContent=outcome;}catch{document.querySelector('#status').textContent='timeout';}};</script>`);
  if (u.pathname==='/pay' && req.method==='POST') {let mode='';for await(const chunk of req)mode+=chunk;if((!faulty||mode.startsWith('timeout')||paymentTokens.has(token))&&['success','timeout-before','timeout-after'].includes(mode)){if(!token||!/^[a-zA-Z0-9_-]{1,100}$/.test(token))return send(res,{},400);paymentTokens.add(token);const scope={tenantId:'sandbox',orderId:token,runId:'payment'};if(paymentStore.createFixtureOrder(scope))paymentStore.advanceFixtureOrder(scope,'reviewed');if(mode==='timeout-before')return res.destroy();if(paymentStore.getFixturePaymentStatus(scope).orders===0){const raw=JSON.stringify({mode:'fixture',type:'fixture.payment',eventId:token,orderId:token,timestamp:Date.now(),amountCents:9900,currency:'EUR'});paymentStore.applyFixturePayment(scope,raw,createHmac('sha256',paymentKey).update(raw).digest('hex'),paymentKey);}if(mode==='timeout-after')return res.destroy();return send(res,{ok:true});}if(mode==='success'){const list=orders.get(token)||[];if(!list.length||faulty) list.push({amount:1200,currency:'EUR'});orders.set(token,list);}return send(res,{ok:true});}
  if (u.pathname==='/orders'){if((!faulty||paymentTokens.has(token))&&token&&/^[a-zA-Z0-9_-]{1,100}$/.test(token)){try{return send(res,{orders:paymentStore.getFixturePaymentStatus({tenantId:'sandbox',orderId:token,runId:'payment'}).orders?[{amount:1200,currency:'EUR'}]:[]});}catch(e){if(e.message!=='unknown_order')throw e;}}return send(res,{orders:orders.get(token)||[]});}
  if (u.pathname==='/contact') return html(res,`<input id="email"><textarea id="message"></textarea><button id="submit">Send</button><p id="status"></p><script>document.querySelector('#submit').onclick=async()=>{await fetch('/receive?token='+encodeURIComponent(new URLSearchParams(location.search).get('token')),{method:'POST',body:JSON.stringify({email:document.querySelector('#email').value,message:document.querySelector('#message').value})});document.querySelector('#status').textContent='received';};</script>`);
  if (u.pathname==='/receive' && req.method==='POST'){let body='';for await(const chunk of req)body+=chunk;if(!faulty)receipts.set(token,[JSON.parse(body)]);return send(res,{ok:true});}
  if(u.pathname==='/receipts')return send(res,{receipts:receipts.get(token)||[]});
  return send(res,{},404);
});
const run=()=>new Promise((resolve,reject)=>{const env={...process.env};delete env.SITE_URL; delete env.QA_SITES;const p=spawn(process.execPath,[path.join(root,'node_modules/@playwright/test/cli.js'),'test','--project=desktop','--workers=2','--retries=0'],{cwd:dir,env,stdio:'inherit'});p.on('exit',resolve);p.on('error',reject);});
try {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  fs.mkdirSync(path.join(dir,'tests'));
  for(const file of ['tests/api.spec.ts','tests/sandbox.spec.ts','tests/helpers.ts','playwright.config.ts'])fs.copyFileSync(path.join(root,file),path.join(dir,file));
  const baseURL='http://127.0.0.1:'+server.address().port;
  fs.writeFileSync(path.join(dir,'sites.json'),JSON.stringify({sites:[{name:'Sandbox Demo',baseURL,api:[
    {path:'/api/product',headers:{'content-type':'application/json'},fields:[{path:'price',type:'number',equals:1200},{path:'sku',type:'string',equals:'T42'}]},
    {path:'/api/missing',status:404,json:['error']},
    {path:'/api/page?page=1',fields:[{path:'items',equals:[{page:1,sku:'T42'},{page:1,sku:'T43'}]},{path:'next',equals:2}]},
    {path:'/api/page?page=2',fields:[{path:'items',type:'array',equals:[{page:2,sku:'T44'}]},{path:'items.0.page',equals:2},{path:'next',type:'null'}]},
    {path:'/api/stock',method:'HEAD',headers:{'X-Stock-Version':'v2'}},
    {path:'/api/empty',status:204},
    {path:'/api/moved',status:302,headers:{location:'/api/destination'}},
    {path:'/api/document',fields:[{path:'active',equals:false}]},
    {path:'/api/discontinued',status:404}],
    sandbox:{approved:true,payment:{path:'/payment',ledger:'/orders',amount:1200,currency:'EUR'},crm:{path:'/contact',ledger:'/receipts'}}}]}));
  for (const mode of ['clean','faulty','catalog-overlap']) {
    faulty=mode==='faulty';
    catalogOverlap=mode==='catalog-overlap';
    assert.equal(await run(),mode==='clean'?0:1);
    const r=JSON.parse(fs.readFileSync(path.join(dir,'results.json'),'utf8'));
    assert.equal(r.stats.expected,faulty?8:catalogOverlap?15:16);
    assert.equal(r.stats.skipped,0);
    assert.equal(redirectHits,0,'API redirect was followed');
    assert.equal(r.stats.unexpected,faulty?8:catalogOverlap?1:0);
    if(faulty || catalogOverlap){
      const failures = new Map();
      function collect(suite) {
        for (const spec of suite.specs ?? []) {
          for (const test of spec.tests) {
            if (test.status === 'unexpected') failures.set(spec.title, test.results.flatMap(result => result.errors.map(error => error.message)).join('\n'));
          }
        }
        for (const child of suite.suites ?? []) collect(child);
      }
      for (const suite of r.suites) collect(suite);
      const reasons = catalogOverlap ? {'GET /api/page?page=2': 'API-VALUE items'} : {
        'GET /api/product': 'API-TYPE price',
        'GET /api/page?page=2': 'API-CONTENT-TYPE',
        'HEAD /api/stock': 'API-HEADER X-Stock-Version',
        'GET /api/empty': 'API-STATUS',
        'GET /api/document': 'API-JSON-PARSE',
        'GET /api/discontinued': 'API-STATUS',
        'PAYMENT-duplicate': 'PAYMENT-ORDER-COUNT',
        'CRM-RECEIPT': 'CRM-RECEIPT-MISSING',
      };
      if (catalogOverlap) assert.equal(failures.size, 1, 'overlap must fail only the catalog-content check');
      for (const [title, reason] of Object.entries(reasons)) assert.ok(failures.get(title)?.includes(reason), title + ' expected ' + reason);
    }
  }
  console.log('PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection');
} finally {server.close();paymentStore.close();fs.rmSync(privateDir,{recursive:true,force:true});fs.rmSync(dir,{recursive:true,force:true});}
