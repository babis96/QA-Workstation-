// Offline planning over previously authorized fixture observations. No network or browser actions.
export function detectPlatform(signals) {
 const patterns={
  Shopify:/(?:^|[^a-z0-9_.-])cdn\.shopify\.com(?=[:/]|$)|(?:^|[^a-z0-9_-])(?:shopify-section(?:-[a-z0-9_-]+)?|shopify\.theme)(?=$|[^a-z0-9_-])/i,
  WooCommerce:/(?:^|[^a-z0-9_-])(?:woocommerce(?:[-_][a-z0-9_-]+)?|wc-block(?:[-_][a-z0-9_-]+)?|wc_(?:add_to_cart|cart_fragments)_params)(?=$|[^a-z0-9_-])/i,
  Magento:/(?:^|[^a-z0-9_-])(?:Magento_Ui|data-mage-init|mage\/cookies|mage\/apply)(?=$|[^a-z0-9_-])/i,
  PrestaShop:/(?:^|[^a-z0-9_-])prestashop(?=$|[^a-z0-9_-])/i
 };
 const matches=Object.entries(patterns).filter(([,p])=>signals.some(s=>p.test(s))).map(([k])=>k);
 return {platform:matches.length===1?matches[0]:'unknown',matches};
}
export function discoveryGraph(start,pages,limit=50) {
 const root=new URL(start);
 if(!['http:','https:'].includes(root.protocol)||!['localhost','127.0.0.1','[::1]'].includes(root.hostname)||root.username||root.password) throw Error('FIXTURE_ONLY');
 if(!Number.isInteger(limit)||limit<1||limit>200) throw Error('INVALID_LIMIT');
 const normalize=(raw,base)=>{try{const u=new URL(raw,base);if(u.origin!==root.origin||u.username||u.password||u.search)return null;u.hash='';return u.href;}catch{return null;}};
 const first=normalize(start,start);if(!first)throw Error('INVALID_START');
 const index=new Map(pages.map(p=>[normalize(p.url,start),p]));
 const queue=[first],seen=new Set(),nodes=[],edges=[];
 while(queue.length&&seen.size<limit){const url=queue.shift();if(seen.has(url))continue;seen.add(url);const p=index.get(url);nodes.push({url,observed:!!p,capabilities:p?.capabilities??[]});for(const link of p?.links??[]){const to=normalize(link,url);if(!to)continue;edges.push({from:url,to});if(!seen.has(to)&&!queue.includes(to))queue.push(to);}}
 return {nodes,edges,truncated:queue.length>0};
}
const catalog={
 search:{priority:'P2',mode:'read-only',steps:['Inspect search control','Review approved search expectations'],prerequisites:[]},
 filters:{priority:'P2',mode:'read-only',steps:['Inspect filter controls','Review approved filter expectations'],prerequisites:[]},
 product:{priority:'P1',mode:'read-only',steps:['Inspect product evidence','Compare with approved product expectations'],prerequisites:[]},
 cart:{priority:'P1',mode:'operator-review',steps:['Review cart fixture and approved rules'],prerequisites:['product']},
 checkout:{priority:'P1',mode:'operator-review',steps:['Review checkout fixture and approved rules'],prerequisites:['cart']},
 account:{priority:'P2',mode:'operator-review',steps:['Review account fixture and consent'],prerequisites:[]}
};
export function planTests(graph,approvedRules={}) {
 if(!Array.isArray(graph?.nodes)||!approvedRules||typeof approvedRules!=='object'||Array.isArray(approvedRules))throw Error('INVALID_PLAN_INPUT');
 const observed=graph.nodes.filter(n=>n.observed===true&&Array.isArray(n.capabilities));
 const present=new Set(observed.flatMap(n=>n.capabilities));
 return Object.entries(catalog).filter(([id])=>present.has(id)).map(([id,spec])=>{
  const rule=Object.hasOwn(approvedRules,id)&&typeof approvedRules[id]==='string'?approvedRules[id].trim():'';
  return {id,testId:'QCA-'+id.toUpperCase()+'-001',priority:spec.priority,mode:spec.mode,steps:[...spec.steps],prerequisites:[...spec.prerequisites],missingPrerequisites:spec.prerequisites.filter(p=>!present.has(p)),evidenceUrls:[...new Set(observed.filter(n=>n.capabilities.includes(id)&&typeof n.url==='string').map(n=>n.url))].sort(),status:rule?'review-required':'missing-oracle',expected:rule||null,executionAuthorized:false};
 });
}
