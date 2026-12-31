// Owned, ephemeral benchmark. Mutation labels remain with the evaluator.
import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {financialOracle} from '../lib/competitive-finance.mjs';

import {BENCHMARK_FIELDS} from '../lib/ecja-benchmark-contract.mjs';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function baseline(n){
 const quantity=1+n%4;
 return {...financialOracle({currency:'EUR',precision:2,lines:[{unitMinor:1200+n*7,quantity}],
  couponMinor:n%5*11,shippingMinor:350,freeShippingThresholdMinor:5000,taxBps:2200}),
  quantity,sku:'SYN-'+String(n).padStart(3,'0'),stock:10+n%17};
}
function mutation(value,field){
 return typeof value==='number'?value+1:field==='currency'?'USD':value+'-FAULT';
}
export async function createBlindBenchmarkFixture(){
 const byId=new Map(),truth=new Map(),inputs=[];
 // 10 fields x 2 sources x 5 independent values, plus 100 matching clean controls.
 for(let fieldIndex=0;fieldIndex<BENCHMARK_FIELDS.length;fieldIndex++)
  for(let sourceIndex=0;sourceIndex<2;sourceIndex++)for(let variant=0;variant<5;variant++){
   const n=fieldIndex*10+sourceIndex*5+variant,expected=baseline(n);
   for(const broken of [false,true]){
    const id=randomUUID(),field=BENCHMARK_FIELDS[fieldIndex],source=sourceIndex?'api':'ui';
    const ui={...expected},api={...expected};
    if(broken)(source==='ui'?ui:api)[field]=mutation(expected[field],field);
    byId.set(id,{ui,api});truth.set(id,broken?[source+':'+field]:[]);
    inputs.push({id,expected});
   }
  }
 // The runner sees an opaque identifier and approved expectations only.
 for(let i=inputs.length-1;i>0;i--){
  // Random UUIDs supply the shuffle without exposing the fault order.
  const j=parseInt(randomUUID().slice(0,8),16)%(i+1);
  [inputs[i],inputs[j]]=[inputs[j],inputs[i]];
 }
 let origin;
 const server=createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('Content-Security-Policy',"default-src 'none'; frame-ancestors 'none'");
  res.setHeader('X-Content-Type-Options','nosniff');
  if(req.method!=='GET'||req.headers.host!==new URL(origin).host){res.writeHead(403);res.end();return;}
  const match=/^\/(case|api\/case)\/([a-f0-9-]{36})$/.exec(req.url);
  const record=match&&byId.get(match[2]);
  if(!record){res.writeHead(404);res.end();return;}
  if(match[1]==='api/case'){
   res.setHeader('Content-Type','application/json');res.end(JSON.stringify(record.api));return;
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.end('<!doctype html><html lang="en"><title>Owned benchmark</title><main>'+
   BENCHMARK_FIELDS.map(field=>'<output data-field="'+field+'">'+escape(JSON.stringify(record.ui[field]))+'</output>').join('')+
   '</main></html>');
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});
 origin='http://127.0.0.1:'+server.address().port;
 return {origin,inputs,truth,close:()=>new Promise((ok,bad)=>{server.close(e=>e?bad(e):ok());server.closeAllConnections();})};
}
