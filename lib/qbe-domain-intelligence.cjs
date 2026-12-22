'use strict';
function normalizeDomain(value){
 const u=new URL(value);
 if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error('QBE_INVALID_DOMAIN');
 return u.hostname.toLowerCase().replace(/\.$/,'');
}
function deduplicateDomains(urls){return [...new Set(urls.map(normalizeDomain))].sort();}
function detectPlatform(html){
 if(typeof html!=='string'||Buffer.byteLength(html)>1048576)throw Error('QBE_PLATFORM_INPUT_LIMIT');
 const signals=[];
 if(/cdn\.shopify\.com|Shopify\.theme\b/i.test(html))signals.push('shopify');
 if(/\/wp-content\/plugins\/woocommerce\//i.test(html))signals.push('woocommerce');
 return {platform:signals.length===1?signals[0]:null,signals,mode:'offline-hint',verified:false};
}
module.exports={normalizeDomain,deduplicateDomains,detectPlatform};
