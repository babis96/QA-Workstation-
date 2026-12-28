// Local synthetic commerce only. No merchant URL, payment gateway or external request is accepted.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import sandbox from './fixture-commerce-sandbox.cjs';
import {financialCase} from '../fixtures/ecja-financial-cases.mjs';

const amounts=['subtotalMinor','discountMinor','shippingMinor','taxMinor','totalMinor'];
const integers=[...amounts,'precision','quantity'];
const fields=['currency','precision',...amounts,'quantity','taxMode','lines'];
const validInteger=n=>Number.isSafeInteger(n)&&n>=0;
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const displayMinor=n=>{
 if(!validInteger(n))throw Error('FINANCIAL_AMOUNT_INVALID');
 return 'EUR '+Math.floor(n/100)+'.'+String(n%100).padStart(2,'0');
};
function changeSnapshot(snapshot,source,fault){
 const copy=JSON.parse(JSON.stringify(snapshot));
 if(fault?.source!==source)return copy;
 if(fault.field==='revision')copy.revision++;
 else copy.quote[fault.field]++;
 return copy;
}
function render(snapshot){
 const {caseId,sessionId,revision,quote}=snapshot;
 const outputs=fields.map(field=>{
  const value=amounts.includes(field)?displayMinor(quote[field]):
   field==='lines'?JSON.stringify(quote[field]):String(quote[field]);
  return '<p>'+escapeHtml(field)+' <output data-field="'+field+'">'+escapeHtml(value)+'</output></p>';
 }).join('');
 return '<!doctype html><html lang="en"><meta charset="utf-8"><title>Local financial fixture</title>'+
  '<main id="quote" data-case="'+escapeHtml(caseId)+'" data-session="'+escapeHtml(sessionId)+
  '" data-revision="'+revision+'"><h1>Synthetic quote</h1>'+outputs+'</main></html>';
}
function applyActions(shop,actions,clock){
 for(const [op,a,b,c] of actions){
  const current=shop.read();
  if(op==='line')shop.line(a,b,current.revision);
  else if(op==='coupons')shop.coupons(a,current.revision);
  else if(op==='delivery')shop.delivery(a,b,current.revision);
  else if(op==='advance'){
   if(!validInteger(a))throw Error('FINANCIAL_CLOCK_INVALID');
   clock.advance(a);
  }else if(op==='reject-coupons'){
   let reason=null;
   try{shop.coupons(a,current.revision);}catch(error){reason=error.message;}
   if(reason!==b||!isDeepStrictEqual(shop.read(),current))throw Error('FINANCIAL_REJECTION_MISMATCH');
  }else if(op==='same-coupons'){
   const before=current.quote,after=shop.coupons(a,current.revision).quote;
   if(!isDeepStrictEqual(before,after))throw Error('FINANCIAL_COUPON_ORDER_MISMATCH');
  }else throw Error('FINANCIAL_ACTION_UNKNOWN');
 }
}
export async function startFinancialFixture(caseId,variantIndex=0,{fault=null}={}){
 const item=financialCase(caseId),variant=item.variants[variantIndex];
 if(!Number.isSafeInteger(variantIndex)||!variant)throw Error('FINANCIAL_VARIANT_UNKNOWN');
 if(fault&&(!['ui','api'].includes(fault.source)||!['revision',...amounts].includes(fault.field)))
  throw Error('FINANCIAL_FAULT_INVALID');
 const directory=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-financial-'));
 fs.chmodSync(directory,0o700);
 const sessionId=randomUUID(),scope={tenantId:'financial',orderId:'order_'+caseId.toLowerCase(),runId:'variant_'+variantIndex};
 let now=1000000,shop=null,server=null,closed=false;
 try{
  shop=sandbox.openCommerceSandbox(path.join(directory,'commerce.sqlite'),scope,
   {clock:()=>now,taxRounding:variant.taxRounding||'line'});
  applyActions(shop,variant.actions,{advance:ms=>{now+=ms;}});
  server=createServer((req,res)=>{
   res.setHeader('Cache-Control','no-store');
   res.setHeader('X-Content-Type-Options','nosniff');
   res.setHeader('Content-Security-Policy',"default-src 'none'; frame-ancestors 'none'");
   if(req.headers.host!=='127.0.0.1:'+server.address()?.port){res.writeHead(403);res.end();return;}
   if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return;}
   if(!['/quote','/api/quote'].includes(req.url)){res.writeHead(404);res.end();return;}
   const current=shop.read(),snapshot={caseId,variantIndex,sessionId,revision:current.revision,quote:current.quote};
   const source=req.url==='/quote'?'ui':'api',observed=changeSnapshot(snapshot,source,fault);
   res.setHeader('Content-Type',source==='ui'?'text/html; charset=utf-8':'application/json; charset=utf-8');
   res.end(req.method==='HEAD'?undefined:source==='ui'?render(observed):JSON.stringify(observed));
  });
  await new Promise((resolve,reject)=>{
   server.once('error',reject);server.listen(0,'127.0.0.1',()=>{server.off('error',reject);resolve();});
  });
  const origin='http://127.0.0.1:'+server.address().port;
  return {origin,caseId,variantIndex,sessionId,async close(){
   if(closed)return;closed=true;
   try{await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}
   finally{try{shop.close();}finally{fs.rmSync(directory,{recursive:true,force:true});}}
  }};
 }catch(error){
  if(server?.listening)await new Promise(resolve=>server.close(resolve));
  if(shop)shop.close();
  fs.rmSync(directory,{recursive:true,force:true});throw error;
 }
}
export async function readFinancialUi(page){
 const raw=await page.locator('main#quote').evaluate(root=>({
  caseId:root.getAttribute('data-case'),sessionId:root.getAttribute('data-session'),
  revision:root.getAttribute('data-revision'),
  outputs:[...root.querySelectorAll('output[data-field]')].map(e=>[e.getAttribute('data-field'),e.textContent])
 }));
 if(!raw||!/^(0|[1-9]\d*)$/.test(raw.revision)||!Array.isArray(raw.outputs)||
  raw.outputs.length!==fields.length)throw Error('FINANCIAL_UI_INVALID');
 const quote={};
 for(const [field,value] of raw.outputs){
  if(!fields.includes(field)||Object.hasOwn(quote,field)||typeof value!=='string')throw Error('FINANCIAL_UI_INVALID');
  if(amounts.includes(field)){
   const m=/^EUR (0|[1-9]\d*)\.(\d{2})$/.exec(value);
   if(!m)throw Error('FINANCIAL_UI_INVALID');
   quote[field]=Number(m[1])*100+Number(m[2]);
  }else if(integers.includes(field)){
   if(!/^(0|[1-9]\d*)$/.test(value))throw Error('FINANCIAL_UI_INVALID');
   quote[field]=Number(value);
  }else if(field==='lines'){
   try{quote[field]=JSON.parse(value);}catch{throw Error('FINANCIAL_UI_INVALID');}
  }else quote[field]=value;
 }
 // The variant is bound by the caller's fixture instance and the session nonce.
 return {caseId:raw.caseId,sessionId:raw.sessionId,revision:Number(raw.revision),quote};
}
export function verifyFinancialEvidence(caseId,variantIndex,{sessionId,ui,api}={}){
 const item=financialCase(caseId),variant=item.variants[variantIndex];
 if(!variant||!Number.isSafeInteger(variantIndex)||!sessionId||!ui||!api)
  throw Error('FINANCIAL_EVIDENCE_INVALID');
 for(const [source,snapshot] of [['ui',ui],['api',api]]){
  if(snapshot.caseId!==caseId||snapshot.sessionId!==sessionId||
   (source==='api'&&snapshot.variantIndex!==variantIndex)||!validInteger(snapshot.revision)||
   !snapshot.quote||Object.keys(snapshot.quote).sort().join(',')!==[...fields].sort().join(','))
   throw Error('FINANCIAL_EVIDENCE_INVALID:'+source);
  const q=snapshot.quote;
  if(integers.some(k=>!validInteger(q[k]))||q.currency!=='EUR'||q.precision!==2||
   !['inclusive','exclusive'].includes(q.taxMode)||!Array.isArray(q.lines))
   throw Error('FINANCIAL_EVIDENCE_INVALID:'+source);
  for(const [field,expected] of Object.entries(variant.quote))
   if(!isDeepStrictEqual(q[field],expected))throw Error('FINANCIAL_EVIDENCE_MISMATCH:'+source+':'+field);
 }
 if(ui.revision!==api.revision)throw Error('FINANCIAL_REVISION_MISMATCH');
 for(const field of fields)
  if(!isDeepStrictEqual(ui.quote[field],api.quote[field]))throw Error('FINANCIAL_PARITY_MISMATCH:'+field);
 return {caseId,variantIndex,sessionId,revision:api.revision,focus:item.focus,scope:'local-synthetic-only'};
}
