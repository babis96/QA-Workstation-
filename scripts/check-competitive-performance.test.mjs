import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {configureLabNetwork,summarizeLab} from '../lib/competitive-performance.mjs';
test('lab median rejects invalid samples and detects regression',()=>{
 const s=[{lcp:100,cls:0,ttfb:100},{lcp:300,cls:0,ttfb:300},{lcp:400,cls:0,ttfb:400}];
 const r=summarizeLab(s,{lcp:250,cls:.1,ttfb:250});assert.equal(r.fieldData,false);assert.equal(r.medians.ttfb,300);assert.deepEqual(r.findings.map(x=>x.metric),['lcp','ttfb']);assert.throws(()=>summarizeLab(s.slice(1),{}));
});
test('Chromium controlled latency on loopback fixture',{timeout:60000},async()=>{
 const server=createServer((req,res)=>{res.setHeader('content-type','text/html');res.end('<h1>Performance fixture</h1>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;let b;
 try{b=await chromium.launch();const results={};for(const profile of ['baseline','slow']){results[profile]=[];for(let i=0;i<3;i++){const c=await b.newContext({serviceWorkers:'block'});try{await c.route('**/*',r=>new URL(r.request().url()).origin===origin&&['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());const p=await c.newPage();await configureLabNetwork(c,p,profile);await p.goto(origin);results[profile].push(await p.evaluate(()=>performance.getEntriesByType('navigation')[0].responseStart));}finally{await c.close();}}}const median=a=>a.sort((x,y)=>x-y)[1];assert.ok(median(results.slow)-median(results.baseline)>100,JSON.stringify(results));}finally{await b?.close();await new Promise(r=>{server.close(r);server.closeAllConnections();});}
});
