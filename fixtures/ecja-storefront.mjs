// Fixed synthetic catalogue. All routes and assets are served on an ephemeral loopback port.
import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';

const products=[
 {id:'t42',sku:'T42-M',title:'Πουκάμισο',color:'red',size:'M',price:2400,stock:true},
 {id:'t17',sku:'T17-L',title:'Red shirt',color:'red',size:'L',price:3000,stock:true},
 {id:'t99',sku:'T99-M',title:'Blue shirt',color:'blue',size:'M',price:1000,stock:true}
];
const allowedFaults=new Set(['ECJA-T001','ECJA-T002','ECJA-T004','ECJA-T010','ECJA-T016',
 'ECJA-T067','ECJA-T078','ECJA-T086','ECJA-T088','ECJA-T089','ECJA-T090','ECJA-T091','ECJA-T092']);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'EUR '+(n/100).toFixed(2);
const svg=alt=>'<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120"><rect width="160" height="120" fill="'+(alt?'#154475':'#9b1c25')+'"/></svg>';

export async function createEcjaStorefront({fault=null}={}){
 if(fault!==null&&!allowedFaults.has(fault))throw Error('STOREFRONT_FAULT_INVALID');
 const broken=n=>fault==='ECJA-T'+String(n).padStart(3,'0');
 let origin;const nonce=randomBytes(18).toString('base64');
 const server=createServer((req,res)=>{
  const reply=(status,type,body)=>{res.writeHead(status,{'content-type':type,'cache-control':'no-store',
   'content-security-policy':`default-src 'self'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; frame-ancestors 'none'`});res.end(body);};
  if(req.method!=='GET'||req.headers.host!==new URL(origin).host)return reply(403,'text/plain','Denied');
  const u=new URL(req.url,origin),p=u.pathname;
  if(u.origin!==origin)return reply(403,'text/plain','Denied');
  if(['/assets/t42.svg','/assets/t42-alt.svg'].includes(p))
   return reply(broken(89)?404:200,'image/svg+xml',broken(89)?'Missing':svg(p.includes('-alt')));
  if(p==='/api/status')return reply(broken(90)?503:200,'application/json',JSON.stringify({ok:!broken(90)}));
  if(p==='/api/probe'){
   if(broken(92)){req.socket.destroy();return;}
   return reply(200,'application/json','{"ok":true}');
  }
  if(p==='/missing')return reply(404,'text/plain','Missing');
  if(broken(2)&&p==='/category/shirts')return reply(404,'text/plain','Missing');
  if(!['/','/catalog','/category/shirts',...products.map(p=>'/product/'+p.id)].includes(p))
   return reply(404,'text/plain','Missing');
  const allowed=new Set(['q','color','size','sort','paged','page']);
  if([...u.searchParams.keys()].some(k=>!allowed.has(k)))return reply(400,'text/plain','Invalid query');
  const product=products.find(x=>p==='/product/'+x.id);
  const q=(u.searchParams.get('q')||'').normalize('NFKC').trim().toLowerCase();
  const color=u.searchParams.get('color')||'',size=u.searchParams.get('size')||'';
  let items=products.filter(x=>(broken(4)||!q||[x.sku,x.title].some(v=>v.normalize('NFKC').toLowerCase().includes(q)))&&
   (!color||x.color===color)&&(!size||x.size===size));
  const sort=u.searchParams.get('sort')||'';
  if(sort)items.sort((a,b)=>(a.price-b.price)*(sort==='desc'?-1:1));
  if(broken(10)&&sort&&items.length===3)[items[1],items[2]]=[items[2],items[1]];
  const paged=u.searchParams.get('paged')==='1',page=u.searchParams.get('page')==='2'?2:1;
  if(paged)items=items.slice((page-1)*2,page*2);
  const cards=items.map(x=>`<article class="card" data-id="${x.id}" data-color="${x.color}" data-size="${x.size}" data-price="${x.price}">
   <a class="product-link" href="/product/${x.id}">${esc(x.title)} · ${x.id.toUpperCase()}</a><p>${money(x.price)}</p></article>`).join('');
  const catalog=`<h1>Shirts</h1><form action="/catalog" method="get" id="filters">
   <label>Search <input name="q" value="${esc(u.searchParams.get('q')||'')}"></label>
   <label>Color <select name="color"><option value="">All</option><option ${color==='red'?'selected':''} value="red">Red</option><option ${color==='blue'?'selected':''} value="blue">Blue</option></select></label>
   <label>Size <select name="size"><option value="">All</option><option ${size==='M'?'selected':''} value="M">M</option><option ${size==='L'?'selected':''} value="L">L</option></select></label>
   <label>Sort <select name="sort"><option value="">Default</option><option ${sort==='asc'?'selected':''} value="asc">Ascending</option><option ${sort==='desc'?'selected':''} value="desc">Descending</option></select></label>
   <button id="apply">Apply</button><a id="clear" href="/catalog">Clear filters</a></form>
   <section id="results" aria-label="Products">${cards||'<p id="empty">No results</p>'}</section>
   <a id="next" href="/catalog?paged=1&page=2">Next page</a>`;
  const detail=product?`<nav aria-label="Breadcrumb"><a href="/category/shirts">Shirts</a><span> / ${esc(product.title)}</span></nav>
   <h1>${esc(product.title)}</h1>${product.id==='t17'?'<p id="original-price"><del>EUR 35.00</del></p>':''}<p id="price">${money(product.price)}</p>
   <img id="primary" src="/assets/t42.svg" alt="Shirt front" width="160" height="120">
   <button id="gallery-next">Second image</button>
   <label>Variant <select id="variant"><option value="M">M</option><option value="L">L</option><option value="XL">XL unavailable</option></select></label>
   <p id="sku">${product.sku}</p><p id="availability">In stock</p><label>Quantity <input id="quantity" type="number" min="1" value="1"></label>
   <button id="primary-action">${broken(78)?'':'View details'}</button>
   <button id="open-dialog">Size guide</button><button id="after-dialog">Continue</button>
   <dialog id="guide" aria-labelledby="guide-title"><h2 id="guide-title">Size guide</h2><button id="close-dialog">Close</button></dialog>`:'';
  const home=`<h1>Store home</h1><a id="category-link" href="/category/shirts">Shirts</a><a href="/product/t42">Featured T42</a>`;
  const content=p==='/'?home:product?detail:catalog;
  const title=product?product.title:p==='/'?'Store home':'Shirts';
  const html=`<!doctype html><html ${broken(86)?'':'lang="el"'}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
   <title>${esc(title)}</title><meta name="description" content="Synthetic catalogue">
   <link rel="canonical" href="${origin}${p}">
   <style>body{margin:0;color:#171717;background:#fff;font:16px/1.5 sans-serif}header{position:sticky;top:0;background:#fff;z-index:2;padding:8px;border-bottom:1px solid #555}
   main{padding:12px;max-width:900px;margin:auto}a,button,input,select{margin:4px}a,button{display:inline-block;min-height:44px;min-width:44px;box-sizing:border-box}
   :focus-visible{outline:3px solid #1254a1;outline-offset:2px}.card{min-height:270px;border-bottom:1px solid #777;padding:8px}
   img{max-width:100%;height:auto}button{color:#111;background:#fff;border:1px solid #333}dialog{color:#111;background:#fff}
   #menu-toggle{display:none}@media(max-width:500px){#menu-toggle{display:inline-block}#primary-nav[hidden]{display:none}}
   ${broken(67)?'main{min-width:1800px}':''}</style></head>
   <body><header ${broken(1)?'hidden':''}><button id="menu-toggle" aria-expanded="false" aria-controls="primary-nav">Menu</button>
   <nav id="primary-nav" aria-label="Primary"><a href="/">Home</a><a href="/category/shirts">Shirts</a>${broken(88)?'<a href="/missing">Broken</a>':''}</nav></header>
   <main>${content}<div id="anchor-target" style="scroll-margin-top:100px">End of content</div></main>
   <script nonce="${nonce}">
   const menu=document.querySelector('#menu-toggle'),nav=document.querySelector('#primary-nav');
   const mobile=()=>matchMedia('(max-width:500px)').matches;
   function sizeMenu(){nav.hidden=mobile()&&menu.getAttribute('aria-expanded')!=='true';}
   menu.addEventListener('click',()=>{menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));sizeMenu();});
   addEventListener('resize',sizeMenu);sizeMenu();
   const gallery=document.querySelector('#gallery-next');
   gallery?.addEventListener('click',()=>{const image=document.querySelector('#primary');image.src='/assets/t42-alt.svg';image.alt='Shirt back';});
   document.querySelector('#variant')?.addEventListener('change',e=>{
    if(!${broken(16)})document.querySelector('#sku').textContent='${product?.id.toUpperCase()||'T42'}-'+e.target.value;
    document.querySelector('#availability').textContent=e.target.value==='XL'?'Unavailable':'In stock';
   });
   const dialog=document.querySelector('#guide');
   document.querySelector('#open-dialog')?.addEventListener('click',()=>dialog.showModal());
   document.querySelector('#close-dialog')?.addEventListener('click',()=>dialog.close());
   dialog?.addEventListener('close',()=>document.querySelector('#open-dialog').focus());
   ${broken(91)?"throw new Error('Synthetic uncaught error');":''}
   </script></body></html>`;
  reply(200,'text/html; charset=utf-8',html);
 });
 await new Promise((ok,bad)=>{server.once('error',bad);server.listen(0,'127.0.0.1',ok);});
 origin='http://127.0.0.1:'+server.address().port;
 return {origin,close:()=>new Promise((ok,bad)=>{server.close(e=>e?bad(e):ok());server.closeAllConnections();})};
}
