import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {requireLiveDemoApproval,fetchLiveDemo} from '../lib/live-demo-policy.mjs';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';

const require=createRequire(import.meta.url);
const root=fileURLToPath(new URL('..',import.meta.url));
const targets=[
 'https://fakestoreapi.com/products/1',
 'https://fakestoreapi.com/products?limit=3',
 'https://fakestoreapi.com/products/99999999',
 'https://demo.owasp-juice.shop'
];
// Validate the entire scope before starting any request or writing a report.
targets.forEach(url=>requireLiveDemoApproval(url));
let evalHdr=null;
const secPath=path.join(root,'lib','security-headers.cjs');
if(fs.existsSync(secPath)){
 try{const module=require(secPath);evalHdr=module.evaluateSecurityHeaders||module.checkSecurityHeaders||null;}catch{}
}
const required=['content-security-policy','strict-transport-security','x-content-type-options','x-frame-options','referrer-policy'];
function missingHeaders(headers){
 let extra=[];
 if(typeof evalHdr==='function')try{
  const report=evalHdr(headers);if(Array.isArray(report?.missing))extra=report.missing.map(x=>String(x).toLowerCase());
 }catch{}
 return [...new Set([...extra,...required.filter(k=>!headers[k])])];
}
const results=[];
const product=await fetchLiveDemo(targets[0]);
if(!product.ok)results.push({id:'DEMO-API',status:'SKIP_ENV',http:0,ms:product.ms,missing:[],details:product.err});
else{
 let body=null;try{body=JSON.parse(product.body);}catch{}
 const ok=product.st===200&&typeof body?.price==='number',missing=missingHeaders(product.h);
 results.push({id:'DEMO-API',status:!ok?'FAIL':missing.length?'WARN':'PASS',http:product.st,ms:product.ms,
  missing,details:ok?'product schema checked':'invalid product response'});
}
const list=await fetchLiveDemo(targets[1]);
if(!list.ok)results.push({id:'DEMO-API-LIST',status:'SKIP_ENV',http:0,ms:list.ms,missing:[],details:list.err});
else{
 let body=null;try{body=JSON.parse(list.body);}catch{}
 const ok=list.st===200&&Array.isArray(body)&&body.length>0;
 results.push({id:'DEMO-API-LIST',status:ok?'PASS':'FAIL',http:list.st,ms:list.ms,missing:[],details:ok?'nonempty list':'invalid list'});
}
const missing=await fetchLiveDemo(targets[2]);
if(!missing.ok)results.push({id:'DEMO-API-404',status:'SKIP_ENV',http:0,ms:missing.ms,missing:[],details:missing.err});
else{
 const ok=missing.st===404||(missing.st===200&&['','null'].includes(missing.body.trim()));
 results.push({id:'DEMO-API-404',status:ok?'PASS':'WARN',http:missing.st,ms:missing.ms,missing:[],details:'not-found check'});
}
const shop=await fetchLiveDemo(targets[3],{readBody:false});
if(!shop.ok)results.push({id:'DEMO-SHOP',status:'SKIP_ENV',http:0,ms:shop.ms,missing:[],details:shop.err});
else{
 const missing=missingHeaders(shop.h);
 results.push({id:'DEMO-SHOP',status:shop.st!==200?'FAIL':missing.length?'WARN':'PASS',http:shop.st,
  ms:shop.ms,missing,details:'security headers checked'});
}
const summary={timestamp:new Date().toISOString(),results};
const markdown=['# Live Demo Audit','','|ID|Status|HTTP|ms|Details|','|---|---|---:|---:|---|',
 ...results.map(r=>'|'+r.id+'|'+r.status+'|'+r.http+'|'+r.ms+'|'+r.details+'|')].join('\n')+'\n';
assertClientArtifactValues(summary);assertClientArtifactText(markdown);
const out=path.join(root,'artifacts','demo-audit');
fs.mkdirSync(out,{recursive:true,mode:0o700});
fs.writeFileSync(path.join(out,'live-demo-summary.json'),JSON.stringify(summary,null,2)+'\n',{mode:0o600});
fs.writeFileSync(path.join(out,'LIVE_DEMO_REPORT.md'),markdown,{mode:0o600});
console.log(markdown);
