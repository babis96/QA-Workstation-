// Independent, synthetic storefront themes for the platform detector benchmark.
// Labels are test expectations and never appear in the served page.
import {createServer} from 'node:http';
export const platformSamples=[
 {expected:'Shopify',body:'<main class="shopify-section-template-nova">Nova</main>'},
 {expected:'Shopify',body:'<script>window.Shopify=window.Shopify||{};Shopify.theme={name:"Lumen"};</script>'},
 {expected:'Shopify',body:'<meta name="generator" content="https://cdn.shopify.com/s/files/theme-aurora">'},
 {expected:'WooCommerce',body:'<main class="woocommerce-page theme-ember">Ember</main>'},
 {expected:'WooCommerce',body:'<div class="wc-block-components-product-image">Item</div>'},
 {expected:'WooCommerce',body:'<script>var wc_add_to_cart_params={};</script>'},
 {expected:'Magento',body:'<div data-mage-init=\'{"component":{}}\'>Item</div>'},
 {expected:'Magento',body:'<meta name="generator" content="Magento_Ui">'},
 {expected:'Magento',body:'<meta name="generator" content="/static/mage/cookies.js">'},
 {expected:'PrestaShop',body:'<main class="prestashop">Item</main>'},
 {expected:'PrestaShop',body:'<script>window.prestashop={};</script>'},
 {expected:'PrestaShop',body:'<meta name="generator" content="PrestaShop 8">'},
 {expected:'unknown',matches:['Shopify','WooCommerce'],body:'<div class="shopify-section woocommerce"></div>'},
 {expected:'unknown',matches:['Magento','PrestaShop'],body:'<div data-mage-init="{}"></div><script>window.prestashop={};</script>'},
 {expected:'unknown',matches:['Shopify','Magento'],body:'<script>window.Shopify=window.Shopify||{};Shopify.theme={};</script><div data-mage-init="{}"></div>'},
 {expected:'unknown',matches:['WooCommerce','PrestaShop'],body:'<script>var wc_cart_fragments_params={};window.prestashop={};</script>'},
 {expected:'unknown',matches:[],body:'<main class="storefront">A generic shop</main>'},
 {expected:'unknown',matches:[],body:'<div class="notwoocommerce notprestashop not-shopify-section"></div>'},
 {expected:'unknown',matches:[],body:'<meta name="generator" content="https://evilcdn.shopify.com/assets">' },
 {expected:'unknown',matches:[],body:'<script>var notprestashop={};var notwc_add_to_cart_params={};</script>'}
];
export async function createPlatformBenchmark(){
 const server=createServer((req,res)=>{
  const match=/^\/theme\/(\d+)$/.exec(req.url||'');
  const sample=match&&platformSamples[Number(match[1])];
  if(req.method!=='GET'||!sample){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  res.end('<!doctype html><html lang="en"><head><title>Controlled storefront</title></head><body>'+sample.body+'</body></html>');
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok)});
 return {url:'http://127.0.0.1:'+server.address().port,close:()=>new Promise(ok=>server.close(ok))};
}
