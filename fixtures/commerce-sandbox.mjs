// Loopback-only HTTP fixture for the isolated commerce sandbox.
import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import sandbox from '../lib/fixture-commerce-sandbox.cjs';

export async function createCommerceFixture({file,scope,clock=Date.now,taxRounding='line',
 observe=(_source,q)=>q,dropOrderResponse=()=>false}){
 const store=sandbox.openCommerceSandbox(file,scope,{clock,taxRounding}),token=randomBytes(24).toString('hex');
 const nonce=randomBytes(18).toString('base64');let origin;
 const html=()=>`<!doctype html><html lang="en"><meta charset="utf-8"><title>Commerce sandbox</title>
 <main><h1>Commerce sandbox</h1><nav><a href="/products">Products</a> <a href="/cart">Cart</a> <a href="/checkout">Checkout</a></nav>
 <section id="products" hidden><h2>Products</h2><p>SKU-OPEN · EUR 12.00</p>
 <label>Quantity <input id="product-quantity" type="number" value="1" min="1" max="5"></label><button id="add-product">Add to cart</button></section>
 <section id="checkout" hidden><h2>Checkout preview</h2><p data-checkout-stop>Checkout stops before payment.</p>
 <button id="submit-order">Create sandbox order</button><output data-order-result></output></section>
 <form id="line"><label>SKU <input name="sku"></label><label>Quantity <input name="quantity" type="number"></label><button>Set line</button></form>
 <form id="coupons"><label>Codes <input name="codes"></label><button>Set coupons</button></form>
 <form id="delivery"><label>Region <input name="region"></label><label>Carrier <input name="carrier"></label><button>Set delivery</button></form>
 <section id="quote"></section><output id="error"></output></main>
 <script nonce="${nonce}">
 const token=${JSON.stringify(token)};let revision=0,orderAttempt=null,orderPending=false;
 async function request(url,body){
  const response=await fetch(url,{method:body?'POST':'GET',headers:{'x-fixture-token':token,...(body?{'content-type':'application/json'}:{})},
   ...(body?{body:JSON.stringify(body)}:{})});
  const value=await response.json();if(!response.ok)throw Error(value.error);return value;
 }
 async function refresh(){
  const value=await request('/sandbox/display');revision=value.revision;
  const section=document.querySelector('#quote');section.replaceChildren();
  for(const [key,item] of Object.entries(value.quote))if(typeof item==='number'||typeof item==='string'){
   const row=document.createElement('p');row.dataset.field=key;row.dataset.value=String(item);row.textContent=key+': '+item;section.append(row);
  }
 }
 if(location.pathname==='/products')document.querySelector('#products').hidden=false;
 if(location.pathname==='/checkout'){
  document.querySelector('#checkout').hidden=false;
  for(const name of ['line','coupons','delivery'])document.querySelector('#'+name).hidden=true;
 }
 document.querySelector('#add-product').addEventListener('click',async()=>{
  try{await request('/sandbox/line',{sku:'SKU-OPEN',quantity:Number(document.querySelector('#product-quantity').value),revision});
   location.href='/cart';}catch(error){document.querySelector('#error').textContent=error.message;}
 });
 document.querySelector('#submit-order').addEventListener('click',async()=>{
  if(orderPending)return;
  orderAttempt??={key:'ui_order_'+revision,revision};orderPending=true;
  try{const result=await request('/sandbox/order',orderAttempt);
   document.querySelector('[data-order-result]').textContent=String(result.id);
  }catch(error){document.querySelector('#error').textContent=error.message;}
  finally{orderPending=false;}
 });
 for(const name of ['line','coupons','delivery'])document.querySelector('#'+name).addEventListener('submit',async e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.target));data.revision=revision;
  if(name==='line')data.quantity=Number(data.quantity);
  if(name==='coupons')data.codes=data.codes?data.codes.split(','): [];
  try{await request('/sandbox/'+name,data);document.querySelector('#error').textContent='';await refresh();}
  catch(error){document.querySelector('#error').textContent=error.message;}
 });
 refresh().catch(error=>document.querySelector('#error').textContent=error.message);
 </script></html>`;
 const server=createServer(async(req,res)=>{
  const reply=(status,data)=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(data));};
  if(req.headers.host!==new URL(origin).host)return reply(403,{error:'SANDBOX_HOST_DENIED'});
  if(req.method==='GET'&&['/','/products','/cart','/checkout'].includes(req.url)){
   res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store',
    'content-security-policy':`default-src 'self'; script-src 'nonce-${nonce}'; connect-src 'self'; frame-ancestors 'none'`});
   res.end(html());return;
  }
  if(req.headers['x-fixture-token']!==token||
   (req.headers.origin&&req.headers.origin!==origin))return reply(403,{error:'SANDBOX_TOKEN_REQUIRED'});
  try{
   if(req.method==='GET'&&['/sandbox/state','/sandbox/display'].includes(req.url)){
    const state=store.read(),source=req.url.endsWith('display')?'ui':'api';
    const values={...state.quote,stock:state.stock['SKU-OPEN'],orderCount:state.orderCount};
    return reply(200,{...state,quote:observe(source,structuredClone(values))});
   }
   if(req.method!=='POST'||!['/sandbox/line','/sandbox/coupons','/sandbox/delivery','/sandbox/order','/sandbox/refund','/sandbox/payment','/sandbox/crm-receipt'].includes(req.url)||
    req.headers['content-type']!=='application/json')return reply(404,{error:'SANDBOX_ROUTE_DENIED'});
   let size=0;const chunks=[];
   for await(const chunk of req){size+=chunk.length;if(size>4096)return reply(413,{error:'SANDBOX_BODY_TOO_LARGE'});chunks.push(chunk);}
   const body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
   const routes={
    '/sandbox/line':()=>store.line(body.sku,body.quantity,body.revision),
    '/sandbox/coupons':()=>store.coupons(body.codes,body.revision),
    '/sandbox/delivery':()=>store.delivery(body.region,body.carrier,body.revision),
    '/sandbox/order':()=>store.order(body.key,body.revision),
    '/sandbox/refund':()=>store.refund(body.key,body.orderId,body.amount),
    '/sandbox/payment':()=>store.sandboxPayment(body),
    '/sandbox/crm-receipt':()=>store.sandboxCrmReceipt(body.orderId)
   };
   const result=routes[req.url]();
   // The test harness may simulate a lost response after the transaction commits.
   if(req.url==='/sandbox/order'&&dropOrderResponse(result)){res.destroy();return;}
   return reply(200,result);
  }catch(error){return reply(409,{error:/^SANDBOX_[A-Z_]+$/.test(error.message)?error.message:'SANDBOX_REQUEST_INVALID'});}
 });
 try{await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});}
 catch(error){store.close();throw error;}
 origin='http://127.0.0.1:'+server.address().port;
 return {origin,token,store,close:()=>new Promise((ok,bad)=>server.close(error=>{
  try{store.close();if(error)bad(error);else ok();}catch(e){bad(e);}
 }))};
}
