import marketplace from '../qbe-marketplace-intake.cjs';
import delivery from '../qbe-delivery.cjs';
export function draftIntakeConfiguration(input,scope,now=Date.now()){
 const review=marketplace.reviewMarketplaceIntake(input,now);
 const scopeDigest=delivery.canonicalScopeDigest(scope);
 if(review.state!=='operator_review_required')return {state:'needs_intake',scopeDigest,review,configuration:null,executionAuthorized:false};
 const businessRules=Object.fromEntries(['taxRule','shippingRule','couponRule','safeStop','testAccountRequired'].map(k=>[k,input[k]]));
 if(input.financialRules)businessRules.financialRules=structuredClone(input.financialRules);
 const configuration={sites:[{baseURL:input.stagingUrl,checkoutScope:{journeys:[{id:'checkout-draft',required:true,sku:input.sku,variant:input.variant,quantity:input.quantity,subtotal:input.expectedSubtotal,currency:input.currency,businessRules,selectors:{}}]}}]};
 return {state:'operator_review_required',scopeDigest,intakeDigest:delivery.canonicalScopeDigest(input),configuration,review,executionAuthorized:false,liveAuthorized:false};
}
