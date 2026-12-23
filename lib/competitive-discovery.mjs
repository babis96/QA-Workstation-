// Offline planning over previously authorized fixture observations. No network or browser actions.
export function detectPlatform(signals) {
 const patterns={Shopify:/cdn\.shopify\.com|shopify-section/i,WooCommerce:/woocommerce|wc-block/i,Magento:/Magento_Ui|mage\/cookies/i,PrestaShop:/prestashop/i};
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
export function planTests(graph,approvedRules={}) {
 const allowed=['search','filters','product','cart','checkout','account'];
 return allowed.filter(id=>graph.nodes.some(n=>n.observed&&n.capabilities.includes(id))).map(id=>({id,status:Object.hasOwn(approvedRules,id)&&typeof approvedRules[id]==='string'&&approvedRules[id].trim()?'review-required':'missing-oracle',expected:Object.hasOwn(approvedRules,id)?approvedRules[id]:null,executionAuthorized:false}));
}
