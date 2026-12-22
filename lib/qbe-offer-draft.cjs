'use strict';
const {draftQuote}=require('./qbe-product-contract.cjs');
const labels=Object.freeze({el:'Προσχέδιο ελέγχου eShop — ενδεικτική τιμή 99 EUR',en:'Draft eShop audit — indicative price EUR 99',it:'Bozza audit eShop — prezzo indicativo 99 EUR'});
function prepareOffer({language,origin,requestId,scope}={}){
 if(!Object.hasOwn(labels,language)||!['inbound','referral','manual'].includes(origin)||typeof requestId!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(requestId))throw Error('QBE_INVALID_OFFER');
 return {language,origin,requestId,title:labels[language],quote:draftQuote({sku:'ECJA-099',version:1,scope}),state:'draft',sendAllowed:false,paymentAllowed:false};
}
module.exports={prepareOffer};
