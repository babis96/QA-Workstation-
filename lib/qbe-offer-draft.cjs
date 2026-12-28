'use strict';
const {draftQuote}=require('./qbe-product-contract.cjs');
const labels=Object.freeze({el:'Προσχέδιο ελέγχου eShop — ενδεικτική τιμή 99 EUR',en:'Draft eShop audit — indicative price EUR 99',it:'Bozza audit eShop — prezzo indicativo 99 EUR'});
const bodies=Object.freeze({
 el:'Έλεγχος ενός eShop, έως 30 URL, 5 προϊόντων και 3 διαδρομών. Αναφορά ευρημάτων με τεκμήρια και ένας επανέλεγχος εντός 30 ημερών. Στόχος παράδοσης 72 ώρες μετά την ολοκλήρωση της εγκεκριμένης εισαγωγής. Δεν περιλαμβάνονται διορθώσεις, πραγματικές πληρωμές, δοκιμές διείσδυσης ή πιστοποίηση συμμόρφωσης. Η τιμή είναι ενδεικτική, εκκρεμεί έγκριση φορολογικών όρων και επιστροφών. Δεν αποτελεί δεσμευτική προσφορά.',
 en:'Audit of one eShop, up to 30 URLs, 5 products and 3 journeys. Evidence-based findings report and one retest within 30 days. Target delivery within 72 hours after authorized onboarding is complete. Fixes, real payments, penetration testing and compliance certification are excluded. Price is indicative, pending tax and refund approval. This is not a binding offer.',
 it:'Audit di un eShop, fino a 30 URL, 5 prodotti e 3 percorsi. Report dei risultati con evidenze e un nuovo test entro 30 giorni. Obiettivo di consegna entro 72 ore dal completamento dell’onboarding autorizzato. Esclusi correzioni, pagamenti reali, penetration test e certificazione di conformità. Prezzo indicativo, in attesa di approvazione fiscale e dei rimborsi. Non è un’offerta vincolante.'
});
function prepareOffer({language,origin,requestId,scope}={}){
 if(!Object.hasOwn(labels,language)||!['inbound','referral','manual'].includes(origin)||typeof requestId!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(requestId))throw Error('QBE_INVALID_OFFER');
 return {language,origin,requestId,title:labels[language],body:bodies[language],quote:draftQuote({sku:'ECJA-099',version:1,scope}),state:'draft',sendAllowed:false,paymentAllowed:false};
}
module.exports={prepareOffer};
