import {createServer} from 'node:http';
const themes=[
 ['shopify-section','Shopify'],['woocommerce','WooCommerce'],['Magento_Ui','Magento'],
 ['prestashop','PrestaShop'],['storefront-a','unknown'],['storefront-b','unknown'],
 ['shopify-section theme-b','Shopify'],['woocommerce theme-b','WooCommerce'],
 ['prestashop theme-b','PrestaShop'],['storefront-c','unknown']
];
export const shopThemes=themes.map(([,platform])=>platform);
function normalizeFault(value){
 if(value===true||value===false)return value;
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.getPrototypeOf(value)!==Object.prototype||
  Object.entries(value).some(([k,v])=>!['uiTotal','apiTotal','uiStock','apiStock'].includes(k)||!Number.isSafeInteger(v)||v<0))
  throw Error('INVALID_FIXTURE_FAULT');
 return Object.freeze({...value});
}
export async function createShop(index,{fault=false}={}){
 if(!themes[index])throw Error('INVALID_THEME');
 fault=normalizeFault(fault);
 const [theme]=themes[index],hits=[];
 const values=()=>({uiTotal:2400,apiTotal:2400,uiStock:5,apiStock:5,
  ...(fault===true?{uiTotal:2398,apiTotal:2398}:fault&&typeof fault==='object'?fault:{})});
 const server=createServer((req,res)=>{
  hits.push({method:req.method,path:req.url});
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  if(req.url==='/api/quote'){
   res.writeHead(200,{'content-type':'application/json'});
   res.end(JSON.stringify({totalMinor:values().apiTotal,stock:values().apiStock}));return;
  }
  if(!['/','/product','/cart','/checkout','/category'].includes(req.url)){res.writeHead(404);res.end();return;}
  const search=index%2?'<input name="s" type="search">':'<form><input type="search" name="q"></form>';
  const product=index%3?'<article class="product-card" itemtype="https://schema.org/Product">Item</article>':'<div itemtype="https://schema.org/Product" class="product-miniature">Item</div>';
  const cart=index%2?'<a data-cart href="/cart">Cart</a>':'<nav><a href="/cart" data-cart>Cart</a></nav>';
  const banner=index%3===0?'<aside data-cookie-banner>Cookie preferences <button type="button" data-cookie-reject onclick="this.parentElement.remove()">Reject</button></aside>':'';
  const lang=index%2?'el':'en';
  const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="generator" content="'+theme+'"></head><body class="'+theme+'">'+
   '<h1>Controlled shop '+index+'</h1>'+search+product+cart+
   '<select name="filter" data-filter><option>All</option></select><a data-checkout href="/checkout">Checkout</a>'+
   '<a href="/product">Product</a><a href="/category">Category</a><a href="https://example.invalid/blocked">External</a>'+
   '<span id="total" data-value="'+values().uiTotal+'">Total</span><span id="stock" data-value="'+values().uiStock+'">Stock</span>'+banner+'</body></html>';
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(html);
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok)});
 return {url:'http://127.0.0.1:'+server.address().port+'/',hits,setFault:value=>{fault=normalizeFault(value);},
  close:()=>new Promise(ok=>server.close(ok))};
}
