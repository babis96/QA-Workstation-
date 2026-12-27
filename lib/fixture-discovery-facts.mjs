// Read-only, bounded discovery. Only explicitly marked product and category data is retained.
const local=new Set(['127.0.0.1','[::1]','localhost']);
export function canonicalDiscoveryUrl(raw,base){
 try{
  const root=new URL(base),u=new URL(raw,root);
  if(!['http:','https:'].includes(root.protocol)||!local.has(root.hostname)||u.origin!==root.origin||
   u.username||u.password||u.href.length>1000)return null;
  if(u.search){
   const pairs=[...u.searchParams];
   if(pairs.length!==1||pairs[0][0]!=='page'||!/^[1-9]\d{0,3}$/.test(pairs[0][1]))return null;
   u.search=pairs[0][1]==='1'?'':'?page='+pairs[0][1];
  }
  u.hash='';return u.href;
 }catch{return null;}
}
const identifier=v=>typeof v==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/.test(v.trim())?v.trim():null;
const unique=(rows,key)=>[...new Map(rows.map(r=>[JSON.stringify(key(r)),r])).values()];
export function normalizeDiscoveryFacts(raw,base){
 if(!raw||!['categories','products','variants','pagination'].every(k=>Array.isArray(raw[k])))throw Error('DISCOVERY_FACTS_INVALID');
 const url=v=>typeof v==='string'?canonicalDiscoveryUrl(v,base):null;
 const categories=unique(raw.categories.slice(0,200).map(x=>({url:url(x?.url)})).filter(x=>x.url),x=>x.url);
 const products=unique(raw.products.slice(0,200).map(x=>({url:url(x?.url),sku:identifier(x?.sku)})).filter(x=>x.url),x=>[x.url,x.sku]);
 const variants=unique(raw.variants.slice(0,200).map(x=>({url:url(x?.url),id:identifier(x?.id),sku:identifier(x?.sku)})).filter(x=>x.url&&(x.id||x.sku)),x=>[x.url,x.id,x.sku]);
 const pagination=[...new Set(raw.pagination.slice(0,200).map(url).filter(Boolean))];
 return {categories,products,variants,pagination};
}
export function discoveryInventory(pages){
 const facts=pages.flatMap(p=>p.facts?[p.facts]:[]);
 return {categories:unique(facts.flatMap(f=>f.categories),x=>x.url),
  products:unique(facts.flatMap(f=>f.products),x=>[x.url,x.sku]),
  variants:unique(facts.flatMap(f=>f.variants),x=>[x.url,x.id,x.sku]),
  pagination:[...new Set(facts.flatMap(f=>f.pagination))]};
}
export async function readDiscoveryFacts(page,base){
 const raw=await page.evaluate(()=>{
  const attr=(e,k)=>e?.getAttribute(k)||null;
  const bounded=s=>typeof s==='string'?s.slice(0,1000):null;
  const href=e=>{
   const value=attr(e,'href')||attr(e,'content')||attr(e,'data-url');
   try{return value?bounded(new URL(value,document.baseURI).href):null;}catch{return null;}
  };
  const links=s=>[...document.querySelectorAll(s)].slice(0,200).map(e=>({url:href(e)}));
  const products=[],variants=[];
  const nodes=[...document.querySelectorAll('[itemtype$="/Product"],[data-product-id],.product-card,.product-item,.product-miniature')].slice(0,200);
  for(const node of nodes){
   const link=node.matches('a[href]')?node:node.querySelector('a[itemprop=url],a[href*="/product/"],a[href*="/products/"]');
   const url=href(link)||(nodes.length===1&&node.matches('[itemtype$="/Product"]')?location.href:null);
   const sku=attr(node,'data-sku')||attr(node.querySelector('[itemprop=sku]'),'content')||node.querySelector('[itemprop=sku]')?.textContent?.trim();
   if(url)products.push({url,sku});
   for(const v of [...node.querySelectorAll('[data-variant-id]')].slice(0,100))
    if(url)variants.push({url,id:attr(v,'data-variant-id'),sku:attr(v,'data-sku')});
  }
  return {categories:links('a[rel=category][href],a[href*="/category/"],a[href$="/category"],a[href*="/collections/"]'),
   products,variants,pagination:[...document.querySelectorAll('a[rel=next],a[rel=prev],.pagination a[href],nav[aria-label*=pagination i] a[href]')].slice(0,200).map(href).filter(Boolean)};
 });
 return normalizeDiscoveryFacts(raw,base);
}
