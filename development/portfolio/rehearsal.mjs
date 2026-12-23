import {chromium,firefox,webkit} from 'playwright';
import {performance} from 'node:perf_hooks';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {expectedCheckout} from '../onboarding/business-rules.mjs';
const out=process.env.QA_PORTFOLIO_DIR||'portfolio-output';
fs.mkdirSync(out,{recursive:true});
const {packages}=JSON.parse(fs.readFileSync(new URL('../benchmark/freelance-2026-12-23.json',import.meta.url)));
import {extended} from './extended.mjs';
const results=[];
for(const [i,p] of packages.entries()){
 const start=performance.now(), findings=[], checks=[], extensions=[];
 const slug=['basic','standard','premium'][i];
 for(const engine of [chromium,firefox,webkit].slice(0,p.browsers)){
  const browser=await engine.launch();
  try{
   const page=await browser.newPage({viewport:{width:1280,height:800}});
   await page.route('**/*',r=>r.abort());
   for(let n=1;n<=p.maxPages;n++){
    await page.setContent('<main><h1>Demo store page '+n+'</h1><button>Add to cart</button><output>0</output><script>document.querySelector("button").onclick=()=>document.querySelector("output").textContent="1"</script></main>');
    await page.getByRole('button').click();assert.equal(await page.locator('output').textContent(),'1');checks.push(engine.name()+'/page/'+n);
   }
   for(let n=1;n<=p.maxFlows;n++){
    const input={subtotalCents:4999+n,discountCents:0,vatBps:2200,shippingCents:500,freeShippingThresholdCents:5000};
    const expected=expectedCheckout(input);
    const actualShipping=input.subtotalCents>5000?0:500;
    await page.setContent('<main><h1>Checkout fixture</h1><p>Subtotal cents: '+input.subtotalCents+'</p><output id="shipping">'+actualShipping+'</output></main>');
    const observed=Number(await page.locator('#shipping').textContent());
    checks.push(engine.name()+'/journey/'+n);
    if(observed!==expected.shippingCents){const id=engine.name()+'-shipping-'+n;await page.screenshot({path:path.join(out,slug+'-'+id+'.png')});findings.push({id,expected:expected.shippingCents,actual:observed});}
   }
  if(i>0)extensions.push({browser:engine.name(),...await extended(browser,slug)});
  }finally{await browser.close();}
 }
 assert.equal(checks.length,p.browsers*(p.maxPages+p.maxFlows));assert.equal(findings.length,p.browsers);
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:1280,height:769}});
  await page.setContent('<style>body{font:24px Arial;background:#10263d;color:white;padding:65px}h1{font-size:64px;max-width:1000px}small{color:#8ed8cc}p{font-size:32px}</style><small>QA WORKSTATION / SYNTHETIC DEMO</small><h1>'+p.name+'</h1><p>eCommerce QA • Actionable PDF reports</p><p>'+p.browsers+' browser engine(s) · Up to '+p.maxPages+' pages</p><h2>$'+p.usd+'</h2>');
  await page.screenshot({path:path.join(out,slug+'-listing.png')});
  await page.setContent('<style>body{font:14px Arial;color:#14283d;padding:25px}h1{font-size:26px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:8px;text-align:left}</style><h1>QA Workstation | '+p.name+'</h1><p>SYNTHETIC DEMO — no customer data</p><p>'+checks.length+' checks executed; '+findings.length+' injected defects detected.</p><h2>Findings</h2><table><tr><th>ID</th><th>Expected shipping (cents)</th><th>Observed</th></tr>'+findings.map(f=>'<tr><td>'+f.id+'</td><td>'+f.expected+'</td><td>'+f.actual+'</td></tr>').join('')+'</table><h2>Extended checks</h2><pre style="white-space:pre-wrap">'+JSON.stringify(extensions,null,2)+'</pre><h2>Reproduction</h2><p>Open fixture checkout at subtotal 5000 cents. Read shipping output. Expected zero; observed 500 cents. Review threshold comparison.</p><p>Scope: local DOM fixtures only. No live store, payment, physical device or human review certified. Extended API and retest are synthetic only.</p>');
  await page.pdf({path:path.join(out,slug+'-sample.pdf'),format:'A4',printBackground:true});
 }finally{await browser.close();}
 results.push({package:p.name,checks:checks.length,findings:findings.length,automationMs:Math.round(performance.now()-start),extensions,humanMinutes:null,scope:'DOM fixture subset; not full commercial delivery'});
}
fs.writeFileSync(path.join(out,'timings.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify(results));
