import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { createServer } from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {preparePrivateFixtureExport,publishPrivateFixtureExport} from '../lib/private-fixture-export.mjs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { loadReport,renderReport,digest } from '../dashboard/report-view.mjs';

// Independent expected totals in cents, including 24% VAT and EUR 4 delivery below EUR 50.
const cases=[
  ['P49',4999,1,'',6599],['P50',2500,2,'',6200],['P51',1667,3,'',6201],
  ['C49',5099,1,'SAVE1',6599],['C50',2550,2,'SAVE1',6200],['C51',5101,1,'SAVE1',6201],
  ['R04',418,1,'INVALID',918],['R05',419,1,'',920]
];
const html=`<!doctype html><html lang="en"><title>Demo Shop</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>*{box-sizing:border-box}body{font:18px Arial;color:#15354a;background:#edf3f5;margin:0}
main{max-width:760px;margin:20px auto;background:white;padding:28px;border-top:6px solid #08716e}
h1{margin:0 0 16px}label{display:inline-grid;margin:5px 8px 12px 0;gap:6px}
button,input,select{font:inherit;padding:9px;width:135px}button{background:#075959;color:white;border:0}
p{display:flex;justify-content:space-between;margin:12px 0}strong{font-size:23px}
</style><main><h1>Demo Shop</h1>
<label>Product<select id="sku">${cases.map(([id,n])=>'<option value="'+id+'">'+id+' · '+(n/100).toFixed(2)+'</option>').join('')}</select></label>
<label>Quantity<input id="qty" type="number" value="1" min="1"></label>
<label>Coupon<input id="code"></label><button id="add">Add to cart</button>
<section hidden id="cart"><h2>Order summary · EUR</h2><div id="lines"></div>
<button id="buy">Checkout</button><output id="receipt"></output></section></main>
<script>
const el=id=>document.getElementById(id);
let query;
el('add').onclick=async()=>{
 query=new URLSearchParams({sku:el('sku').value,qty:el('qty').value,code:el('code').value});
 const data=await (await fetch('/display?'+query)).json();
 el('lines').innerHTML=Object.entries(data).map(([k,v])=>'<p>'+k+'<b id="'+k+'">'+(v/100).toFixed(2)+'</b></p>').join('');
 el('cart').hidden=false;
};
el('buy').onclick=async()=>{
 const order=await (await fetch('/orders?'+query,{method:'POST'})).json();
 el('receipt').textContent='Test order '+order.id;
};
</script></html>`;
const orders=[];
const server=createServer((req,res)=>{
 const {pathname,searchParams:q}=new URL(req.url,'http://localhost');
 if(pathname==='/'){res.setHeader('content-type','text/html;charset=utf-8');return res.end(html)}
 res.setHeader('content-type','application/json');
 const json=x=>res.end(JSON.stringify(x));
 if(/^\/orders\/\d+$/.test(pathname))return json(orders[Number(pathname.split('/')[2])]);
 const item=cases.find(c=>c[0]===q.get('sku')),qty=Number(q.get('qty'));
 if(!item){res.statusCode=404;return json({error:'Unknown product'})}
 if(!Number.isInteger(qty)||qty<1){res.statusCode=400;return json({error:'Invalid quantity'})}
 const Subtotal=item[1]*qty,Discount=q.get('code')==='SAVE1'?100:0,Net=Subtotal-Discount;
 const VAT=Math.round(Net*.24),Shipping=Net>=5000?0:400;
 // Controlled fault in the API alone, matching the repository's pricing fixture.
 const fee=pathname==='/quote'&&Net===5000&&Discount?400:Shipping;
 const quote={Subtotal,Discount,Net,VAT,Shipping:fee,Total:Net+VAT+fee};
 if(pathname==='/orders'&&req.method==='POST')return json({id:orders.push(quote)-1});
 return json(quote);
});
const args=process.argv.slice(2);
if(args.length&&!(args.length===2&&args[0]==='--out-dir'&&args[1]))
 throw Error('FIXTURE_EXPORT_ARGUMENTS_INVALID');
const output=preparePrivateFixtureExport(args[1],['report.pdf']);
const scratch=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'qa-shop-proof-'));
const rows=[],slug='demo-shop',name='Demo Shop',dir=path.join(scratch,slug);
let finalPdf;
const requiredIds=['CH','FF','WK','MOB','API-01','API-02','A11Y','PERF',...cases.map(c=>c[0])];
const add=(id,observation,extra={})=>rows.push({id,status:'PASS',observation,...extra});
const timestamp=new Date().toISOString();
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const baseUrl='http://127.0.0.1:'+server.address().port;
const launch=async(engine,width)=>{
 const b=await engine.launch();
 try{
 const ctx=await b.newContext({viewport:{width,height:580}});
 const page=await ctx.newPage();
 page.setDefaultTimeout(6000);
 const request=async path=>(await page.request.get(baseUrl+path));
 async function cart([sku,price,qty,code,expected]){
  await page.goto(baseUrl);
  await page.selectOption('#sku',sku);
  await page.fill('#qty',String(qty));
  await page.fill('#code',code);
  await page.click('#add');
  await page.waitForSelector('#Total');
  const cents=async k=>Math.round(Number(await page.textContent('#'+k))*100);
  const uiCents=await cents('Total');
  assert.equal(uiCents,expected);
  assert.equal(await cents('Subtotal'),qty*price);
  assert.equal(await cents('Discount'),code==='SAVE1'?100:0);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const pending=page.waitForResponse(r=>r.url().includes('/orders?'));
  await page.click('#buy');
  const {id}=await (await pending).json();
  await page.getByText('Test order '+id,{exact:true}).waitFor();
  const order=await (await request('/orders/'+id)).json();
  assert.equal(order.Total,expected);
  return {uiCents,order,vatCents:await cents('VAT'),shippingCents:await cents('Shipping')};
 }
 await cart(cases[1]);
 const mobile=width===390;
 const browser=engine.name();
 add(mobile?'MOB':({chromium:'CH',firefox:'FF',webkit:'WK'})[browser],browser+' · '+width+' px · EUR 62.00',{flow:'Checkout',browser,device:width+' px',mode:'Desktop',simulatedMobile:mobile,retries:0});
 console.log(browser,b.version(),width,'checkout OK');
 if(engine!==chromium||mobile)return;
 const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
 assert.deepEqual(audit.violations.map(v=>v.id),[]);
 await page.focus('#sku');
 for(const id of ['qty','code','add','buy']){
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.id),id);
 }
 add('A11Y','Tab sequence and axe checks',{accessibility:true,method:'axe + Tab',task:'Cart controls',impact:'Keyboard use',evidence:audit.passes.length+' rules passed'});
 for(const [id,path,http,msg] of [['API-01','/quote?sku=none&qty=1',404,'Unknown product'],['API-02','/quote?sku=P49&qty=0',400,'Invalid quantity']]){
  const r=await request(path);
  assert.equal(r.status(),http);assert.equal((await r.json()).error,msg);
  add(id,msg+' rejected',{path,http});
 }
 const times=[];
 for(let i=0;i<21;i++){
  const t=performance.now(),r=await request('/quote?sku=P49&qty=1');
  assert.equal((await r.json()).Total,6599);
  times.push(Math.round(performance.now()-t));
 }
 times.sort((a,b)=>a-b);
 assert.ok(times[19]<500);
 add('PERF','Local quote API · p95 < 500 ms',{performance:{samples:21,window:'Sequential',medianMs:times[10],p95Ms:times[19],targetMs:500}});
 fs.mkdirSync(dir+'/visual-baseline',{recursive:true});
 let referenceHash;
 for(const c of cases){
  const [id,price,quantity,coupon,expectedCents]=c;
  const {uiCents,order,vatCents,shippingCents}=await cart(c);
  const path='/quote?'+new URLSearchParams({sku:id,qty:quantity,code:coupon});
  const r=await request(path),quote=await r.json();
  assert.equal(r.status(),200);
  assert.equal(quote.Total,expectedCents+(id==='C50'?400:0));
  assert.deepEqual(quote,id==='C50'?{...order,Shipping:400,Total:6600}:order);
  assert.equal(shippingCents,order.Shipping);assert.equal(vatCents,order.VAT);
  if(id==='C50')referenceHash=digest(await page.screenshot({path:dir+'/visual-baseline/desktop-home.png',fullPage:true}));
  add(id,'Net EUR '+(order.Net/100).toFixed(2)+' · '+(coupon||'standard'),{http:r.status(),path,
    money:{currency:'EUR',quantity,coupon:coupon||'None',expectedCents,uiCents,apiCents:quote.Total,orderCents:order.Total,vatCents,shippingCents,thresholdCents:5000},
    ...(id==='C50'?{status:'FAIL',owner:'Pricing team',title:'Remove the extra EUR 4.00 at the shipping threshold',
     evidence:'The API quotes EUR 66.00. The cart and stored test order both show EUR 62.00.',
     expected:'After SAVE1 the net is EUR 50.00. Delivery is free and VAT is EUR 12.00.',
     steps:'Select C50, set quantity to 2, apply SAVE1 and compare the quote with checkout.',
     close:'Verify all three totals at EUR 49.99, 50.00 and 50.01 net with and without SAVE1.'}: {})});
 }
 const cfg={slug,name,baseUrl};
 const raw={slug,client:name,baseUrl,timestamp,rows,referenceHash,requiredIds,plannedTotal:requiredIds.length,hasApprovedPlan:true,
  context:{build:'Shop fixture v1',scope:'Local test shop. One deliberately injected API defect. VAT 24%, free delivery from EUR 50 net, otherwise EUR 4.',
  limits:'No live payments, real devices, production traffic or manual screen reader review.'}};
 fs.mkdirSync(dir+'/reports',{recursive:true});
 fs.writeFileSync(dir+'/client-config.json',JSON.stringify(cfg));
 fs.writeFileSync(dir+'/reports/client-summary.json',JSON.stringify(raw,null,2));
 const model=loadReport(scratch,slug);
 assert.equal(model.contract.policyDecision,'NO-GO');
 assert.deepEqual(model.contract.counts,{pass:15,warn:0,fail:1,total:16});
 assert.deepEqual(rows.map(r=>r.id).sort(),[...requiredIds].sort());
 const report=await ctx.newPage();
 await report.setContent(renderReport(model));
 const pdf=await report.pdf({format:'A4',printBackground:true,tagged:true,outline:true});
 const txt=execFileSync('pdftotext',['-','-'],{input:pdf,encoding:'utf8'});
 for(const word of [...requiredIds,'66.00','62.00','NO-GO'])assert.ok(txt.includes(word),word);
 finalPdf=pdf;
 console.log('SHOP_OK',model.contract.counts);
 }finally{await b.close()}
};
try{
 for(const engine of [firefox,webkit])await launch(engine,1024);
 await launch(chromium,390);
 await launch(chromium,1024);
 if(output)publishPrivateFixtureExport(output,{'report.pdf':finalPdf});
}finally{server.close();fs.rmSync(scratch,{recursive:true,force:true});}
