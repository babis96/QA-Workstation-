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
    await page.setContent('<style>body{font:24px Arial;color:#14283d}main{width:720px;padding:24px;background:#eef4f7}output{display:block;font-size:36px;font-weight:bold}</style><main><h1>Checkout fixture</h1><p>Subtotal cents: '+input.subtotalCents+'</p><output id="shipping">'+actualShipping+'</output></main>');
    const observed=Number(await page.locator('#shipping').textContent());
    checks.push(engine.name()+'/journey/'+n);
    if(observed!==expected.shippingCents){const id=engine.name()+'-shipping-'+n;await page.locator('main').screenshot({path:path.join(out,slug+'-'+id+'.png')});findings.push({id,expected:expected.shippingCents,actual:observed});}
   }
  if(i>0)extensions.push({browser:engine.name(),...await extended(browser,slug)});
  }finally{await browser.close();}
 }
 assert.equal(checks.length,p.browsers*(p.maxPages+p.maxFlows));assert.equal(findings.length,p.browsers);
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:1280,height:769}});
  const evidence=fs.readFileSync(path.join(out,slug+'-'+findings[0].id+'.png')).toString('base64');
  const img='data:image/png;base64,'+evidence;
  await page.setContent(`<style>*{box-sizing:border-box}body{margin:0;background:#10263d;color:white;font:24px Arial;padding:54px}main{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:center}h1{font-size:58px;line-height:1.05;margin:30px 0}small{color:#8ed8cc;letter-spacing:3px}aside{background:white;color:#10263d;padding:24px;border-radius:16px}img{width:100%;border:1px solid #ccd5dc}h2{font-size:48px;margin:20px 0}footer{margin-top:32px;color:#8ed8cc}</style><small>QA WORKSTATION / SYNTHETIC DEMO</small><main><section><h1>${p.name}</h1><p>Actionable eCommerce QA reports</p><h2>$${p.usd}</h2><p>${p.browsers} browser engine(s) · ${p.maxPages} pages</p></section><aside><b>Evidence preview</b><p>Shipping threshold defect</p><img src="${img}"><p>Expected €0.00 · Actual €5.00</p></aside></main><footer>Reproduction steps • Screenshots • PDF report</footer>`);
  await page.screenshot({path:path.join(out,slug+'-listing.png')});
  const money=n=>'€'+(n/100).toFixed(2);
  await page.setContent(`<style>@page{margin:18mm}body{font:12px Arial;color:#14283d;margin:0}header{background:#10263d;color:white;padding:22px;border-radius:8px}h1{font-size:25px;margin:8px 0}h2{font-size:17px;color:#14665e;margin-top:22px}table{border-collapse:collapse;width:100%;font-size:11px;break-inside:avoid}td,th{border-bottom:1px solid #ccd5dc;padding:8px;text-align:left}th{background:#e8f0f3}img{width:100%;max-height:150px;object-fit:contain;object-position:left;border:1px solid #ccd5dc}figure{margin:12px 0;break-inside:avoid}section{break-inside:avoid}small{color:#64748b}p{line-height:1.5}</style><header>QA WORKSTATION<h1>${p.name}</h1>SYNTHETIC DEMO — no customer data</header><h2>Executive summary</h2><p>${checks.length} base checks · ${findings.length} injected defect observations. Shipping is incorrectly charged at the free-shipping threshold.</p><h2>Financial finding · Shipping threshold</h2><table><tr><th>Browser / ID</th><th>Expected</th><th>Actual</th><th>Difference</th></tr>${findings.map(f=>'<tr><td>'+f.id+'</td><td>'+money(f.expected)+'</td><td>'+money(f.actual)+'</td><td>'+money(f.actual-f.expected)+'</td></tr>').join('')}</table><figure><img src="${img}"><figcaption>Actual browser screenshot from synthetic fixture: ${findings[0].id}</figcaption></figure><section><h2>Reproduction</h2><p>Open fixture checkout at subtotal €50.00. Read shipping output (in cents). Expected €0.00; observed €5.00. Review threshold comparison.</p></section><h2>Extended checks</h2>${extensions.length?'<table><tr><th>Browser</th><th>Viewports</th><th>Comparisons</th><th>Failed</th><th>Retest</th></tr>'+extensions.map(e=>'<tr><td>'+e.browser+'</td><td>'+e.responsive.map(v=>v.width).join(', ')+'</td><td>'+e.checks+'</td><td>'+e.failed.length+'</td><td>'+(e.retest?e.retest.checks+' checks / '+e.retest.failed+' failed':'Not included')+'</td></tr>').join('')+'</table>':'Not included in Basic.'}<p><small>Scope: synthetic fixtures only. No live store, payment, physical device or human review certified.</small></p>`);
  await page.pdf({path:path.join(out,slug+'-sample.pdf'),format:'A4',printBackground:true});
 }finally{await browser.close();}
 results.push({package:p.name,checks:checks.length,findings:findings.length,automationMs:Math.round(performance.now()-start),extensions,humanMinutes:null,scope:'DOM fixture subset; not full commercial delivery'});
}
fs.writeFileSync(path.join(out,'timings.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify(results));
