// Platform identification only; never infer checkout roles or perform writes.
const signatures={
 woocommerce:['woocommerce','wc-ajax'],
 shopify:['cdn.shopify.com','shopify-section'],
 prestashop:['prestashop','/modules/ps_'],
 magento:['mage/cookies','Magento_Ui']
};
export function detectPlatform(markers){
 if(!Array.isArray(markers)||markers.some(x=>typeof x!=='string')) throw new TypeError('markers must be strings');
 const evidence=Object.entries(signatures).map(([platform,patterns])=>({platform,matches:patterns.filter(p=>markers.some(m=>m.toLowerCase().includes(p.toLowerCase())))})).filter(x=>x.matches.length>=2);
 return {platform:evidence.length===1?evidence[0].platform:'unknown',evidence,ambiguous:evidence.length>1};
}
export async function inspectPlatform(page){
 const markers=await page.locator('script[src],link[href],meta[name="generator"],[class]').evaluateAll(nodes=>nodes.flatMap(n=>[n.getAttribute('src'),n.getAttribute('href'),n.getAttribute('content'),n.getAttribute('class')].filter(Boolean)));
 return detectPlatform(markers);
}
