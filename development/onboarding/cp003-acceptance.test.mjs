import test from 'node:test';
import assert from 'node:assert/strict';
import * as adapters from './platform-adapters.mjs';
test('four platform fixture contracts',()=>{
 for(const [platform,markers] of Object.entries({woocommerce:['woocommerce','wc-ajax'],shopify:['cdn.shopify.com','shopify-section'],prestashop:['prestashop','/modules/ps_'],magento:['mage/cookies','Magento_Ui']})){
 const result=adapters.platformFixtureContract(markers);
 assert.equal(result.platform,platform);
 assert.equal(result.readOnly,true);
 assert.equal(result.requiresReview,false);
 }
});
test('unknown and ambiguous fixtures require review',()=>{
 for(const markers of [[],['woocommerce'],['woocommerce','wc-ajax','cdn.shopify.com','shopify-section']]){
 const result=adapters.platformFixtureContract(markers);
 assert.equal(result.platform,'unknown');
 assert.equal(result.requiresReview,true);
 assert.equal(result.readOnly,true);
 }
});
test('malformed markers rejected',()=>assert.throws(()=>adapters.platformFixtureContract([null]),TypeError));
