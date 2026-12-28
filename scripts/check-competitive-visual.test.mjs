import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {installFixtureBrowserGuard} from '../lib/qbe-execution-gateway.mjs';
import {devices,captureVisual,compareVisualPixels} from '../lib/competitive-visual.mjs';
for(const device of Object.keys(devices))test('guarded visual '+device,async()=>{
 const hits=[];const server=createServer((req,res)=>{hits.push(req.method);res.setHeader('content-type','text/html');res.end('<body style="margin:0"><div id="clock" style="width:60px;height:20px">12:00</div><div id="card" style="width:200px;height:100px;background:red"></div></body>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();
 try{const origin='http://127.0.0.1:'+server.address().port;const context=await browser.newContext({viewport:devices[device],serviceWorkers:'block'});await installFixtureBrowserGuard(context,origin,{requests:10,bytes:100000});const page=await context.newPage();await page.goto(origin);const decoder=await context.newPage();const opts={device,masks:['#clock'],approvedMasks:['#clock']};const first=await captureVisual(page,opts);assert.equal((await compareVisualPixels(decoder,first,null)).status,'baseline-required');const baseline={...first,approved:true,tolerance:0};await page.locator('#clock').evaluate(e=>e.textContent='13:00');const same=await captureVisual(page,opts);assert.equal((await compareVisualPixels(decoder,same,baseline)).changedPixels,0);await page.locator('#card').evaluate(e=>e.style.marginLeft='100px');const changed=await compareVisualPixels(decoder,await captureVisual(page,opts),baseline);assert.equal(changed.status,'changed');assert.ok(changed.changedPixels>0);await assert.rejects(captureVisual(page,{device,masks:['#card']}),/UNAPPROVED/);assert.ok(hits.every(m=>m==='GET'||m==='HEAD'));}finally{await browser.close();await new Promise(r=>{server.close(r);server.closeAllConnections();});}
});
