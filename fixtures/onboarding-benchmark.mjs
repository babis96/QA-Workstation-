// Ten separately specified synthetic storefronts for the onboarding benchmark.
import {createServer} from 'node:http';

export const onboardingSamples=[
 {path:'/products/linen',selector:'#product-name',markup:'<main class="shopify-section"><h1 id="product-name">Linen</h1></main>'},
 {path:'/shop/coffee',selector:'[data-product-title]',markup:'<article class="woocommerce"><h2 data-product-title>Coffee</h2></article>'},
 {path:'/catalog/desk',selector:'.product-title',markup:'<section data-mage-init="{}"><h1 class="product-title">Desk</h1></section>'},
 {path:'/en/item/lamp',selector:'h1[itemprop=name]',markup:'<article class="prestashop"><h1 itemprop="name">Lamp</h1></article>'},
 {path:'/inventory/tea',selector:'#detail h1',markup:'<div id="detail"><h1>Tea</h1></div>'},
 {path:'/goods/mug',selector:'[data-title="mug"]',markup:'<main><span data-title="mug">Mug</span></main>'},
 {path:'/p/notebook',selector:'header strong',markup:'<article><header><strong>Notebook</strong></header></article>'},
 {path:'/store/hat',selector:'.item-name',markup:'<div class="item"><h3 class="item-name">Hat</h3></div>'},
 {path:'/collection/scarf',selector:'[aria-label="Product name"]',markup:'<section><p aria-label="Product name">Scarf</p></section>'},
 {path:'/offer/plate',selector:'main h2',markup:'<main><h2>Plate</h2></main>'}
];

export async function createOnboardingSample(index){
 const sample=onboardingSamples[index];if(!sample)throw Error('INVALID_ONBOARDING_SAMPLE');
 const hits=[];
 const server=createServer((req,res)=>{
  hits.push({method:req.method,path:req.url});
  const markup=req.url==='/'?'<nav><a href="'+sample.path+'">Product</a></nav>':
   req.url===sample.path?sample.markup:null;
  if(req.method!=='GET'||markup===null){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  res.end('<!doctype html><html lang="en"><head><meta charset="utf-8"></head><body>'+markup+'</body></html>');
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});
 return {url:'http://127.0.0.1:'+server.address().port+'/',sample,hits,
  close:()=>new Promise(ok=>server.close(ok))};
}
