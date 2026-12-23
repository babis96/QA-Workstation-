import {inspectPlatform} from './platform-adapters.mjs';
const profiles={
 woocommerce:{cart:['.woocommerce-cart-form'],checkout:['form.checkout'],product:['.product'],search:['.woocommerce-product-search']},
 shopify:{cart:['cart-items'],checkout:['[name="checkout"]'],product:['product-form'],search:['predictive-search']},
 prestashop:{cart:['.cart-grid'],checkout:['#checkout'],product:['#product'],search:['#search_widget']},
 magento:{cart:['.cart-container'],checkout:['#checkout'],product:['.product-info-main'],search:['#search_mini_form']}
};
export async function inspectProfile(page){
 const detected=await inspectPlatform(page);
 const hints=[];
 for(const [role,selectors] of Object.entries(profiles[detected.platform]||{})){
 for(const selector of selectors){
 const count=await page.locator(selector).count();
 if(count) hints.push({role,selector,count,status:'unverified-hint'});
 }
 }
 return {...detected,hints,ready:false,requiresReview:true};
}
