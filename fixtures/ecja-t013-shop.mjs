import {createServer} from 'node:http';
export async function createT013Shop({missingPrice=false}={}){
 const hits=[];
 const server=createServer((req,res)=>{
  hits.push({method:req.method,path:req.url});
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  if(req.url==='/api/product/t42'){
   res.writeHead(200,{'content-type':'application/json'});
   res.end(JSON.stringify({productTitle:'T42',sku:'T42',priceMinor:missingPrice?null:2400,currency:'EUR'}));return;
  }
  if(!['/','/product/t42'].includes(req.url)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  res.end('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="generator" content="woocommerce"></head><body>'+
   '<nav><a href="/product/t42">T42</a></nav><div data-private style="width:120px;height:24px">PRIVATE_CANARY</div><h1 id="product-title" data-value="T42">T42</h1>'+
   '<span id="sku" data-value="T42">T42</span><span id="currency" data-value="EUR">EUR</span>'+
   (missingPrice?'<span id="price"></span>':'<span id="price" data-value="2400">€24.00</span>')+'</body></html>');
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});
 return {url:'http://127.0.0.1:'+server.address().port+'/',hits,close:()=>new Promise(ok=>server.close(ok))};
}
