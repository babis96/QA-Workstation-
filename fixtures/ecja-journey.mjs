// Fixed loopback-only journey. Its session, account and checkout are synthetic.
import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';

const faults=new Set(['','unavailable','minimum','maximum','variant','duplicate','retry','guest',
 'account','required','focus','country','shipping','billing','payment','history','expiry',
 'cookie','sticky','cart-layout','checkout-layout','validation']);
export async function createEcjaJourneyFixture({fault=''}={}){
 if(!faults.has(fault))throw Error('JOURNEY_FAULT_INVALID');
 const token=randomBytes(24).toString('hex'),nonce=randomBytes(18).toString('base64');
 const account={name:'fixture-user',password:randomBytes(18).toString('hex')};
 const initial=()=>({cart:null,revision:0,expired:false,authenticated:false,country:'GR',
  method:'standard',billingSeparate:false,attempts:0,accepted:0,keys:new Set()});
 let state=initial(),origin;
 const snapshot=()=>({cart:state.cart?{...state.cart}:null,revision:state.revision,expired:state.expired,
  authenticated:state.authenticated,country:state.country,method:state.method,
  billingSeparate:state.billingSeparate,attempts:state.attempts,accepted:state.accepted});
 const html=()=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Journey fixture</title>
 <meta name="viewport" content="width=device-width,initial-scale=1"><style>
 *{box-sizing:border-box}body{font:16px system-ui;margin:0;color:#172131;background:#fff}
 header{position:sticky;top:0;background:#e8eff8;padding:10px;z-index:2}main{max-width:720px;margin:auto;padding:16px}
 section,form{min-width:0}label{display:block;margin:9px 0}input,select,button{font:inherit;max-width:100%;padding:7px}
 button,a{margin:3px} #add,#cart-checkout{scroll-margin-top:70px} :focus-visible{outline:3px solid #1855a0;outline-offset:2px}
 [hidden]{display:none!important} #cookie{padding:9px;background:#fff1b7}#error{color:#8b0000}
 @media(max-width:400px){main{padding:8px}input,select{width:100%}}
 </style></head><body data-fault="${fault}"><header><nav aria-label="Main"><a href="/product">Product</a>
 <a href="/cart">Cart</a><a href="/checkout">Checkout</a></nav></header>
 <aside id="cookie" hidden>Cookie preferences <button id="dismiss">Dismiss</button></aside>
 <main><p id="status" role="status"></p><p id="error" role="alert"></p>
 <section id="product" hidden><h1>Product</h1><label>Variant <select id="variant">
 <option value="M">M</option><option value="L">L</option><option value="X">Unavailable</option></select></label>
 <label>Quantity <input id="quantity" type="number" min="1" max="5" value="1"></label>
 <button id="add">Add to cart</button></section>
 <section id="cart" hidden><h1>Cart</h1><p id="line"></p><a id="cart-checkout" href="/checkout">Continue to checkout</a></section>
 <section id="checkout" hidden><h1>Checkout</h1><div id="entry">
 <button id="guest">Guest checkout</button><button id="account">Account checkout</button></div>
 <form id="login" hidden><label>Username <input name="username" autocomplete="username" required></label>
 <label>Password <input name="password" type="password" autocomplete="current-password" required></label>
 <button>Sign in</button></form>
 <form id="details" hidden><label>Email <input id="email" type="email" required></label>
 <label>Shipping address <input id="shipping-address" required aria-describedby="address-error"></label>
 <span id="address-error"></span>
 <label>Country <select id="country"><option value="GR">Greece</option><option value="IT">Italy</option></select></label>
 <label>Shipping method <select id="method"></select></label><p id="fee"></p>
 <label><input id="separate" type="checkbox"> Separate billing address</label>
 <label id="billing-wrap" hidden>Billing address <input id="billing-address"></label>
 <fieldset><legend>Payment methods</legend><label><input type="radio" name="payment" value="card"> Card</label></fieldset>
 <button id="continue" type="submit">Review</button></form></section>
 <section id="expired" hidden><h1>Session expired</h1><button id="restart">Start again</button></section></main>
 <script nonce="${nonce}">
 const token=${JSON.stringify(token)},fault=document.body.dataset.fault,el=id=>document.getElementById(id);
 let current,attempt=0,intent=crypto.randomUUID(),dismissed=false,pending=0;
 document.body.dataset.pending='0';
 const page=location.pathname.slice(1);
 const show=(id,yes)=>el(id).hidden=!yes;
 async function request(url,body){
  const res=await fetch(url,{method:body?'POST':'GET',headers:{'x-fixture-token':token,
   ...(body?{'content-type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
  const data=await res.json();if(!res.ok)throw Error(data.error||'Request failed');return data;
 }
 function methods(){
  const country=el('country').value,options=country==='IT'?[['standard','Standard'],['express','Express']]:[['standard','Standard']];
  el('method').replaceChildren(...options.map(([v,t])=>new Option(t,v)));
  if(current?.method&&options.some(([v])=>v===current.method))el('method').value=current.method;
  el('fee').textContent=(el('method').value==='express'?'EUR 9.00':'EUR 5.00');
 }
 async function refresh(){
  current=await request('/state');
  for(const id of ['product','cart','checkout','expired'])show(id,false);
  if(current.expired){show('expired',true);el('status').textContent='Session expired';return;}
  show(page,true);el('line').textContent=current.cart?'Variant '+current.cart.variant+' · Quantity '+current.cart.quantity:'Cart empty';
  el('cart-checkout').hidden=!current.cart;
  if(page==='checkout'){
   show('entry',!current.authenticated);show('details',current.authenticated);
   el('country').value=current.country;methods();el('separate').checked=current.billingSeparate;
   show('billing-wrap',current.billingSeparate);
  }
  if(page==='product'){
   el('variant').options[2].disabled=fault!=='unavailable';
   if(!dismissed)show('cookie',true);
  }
  el('status').textContent='Ready';
 }
 async function action(kind,data={}){
  document.body.dataset.pending=String(++pending);
  try{el('error').textContent='';const r=await request('/action',{kind,...data});await refresh();return r;}
  catch(e){el('error').textContent=e.message;return null;}
  finally{document.body.dataset.pending=String(--pending);}
 }
 el('variant').onchange=()=>{el('add').disabled=el('variant').value==='X'&&fault!=='unavailable';};
 el('add').onclick=async()=>{
  const r=await action('add',{variant:el('variant').value,quantity:Number(el('quantity').value),key:intent});
  if(r)el('status').textContent='Added to cart';
 };
 el('guest').onclick=async()=>{if(await action('guest')){show('entry',false);show('details',true);}};
 el('account').onclick=()=>{show('entry',false);show('login',true);};
 el('login').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);
  if(await action('login',{username:f.get('username'),password:f.get('password')})){
   show('login',false);show('entry',false);show('details',true);e.target.reset();
  }};
 el('country').onchange=async()=>{methods();await action('country',{country:el('country').value});};
 el('method').onchange=async()=>{const method=el('method').value;
  el('fee').textContent=method==='express'?'EUR 9.00':'EUR 5.00';await action('method',{method});};
 el('separate').onchange=async()=>{await action('billing',{separate:el('separate').checked});};
 el('details').onsubmit=e=>{e.preventDefault();el('status').textContent='Review only; no order submitted';};
 el('shipping-address').oninvalid=()=>{el('address-error').textContent=fault==='validation'?'':'Shipping address is required';};
 el('dismiss').onclick=()=>{dismissed=true;show('cookie',false);};
 el('restart').onclick=async()=>{if(await action('restart'))location.href='/product';};
 if(fault==='sticky')document.querySelector('header').style.height='85vh';
 if(fault==='cookie')Object.assign(el('cookie').style,{position:'fixed',inset:'0',zIndex:'9'});
 if(fault==='cart-layout')el('cart').style.minWidth='800px';
 if(fault==='checkout-layout')el('shipping-address').style.width='800px';
 if(fault==='required')el('shipping-address').parentElement.hidden=true;
 if(fault==='focus')el('continue').tabIndex=-1;
 if(fault==='payment')document.querySelector('fieldset').hidden=true;
 if(fault==='history'&&performance.getEntriesByType('navigation')[0]?.type==='back_forward')
  request('/action',{kind:'restart'}).then(refresh);
 refresh().catch(()=>{el('error').textContent='Session unavailable';});
 </script></body></html>`;
 function act(body){
  if(!body||typeof body.kind!=='string')throw Error('INVALID_ACTION');
  if(body.kind==='restart'){state=initial();return snapshot();}
  if(state.expired)throw Error('SESSION_EXPIRED');
  switch(body.kind){
   case 'add':{
    state.attempts++;
    const min=fault==='minimum'?0:1,max=fault==='maximum'?6:5;
    if(!['M','L'].includes(body.variant)&&!(fault==='unavailable'&&body.variant==='X')||
     !Number.isSafeInteger(body.quantity)||body.quantity<min||body.quantity>max||
     typeof body.key!=='string'||body.key.length>64)throw Error('INVALID_CART');
    if(fault==='retry'&&state.attempts===1)throw Error('TEMPORARY_CART_ERROR');
    if(state.keys.has(body.key)&&fault!=='duplicate')return snapshot();
    state.keys.add(body.key);state.cart={variant:fault==='variant'?'M':body.variant,
     quantity:(state.cart?.quantity??0)+body.quantity};state.accepted++;break;
   }
   case 'guest':if(fault==='guest')throw Error('ACCOUNT_REQUIRED');state.authenticated=true;break;
   case 'login':if(fault==='account'||body.username!==account.name||body.password!==account.password)throw Error('LOGIN_FAILED');
    state.authenticated=true;break;
   case 'country':if(!['GR','IT'].includes(body.country))throw Error('INVALID_COUNTRY');
    state.country=fault==='country'?'GR':body.country;state.method='standard';break;
   case 'method':if(!['standard','express'].includes(body.method)||body.method==='express'&&state.country!=='IT')throw Error('INVALID_METHOD');
    state.method=fault==='shipping'?'standard':body.method;break;
   case 'billing':if(typeof body.separate!=='boolean')throw Error('INVALID_BILLING');
    state.billingSeparate=body.separate;if(fault==='billing')eliminate();break;
   default:throw Error('INVALID_ACTION');
  }
  state.revision++;return snapshot();
 }
 function eliminate(){state.country='GR';state.billingSeparate=false;}
 const server=createServer(async(req,res)=>{
  const json=(status,data)=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(data));};
  if(req.headers.host!==new URL(origin).host)return json(403,{error:'HOST_DENIED'});
  if(req.method==='GET'&&['/product','/cart','/checkout'].includes(req.url)){
   res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store',
    'content-security-policy':`default-src 'self'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'`});
   return res.end(html());
  }
  if(req.headers['x-fixture-token']!==token||req.headers.origin&&req.headers.origin!==origin)return json(403,{error:'TOKEN_DENIED'});
  if(req.method==='GET'&&req.url==='/state')return json(200,snapshot());
  if(req.method!=='POST'||req.url!=='/action'||req.headers['content-type']!=='application/json')return json(404,{error:'ROUTE_DENIED'});
  try{
   const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>2048)return json(413,{error:'BODY_LIMIT'});chunks.push(chunk);}
   return json(200,act(JSON.parse(Buffer.concat(chunks).toString('utf8'))));
  }catch(error){return json(409,{error:/^[A-Z_]+$/.test(error.message)?error.message:'INVALID_REQUEST'});}
 });
 try{await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});}
 catch(error){server.close();throw error;}
 origin='http://127.0.0.1:'+server.address().port;
 return {origin,account,snapshot,expire:()=>{state.expired=true;state.cart=null;state.authenticated=false;},
  close:()=>new Promise((ok,bad)=>server.close(error=>error?bad(error):ok()))};
}
