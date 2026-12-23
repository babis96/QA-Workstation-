// Read-only DOM selector candidates; presence is not proof of working functionality.
export const adapters={
 generic:{search:'input[type=search],input[name=q],input[name=s]',product:'a[href*="/product/"],a[href*="/products/"]',cart:'a[href*="/cart"]',checkout:'a[href*="/checkout"]',account:'a[href*="/account"]',filters:'select[name*="filter"]'},
 Shopify:{search:'form[action="/search"] input',product:'.product-card a,.product-form',cart:'cart-drawer,cart-items',checkout:'button[name=checkout]',account:'a[href="/account/login"]',filters:'facet-filters-form'},
 WooCommerce:{search:'.woocommerce-product-search input',product:'.woocommerce-loop-product__link,.single-product .product',cart:'.wc-block-cart,.woocommerce-cart-form',checkout:'.wc-block-checkout,.woocommerce-checkout',account:'.woocommerce-MyAccount-navigation',filters:'.woocommerce-widget-layered-nav'},
 Magento:{search:'#search',product:'.product-item-link,.product-info-main',cart:'.minicart-wrapper',checkout:'#checkout',account:'.authorization-link',filters:'.filter-options'},
 PrestaShop:{search:'#search_widget input',product:'.product-miniature,.product-cover',cart:'#_desktop_cart',checkout:'#checkout-payment-step',account:'.user-info',filters:'#search_filters'}
};
export async function observeCapabilities(page,platform){
 const adapter=Object.hasOwn(adapters,platform)?platform:'generic';
 return page.evaluate(({adapter,specific,generic})=>{
  const matches={};
  for(const id of Object.keys(generic)){
   const selector=[specific[id],generic[id]].filter(Boolean).join(',');
   if(document.querySelector(selector))matches[id]=selector;
  }
  return {adapter,capabilities:Object.keys(matches),selectors:matches};
 },{adapter,specific:adapters[adapter],generic:adapters.generic});
}
