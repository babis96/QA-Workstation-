// Independent loopback catalog with duplicate links, variants and bounded pagination.
import {createServer} from 'node:http';
export async function createDiscoveryCatalog(){
 const hits=[];
 const server=createServer((req,res)=>{
  hits.push({method:req.method,url:req.url});
  const pages={
   '/':'<nav><a rel="category" href="/category">Category</a><a href="/category#duplicate">Again</a><a href="https://example.invalid/">External</a></nav>',
   '/category':'<article class="product-card" data-sku="SKU-A"><a href="/products/a">A</a><i data-variant-id="red" data-sku="SKU-A-RED"></i></article><a rel="next" href="?page=2">Next</a>',
   '/category?page=2':'<article class="product-card" data-sku="SKU-B"><a href="/products/b">B</a><i data-variant-id="blue" data-sku="SKU-B-BLUE"></i></article><a href="/category?token=secret">Invalid</a>',
   '/products/a':'<main itemtype="https://schema.org/Product" data-sku="SKU-A"><a itemprop="url" href="/products/a">A</a></main>',
   '/products/b':'<main itemtype="https://schema.org/Product" data-sku="SKU-B"><a itemprop="url" href="/products/b">B</a></main>'
  };
  if(req.method!=='GET'||!Object.hasOwn(pages,req.url)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  res.end('<!doctype html><html lang="el"><head><meta itemprop="priceCurrency" content="EUR"></head><body data-currency-precision="2">'+pages[req.url]+'</body></html>');
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok)});
 return {url:'http://127.0.0.1:'+server.address().port+'/',hits,close:()=>new Promise(ok=>server.close(ok))};
}
