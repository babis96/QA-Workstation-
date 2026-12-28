import {createServer} from 'node:http';
import {createHash} from 'node:crypto';

// Each family has two independently authored synthetic pages. Splits are fixed
// by family before evaluation. Labels are supplied with the corpus.
const family=(id,split,expected,home,detail,matches=expected==='unknown'?[]:[expected])=>
 Object.freeze({id,split,expected,matches:Object.freeze(matches),pages:Object.freeze([home,detail])});
export const discoveryFamilies=Object.freeze([
 family('harbor','train','Shopify','<main><section class="shopify-section"><h1>Harbor</h1></section></main>','<article class="shopify-section-product"><h2>Blue mug</h2></article>'),
 family('orchard','train','Shopify','<div class="shopify-section"><nav><a href="/collections/fruit">Fruit</a></nav></div>','<main><div class="shopify-section-template"><h1>Apple basket</h1></div></main>'),
 family('copper','train','Shopify','<section class="shopify-section-grid"><ul><li>Copper</li></ul></section>','<div class="shopify-section"><figure><figcaption>Copper pan</figcaption></figure></div>'),
 family('willow','validation','Shopify','<header>Willow</header><section class="shopify-section"><p>Collection</p></section>','<article><div class="shopify-section-details"><h1>Willow mat</h1></div></article>'),
 family('saffron','test','Shopify','<div class="shopify-section"><aside>Spices</aside><main>Saffron</main></div>','<section class="shopify-section-item"><details><summary>Jar</summary></details></section>'),
 family('glacier','test','Shopify','<main class="shopify-section"><h1>Glacier</h1><p>Winter collection</p></main>','<figure class="shopify-section-media"><figcaption>Ice bottle</figcaption></figure>'),
 family('cedar','train','WooCommerce','<main class="woocommerce"><h1>Cedar</h1></main>','<article class="woocommerce-product"><p>Cedar tray</p></article>'),
 family('meadow','train','WooCommerce','<div class="woocommerce"><ul><li>Meadow</li></ul></div>','<section class="wc-block-product"><h2>Seed box</h2></section>'),
 family('amber','train','WooCommerce','<section class="woocommerce-page"><header>Amber</header></section>','<main><div class="woocommerce"><h1>Amber jar</h1></div></main>'),
 family('quartz','validation','WooCommerce','<div class="woocommerce"><aside>Stone</aside><p>Quartz</p></div>','<article class="wc-block-components-product"><h1>Quartz tile</h1></article>'),
 family('larch','test','WooCommerce','<header>Larch</header><div class="woocommerce"><p>Wood</p></div>','<section class="woocommerce-product"><figure>Larch bowl</figure></section>'),
 family('tide','test','WooCommerce','<main class="wc-block-grid"><ul><li>Tide</li></ul></main>','<div class="woocommerce"><article><h2>Tide clock</h2></article></div>'),
 family('granite','train','Magento','<main class="Magento_Ui"><h1>Granite</h1></main>','<article data-mage-init="{}"><h2>Granite lamp</h2></article>'),
 family('fjord','train','Magento','<div data-mage-init="{}"><nav>Fjord</nav></div>','<section class="Magento_Ui"><p>Fjord chair</p></section>'),
 family('olive','train','Magento','<section class="Magento_Ui"><ul><li>Olive</li></ul></section>','<main><div data-mage-init="{}"><h1>Olive oil</h1></div></main>'),
 family('linen','validation','Magento','<header>Linen</header><div class="Magento_Ui"><p>Textiles</p></div>','<article><section data-mage-init="{}"><h2>Linen towel</h2></section></article>'),
 family('cobalt','test','Magento','<main data-mage-init="{}"><h1>Cobalt</h1></main>','<figure class="Magento_Ui"><figcaption>Cobalt vase</figcaption></figure>'),
 family('basalt','test','Magento','<section data-mage-init="{}"><aside>Basalt</aside></section>','<div class="Magento_Ui"><details><summary>Basalt bowl</summary></details></div>'),
 family('laurel','train','PrestaShop','<main class="prestashop"><h1>Laurel</h1></main>','<article class="prestashop"><h2>Laurel soap</h2></article>'),
 family('pebble','train','PrestaShop','<div class="prestashop"><ul><li>Pebble</li></ul></div>','<section><div class="prestashop"><p>Pebble pot</p></div></section>'),
 family('birch','train','PrestaShop','<section class="prestashop"><header>Birch</header></section>','<main class="prestashop"><figure>Birch tray</figure></main>'),
 family('ember','validation','PrestaShop','<header>Ember</header><main class="prestashop"><p>Lighting</p></main>','<article><div class="prestashop"><h1>Ember wick</h1></div></article>'),
 family('reed','test','PrestaShop','<div class="prestashop"><aside>Reed</aside><p>Home</p></div>','<section class="prestashop"><details><summary>Reed mat</summary></details></section>'),
 family('coral','test','PrestaShop','<main><section class="prestashop"><h1>Coral</h1></section></main>','<figure class="prestashop"><figcaption>Coral vase</figcaption></figure>'),
 family('atlas','train','unknown','<main><h1>Atlas</h1></main>','<article><h2>Atlas map</h2></article>'),
 family('dune','train','unknown','<div class="woocommerceish"><p>Dune</p></div>','<section class="notshopify-section"><h1>Dune cup</h1></section>'),
 family('mixed-east','train','unknown','<main class="shopify-section woocommerce"><h1>Mixed</h1></main>','<article class="woocommerce"><div class="shopify-section">Mixed item</div></article>',['Shopify','WooCommerce']),
 family('plain-west','validation','unknown','<header>West</header><main>Catalog</main>','<section><h2>West bowl</h2></section>'),
 family('mixed-north','test','unknown','<main class="prestashop Magento_Ui"><h1>North</h1></main>','<article data-mage-init="{}"><div class="prestashop">North item</div></article>',['Magento','PrestaShop']),
 family('plain-south','test','unknown','<nav>South</nav><article>Catalog</article>','<main><figure><figcaption>South cup</figcaption></figure></main>')
]);
export function validateDiscoveryFamilies(families){
 if(!Array.isArray(families)||families.length!==30)throw Error('CORPUS_FAMILY_COUNT');
 const ids=new Set(),pages=new Set(),structures=new Set(),counts={train:0,validation:0,test:0};
 for(const f of families){
  if(!f||!/^[a-z][a-z-]+$/.test(f.id)||ids.has(f.id)||!Object.hasOwn(counts,f.split)||
   !['Shopify','WooCommerce','Magento','PrestaShop','unknown'].includes(f.expected)||
   !Array.isArray(f.matches)||new Set(f.matches).size!==f.matches.length||
   f.matches.some(m=>!['Shopify','WooCommerce','Magento','PrestaShop'].includes(m))||
   (f.expected==='unknown'?f.matches.length===1:f.matches.length!==1||f.matches[0]!==f.expected)||
   !Array.isArray(f.pages)||f.pages.length!==2)throw Error('CORPUS_FAMILY_INVALID');
  ids.add(f.id);counts[f.split]++;
  for(const page of f.pages){
   if(typeof page!=='string'||!page.trim())throw Error('CORPUS_PAGE_INVALID');
   const digest=createHash('sha256').update(page).digest('hex');
   if(pages.has(digest))throw Error('CORPUS_PAGE_LEAKAGE');
   pages.add(digest);
   const structure=page.replace(/>[^<]*</g,'><');
   const layout=createHash('sha256').update(structure).digest('hex');
   if(structures.has(layout))throw Error('CORPUS_STRUCTURE_LEAKAGE');
   structures.add(layout);
  }
 }
 if(counts.train!==15||counts.validation!==5||counts.test!==10)throw Error('CORPUS_SPLIT_INVALID');
 return {families:ids.size,pages:pages.size,splits:counts};
}
export async function createDiscoveryFamilyCorpus(){
 validateDiscoveryFamilies(discoveryFamilies);
 const routes=new Map(),hits=[];
 for(const f of discoveryFamilies)f.pages.forEach((page,i)=>routes.set('/'+f.id+'/'+i,page));
 const server=createServer((req,res)=>{
  hits.push({method:req.method,path:req.url});
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  const markup=routes.get(req.url);
  if(!markup){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});
  res.end(req.method==='HEAD'?'':'<!doctype html><html lang="en"><head><meta charset="utf-8"></head><body>'+markup+'</body></html>');
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});
 return {url:'http://127.0.0.1:'+server.address().port,hits,close:()=>new Promise(ok=>server.close(ok))};
}
