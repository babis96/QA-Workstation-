// Read-only DOM selector candidates; presence is not proof of working functionality.
export const adapters={
 generic:{search:'input[type=search],input[name=q],input[name=s]',product:'a[href*="/product/"],a[href*="/products/"]',cart:'a[href*="/cart"]',checkout:'a[href*="/checkout"]',account:'a[href*="/account"]',filters:'select[name*="filter"]'},
 Shopify:{search:'form[action="/search"] input',product:'.product-card a,.product-form',cart:'cart-drawer,cart-items',checkout:'button[name=checkout]',account:'a[href="/account/login"]',filters:'facet-filters-form'},
 WooCommerce:{search:'.woocommerce-product-search input',product:'.woocommerce-loop-product__link,.single-product .product',cart:'.wc-block-cart,.woocommerce-cart-form',checkout:'.wc-block-checkout,.woocommerce-checkout',account:'.woocommerce-MyAccount-navigation',filters:'.woocommerce-widget-layered-nav'},
 Magento:{search:'#search',product:'.product-item-link,.product-info-main',cart:'.minicart-wrapper',checkout:'#checkout',account:'.authorization-link',filters:'.filter-options'},
 PrestaShop:{search:'#search_widget input',product:'.product-miniature,.product-cover',cart:'#_desktop_cart',checkout:'#checkout-payment-step',account:'.user-info',filters:'#search_filters'}
};
export async function observeCapabilities(page,platform,{registry=null,tenantId=null}={}){
 const adapter=Object.hasOwn(adapters,platform)?platform:'generic';
 const selected=registry?registry.resolve(tenantId,adapter):null;
 const observation=await page.evaluate(({adapter,specific,generic})=>{
  const matches={};
  for(const id of Object.keys(generic)){
   const selector=[specific[id],generic[id]].filter(Boolean).join(',');
   if(document.querySelector(selector))matches[id]=selector;
  }
  return {adapter,capabilities:Object.keys(matches),selectors:matches};
 },{adapter,specific:selected?.selectors||adapters[adapter],generic:adapters.generic});
 return selected?{...observation,adapterVersion:selected.version,adapterDigest:selected.digest}:observation;
}

 // Functional controls are separate from discovery candidates (which may be links).
const functionalControls={
 generic:{search:'input[type=search]',filters:'select[name=filter]'},
 Shopify:{search:'form[action="/search"] input',filters:'facet-filters-form select'},
 WooCommerce:{search:'.woocommerce-product-search input',filters:'.woocommerce-widget-layered-nav select'},
 Magento:{search:'#search',filters:'.filter-options select'},
 PrestaShop:{search:'#search_widget input',filters:'#search_filters select'}
};
export function browseSelectors(platform,overrides={}){
 if(!Object.hasOwn(functionalControls,platform)||!overrides||typeof overrides!=='object'||Array.isArray(overrides))throw Error('QBE_INVALID_BROWSE_SELECTORS');
 const result={...functionalControls[platform],results:'[data-qa-results]'};
 for(const [key,value] of Object.entries(overrides)){
 if(!Object.hasOwn(result,key)||typeof value!=='string'||!value.trim()||value.length>300)throw Error('QBE_INVALID_BROWSE_SELECTORS');
 result[key]=value;
 }
 return result;
}

// Offline binding only: discovery never grants execution authority or marks a case passed.
export function bindAdapterCases(requirements, observation) {
 if (!Array.isArray(requirements)||!observation||!Object.hasOwn(adapters,observation.adapter)||!Array.isArray(observation.capabilities)) throw Error('INVALID_ADAPTER_BINDING');
 const seen=new Set();
 return requirements.map(r=>{
  if(!r||typeof r.id!=='string'||!r.id.trim()||seen.has(r.id)||!Object.hasOwn(adapters.generic,r.capability)) throw Error('INVALID_CASE_REQUIREMENT');
  seen.add(r.id);
  const selector=Object.hasOwn(observation.selectors||{},r.capability)?observation.selectors[r.capability]:null;
  const candidate=observation.capabilities.includes(r.capability)&&typeof selector==='string'&&selector.trim().length>0;
  return {id:r.id,capability:r.capability,adapter:observation.adapter,selector:candidate?selector:null,status:candidate?'candidate':'blocked',executionAuthorized:false,reason:candidate?'REVIEW_REQUIRED':'CAPABILITY_UNAVAILABLE'};
 });
}
