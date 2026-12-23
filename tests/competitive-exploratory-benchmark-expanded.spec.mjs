import {test,expect,chromium} from '@playwright/test';
import {createServer} from 'node:http';
import {randomUUID,randomInt} from 'node:crypto';
import {performance} from 'node:perf_hooks';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {auditAccessibility} from '../lib/competitive-accessibility.mjs';
import {captureVisual,compareVisualPixels} from '../lib/competitive-visual.mjs';
import {summarizeLab} from '../lib/competitive-performance.mjs';
test('expanded guarded benchmark',async()=>{
 test.setTimeout(120000);
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'qa-bench-'));
 const cases=[],truth=new Map(),pages=new Map();
 for(const kind of ['accessibility','visual','performance','journey'])for(let i=0;i<4;i++){
 const id=randomUUID(),fault=i%2===1;cases.push({id,kind});truth.set(id,fault);
 pages.set('/'+id,{delay:kind==='performance'&&fault?650:0,html:'<!doctype html><html lang="en"><head><title>Fixture</title></head><body style="background:'+(kind==='visual'&&fault?'red':'white')+'"><main><h1>Shop</h1><button id="buy" '+(kind==='journey'&&fault?'disabled':'')+' onclick="document.getElementById(\'result\').textContent=\'Added\'">'+(kind==='accessibility'&&fault?'':'Buy')+'</button><p id="result">Ready</p></main></body></html>'});
 }
 const server=createServer((req,res)=>{const f=pages.get(req.url);if(!f){res.writeHead(404);res.end();return;}setTimeout(()=>{res.setHeader('content-type','text/html');res.end(f.html)},f.delay);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const policy=path.join(root,'policy.json'),old=process.env.QBE_LOCAL_POLICY;
 fs.writeFileSync(policy,JSON.stringify({storePath:path.join(root,'store.sqlite'),scope:{tenantId:'benchmark',orderId:'local',runId:'expanded'},request:{requests:100,bytes:10000000,costCents:0,freeVerified:true},limits:{requests:100,bytes:10000000,active:1}}));process.env.QBE_LOCAL_POLICY=policy;
 for(let i=cases.length-1;i>0;i--){const j=randomInt(i+1);[cases[i],cases[j]]=[cases[j],cases[i]];}
 let browser;const rows=[],start=performance.now();
 try{browser=await chromium.launch();await withReservedRunner(origin,async runner=>{
 const context=await browser.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'});await runner.guard(context);
 const page=await context.newPage();
 for(const c of cases){const url=origin+'/'+c.id;await page.goto(url);let positive;
 if(c.kind==='accessibility'){const r=await auditAccessibility(page);positive=r.violations.some(v=>v.id==='button-name');}
 else if(c.kind==='visual'){const actual=await captureVisual(page,{device:'desktop'});await page.evaluate(()=>document.body.style.background='white');const baseline=await captureVisual(page,{device:'desktop'});positive=(await compareVisualPixels(page,actual,{...baseline,approved:true,tolerance:0})).status==='changed';}
 else if(c.kind==='journey'){try{await page.locator('#buy').click({timeout:500});}catch{}positive=(await page.locator('#result').textContent())!=='Added';}
 else{const samples=[];for(let i=0;i<3;i++){await page.goto(url);samples.push(await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return {ttfb:n.responseStart,lcp:Math.max(1,n.domContentLoadedEventEnd),cls:0};}));}positive=summarizeLab(samples,{ttfb:400,lcp:10000,cls:1}).findings.some(x=>x.metric==='ttfb');}
 rows.push({kind:c.kind,id:c.id,positive});
 }await context.close();
 });}finally{await browser?.close();await new Promise(r=>{server.close(r);server.closeAllConnections();});if(old===undefined)delete process.env.QBE_LOCAL_POLICY;else process.env.QBE_LOCAL_POLICY=old;fs.rmSync(root,{recursive:true,force:true});}
 const counts={tp:0,tn:0,fp:0,fn:0};for(const r of rows)counts[truth.get(r.id)?r.positive?'tp':'fn':r.positive?'fp':'tn']++;
 console.log('TB020_EXPANDED '+JSON.stringify({...counts,coverage:rows.length/cases.length,precision:counts.tp/(counts.tp+counts.fp),recall:counts.tp/(counts.tp+counts.fn),elapsedMs:performance.now()-start,operatorMinutes:null,scope:'button name, background pixels, TTFB, local add-to-cart interaction'}));
 expect(counts).toEqual({tp:8,tn:8,fp:0,fn:0});
});
