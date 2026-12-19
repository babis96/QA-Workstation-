import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createServer} from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=fs.mkdtempSync(path.join(root,'.qa-sandbox-'));
let faulty=false;
const orders=new Map(),receipts=new Map();
const send=(res,body,status=200)=>{res.statusCode=status;res.setHeader('content-type','application/json');res.end(JSON.stringify(body));};
const html=(res,body)=>{res.setHeader('content-type','text/html');res.end('<!doctype html><meta charset="utf-8">'+body);};
const server=createServer(async (req,res)=>{
  const u=new URL(req.url,'http://fixture'),token=u.searchParams.get('token');
  if (u.pathname==='/api/product') return send(res,{sku:'T42',price:faulty?'1200':1200,available:true});
  if (u.pathname==='/api/missing') return send(res,{error:'not found'},404);
  if (u.pathname==='/payment') return html(res,`<select id="outcome"><option>success</option><option>declined</option><option>cancelled</option></select><button id="submit">Pay</button><p id="status"></p><script>document.querySelector('#submit').onclick=async()=>{const outcome=document.querySelector('#outcome').value;await fetch('/pay?token='+encodeURIComponent(new URLSearchParams(location.search).get('token')),{method:'POST',body:outcome});document.querySelector('#status').textContent=outcome;};</script>`);
  if (u.pathname==='/pay' && req.method==='POST') {let mode='';for await(const chunk of req)mode+=chunk;if(mode==='success'){const list=orders.get(token)||[];if(!list.length||faulty) list.push({amount:1200,currency:'EUR'});orders.set(token,list);}return send(res,{ok:true});}
  if (u.pathname==='/orders') return send(res,{orders:orders.get(token)||[]});
  if (u.pathname==='/contact') return html(res,`<input id="email"><textarea id="message"></textarea><button id="submit">Send</button><p id="status"></p><script>document.querySelector('#submit').onclick=async()=>{await fetch('/receive?token='+encodeURIComponent(new URLSearchParams(location.search).get('token')),{method:'POST',body:JSON.stringify({email:document.querySelector('#email').value,message:document.querySelector('#message').value})});document.querySelector('#status').textContent='received';};</script>`);
  if (u.pathname==='/receive' && req.method==='POST'){let body='';for await(const chunk of req)body+=chunk;if(!faulty)receipts.set(token,[JSON.parse(body)]);return send(res,{ok:true});}
  if(u.pathname==='/receipts')return send(res,{receipts:receipts.get(token)||[]});
  return send(res,{},404);
});
const run=()=>new Promise((resolve,reject)=>{const env={...process.env};delete env.SITE_URL;const p=spawn(process.execPath,[path.join(root,'node_modules/@playwright/test/cli.js'),'test','--project=desktop','--workers=2','--retries=0'],{cwd:dir,env,stdio:'inherit'});p.on('exit',resolve);p.on('error',reject);});
try {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  fs.mkdirSync(path.join(dir,'tests'));
  for(const file of ['tests/api.spec.ts','tests/sandbox.spec.ts','tests/helpers.ts','playwright.config.ts'])fs.copyFileSync(path.join(root,file),path.join(dir,file));
  const baseURL='http://127.0.0.1:'+server.address().port;
  fs.writeFileSync(path.join(dir,'sites.json'),JSON.stringify({sites:[{name:'Sandbox Demo',baseURL,api:[
    {path:'/api/product',headers:{'content-type':'application/json'},fields:[{path:'price',type:'number',equals:1200},{path:'sku',type:'string',equals:'T42'}]},
    {path:'/api/missing',status:404,json:['error']}],
    sandbox:{approved:true,payment:{path:'/payment',ledger:'/orders',amount:1200,currency:'EUR'},crm:{path:'/contact',ledger:'/receipts'}}}]}));
  for (const fault of [false,true]) {
    faulty=fault;
    assert.equal(await run(),fault?1:0);
    const r=JSON.parse(fs.readFileSync(path.join(dir,'results.json'),'utf8'));
    assert.equal(r.stats.expected,fault?4:7);
    assert.equal(r.stats.unexpected,fault?3:0);
    if(fault){
      const serialized=JSON.stringify(r);
      for(const code of ['API-TYPE price','PAYMENT-ORDER-COUNT','CRM-RECEIPT-MISSING'])assert.ok(serialized.includes(code),code);
    }
  }
  console.log('PASS · API schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection');
} finally {server.close();fs.rmSync(dir,{recursive:true,force:true});}
