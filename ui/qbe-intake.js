'use strict';
const words={
 el:{displayLanguage:'Γλώσσα οθόνης',title:'Στοιχεία ανάθεσης',intro:'Η αποθήκευση δεν ξεκινά έλεγχο. Κάθε αλλαγή απαιτεί νέα έγκριση.',domain:'Domain',urls:'URLs, ένα ανά γραμμή (έως 30)',skus:'SKU, ένα ανά γραμμή (έως 5)',journeys:'Διαδρομές, ένα ID ανά γραμμή (έως 3)',language:'Γλώσσα ελέγχου',currency:'Νόμισμα',environment:'Περιβάλλον',staging:'Staging',local:'Τοπικό δοκιμαστικό',production:'Παραγωγή',retests:'Επανέλεγχοι',secret:'Αναφορά secret (προαιρετική)',save:'Αποθήκευση προσχεδίου',preview:'Προεπισκόπηση προσφοράς',terms:'Προτεινόμενη τιμή €99. Στόχος παράδοσης 72 ώρες μετά την αποδοχή πλήρων στοιχείων και άδειας. Ένας επανέλεγχος εντός 30 ημερών εφόσον περιλαμβάνεται. Εξαιρούνται πραγματικές πληρωμές και παραγγελίες, penetration testing, πιστοποίηση συμμόρφωσης, διορθώσεις, απεριόριστες αναθεωρήσεις και εγγυήσεις βελτίωσης ή πλήθους ευρημάτων.',noDraft:'Δεν υπάρχει ακόμη προσχέδιο.',proof:'Υπογεγραμμένα αποδεικτικά JSON',accept:'Υποβολή υπογεγραμμένης αποδοχής',saved:'Το προσχέδιο αποθηκεύτηκε.',accepted:'Η αποδοχή καταγράφηκε.',error:'Η ενέργεια απορρίφθηκε',session:'Απαιτείται έγκυρος σύνδεσμος συνεδρίας.',revocation:'Υπογεγραμμένη ανάκληση JSON',revoke:'Υποβολή ανάκλησης',states:{empty:'Κενό',draft:'Προσχέδιο',accepted:'Αποδεκτό',revoked:'Ανακλήθηκε',expired:'Έληξε'}},
 en:{displayLanguage:'Display language',title:'Order scope',intro:'Saving does not start an audit. Every change requires fresh approval.',domain:'Domain',urls:'URLs, one per line (up to 30)',skus:'SKUs, one per line (up to 5)',journeys:'Journeys, one ID per line (up to 3)',language:'Audit language',currency:'Currency',environment:'Environment',staging:'Staging',local:'Local fixture',production:'Production',retests:'Retests',secret:'Secret reference (optional)',save:'Save draft',preview:'Quote preview',terms:'Proposed price €99. Delivery target 72 hours after complete scope and authorization are accepted. One retest within 30 days when included. Real payments and orders, penetration testing, compliance certification, fixes, unlimited revisions and guarantees of uplift or bug count are excluded.',noDraft:'No draft yet.',proof:'Signed evidence JSON',accept:'Submit signed acceptance',saved:'Draft saved.',accepted:'Acceptance recorded.',error:'Action denied',session:'A valid session link is required.',revocation:'Signed revocation JSON',revoke:'Submit revocation',states:{empty:'Empty',draft:'Draft',accepted:'Accepted',revoked:'Revoked',expired:'Expired'}}
};
const el=id=>document.getElementById(id);
let lang='el',draft=null,dirty=false,busy=false,ready=false,state='empty',dueAt=null;
const token=new URLSearchParams(location.hash.slice(1)).get('token')||'';
history.replaceState(null,'',location.pathname);
function translate(){document.documentElement.lang=lang;document.querySelectorAll('[data-text]').forEach(n=>n.textContent=words[lang][n.dataset.text]??preparationWords[lang][n.dataset.text]??n.textContent);render();}
el('displayLanguage').addEventListener('change',()=>{lang=el('displayLanguage').value;translate();});
function message(s){el('message').textContent=s;}
function lock(value){busy=value;for(const field of el('intake').elements)field.disabled=value||!ready;render();}
function render(){
 el('quote').textContent=draft?JSON.stringify({revision:draft.revision,domain:draft.domain,
  urls:draft.urls,skus:draft.skus,journeys:draft.journeys,language:draft.language,
  currency:draft.currency,environment:draft.environment,retests:draft.retests,
  priceCents:draft.quote.priceCents,exclusions:draft.quote.exclusions,digest:draft.digest},null,2):words[lang].noDraft;
 el('prepare').disabled=!ready||busy;
 el('offer').disabled=!ready||busy;
 el('accept').disabled=!ready||busy||!draft||dirty||state!=='draft';
 el('revoke').disabled=!ready||busy||dirty||state!=='accepted';
 el('status').textContent=words[lang].states[state]+(dueAt?' · '+dueAt:'');
}
async function request(path,method='GET',body){
 const res=await fetch(path,{method,headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const data=await res.json();if(!res.ok)throw Error(data.error||res.status);return data;
}
function fill(d){
 if(!d)return;
 for(const k of ['domain','language','currency','environment','retests','secretReference'])el(k).value=d[k]??'';
 for(const k of ['urls','skus','journeys'])el(k).value=d[k].join('\n');
}
const lines=k=>el(k).value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
el('intake').addEventListener('input',()=>{dirty=true;el('preparation').textContent='';el('offerPreview').textContent='';render();});
function formDetails(){
 const details={domain:el('domain').value.trim(),urls:lines('urls'),skus:lines('skus'),journeys:lines('journeys'),
  language:el('language').value,currency:el('currency').value,environment:el('environment').value,retests:Number(el('retests').value)};
 if(el('secretReference').value.trim())details.secretReference=el('secretReference').value.trim();
 return details;
}
const preparationWords={
 el:{pathHelp:'Μπορείς να δώσεις διαδρομές όπως /product/sku αντί για πλήρη URL.',
 offer:'Προεπισκόπηση πρώτης προσφοράς',mobileOffer:'Προσθήκη mobile viewport στην πρόταση',prepare:'Προέλεγχος στοιχείων',ok:'Τα στοιχεία είναι έτοιμα για αποθήκευση. Δεν δόθηκε άδεια εκτέλεσης.',
 required:'Απαιτείται τιμή',invalid:'Μη έγκυρη ή διπλή τιμή',limit:'Υπέρβαση ορίου'},
 en:{pathHelp:'Enter paths such as /product/sku or full URLs.',
 offer:'Preview first-client offer',mobileOffer:'Include mobile viewport in the proposal',prepare:'Check details',ok:'Details are ready to save. Execution is not authorized.',
 required:'Value required',invalid:'Invalid or duplicate value',limit:'Limit exceeded'}
};
function renderPreparation(data){
 const messages={REQUIRED:'required',INVALID_VALUE:'invalid',LIMIT_EXCEEDED:'limit'};
 el('preparation').textContent=data.ready?preparationWords[lang].ok:
  data.issues.map(i=>(words[lang][i.field==='secretReference'?'secret':i.field]||i.field)+
   ' · '+preparationWords[lang][messages[i.code]||'invalid']).join(' | ');
}
async function prepare(){
 return request('/api/intake/prepare','POST',{details:formDetails(),expectedRevision:draft?.revision??0});
}
el('offer').addEventListener('click',async()=>{
 lock(true);
 try{
  const result=await request('/api/offers/first-client','POST',{details:formDetails(),
   expectedRevision:draft?.revision??0,mobile:el('mobileOffer').checked});
  el('offerPreview').textContent=result.offer.title+'\n'+result.offer.description+'\n'+
   JSON.stringify({scope:result.offer.scope,quote:result.offer.quote,terms:result.offer.terms,
    invoice:result.invoice,publicationAllowed:false},null,2);
 }catch(e){message(words[lang].error+' · '+e.message);}
 finally{lock(false);}
});
el('prepare').addEventListener('click',async()=>{
 lock(true);
 try{renderPreparation(await prepare());}
 catch(e){message(words[lang].error+' · '+e.message);}finally{lock(false);}
});
el('intake').addEventListener('submit',async e=>{
 e.preventDefault();lock(true);
 try{
  const prepared=await prepare();renderPreparation(prepared);
  if(!prepared.ready){message(words[lang].error);return;}
  const data=await request('/api/intake','PUT',{details:prepared.details,expectedRevision:draft?.revision??0});
  draft=data.draft;state='draft';dueAt=null;dirty=false;render();message(words[lang].saved);}
 catch(e){message(words[lang].error+' · '+e.message);}finally{lock(false);}
});
el('accept').addEventListener('click',async()=>{
 const file=el('proof').files[0];
 if(!file||file.size>65536||dirty||!draft){message(words[lang].error);return;}
 lock(true);
 try{const proof=JSON.parse(await file.text());const data=await request('/api/intake/accept','POST',proof);
  state='accepted';dueAt=data.event.dueAt;message(words[lang].accepted);el('proof').value='';}
 catch(e){message(words[lang].error+' · '+e.message);}finally{lock(false);}
});
el('revoke').addEventListener('click',async()=>{
 const file=el('revocation').files[0];
 if(!file||file.size>65536||dirty||state!=='accepted'){message(words[lang].error);return;}
 lock(true);
 try{const proof=JSON.parse(await file.text());await request('/api/intake/revoke','POST',proof);
  state='revoked';dueAt=null;el('revocation').value='';message(words[lang].states.revoked);}
 catch(e){message(words[lang].error+' · '+e.message);}finally{lock(false);}
});
translate();render();
lock(true);
if(!/^[a-f0-9]{64}$/.test(token)){message(words[lang].session);}
else request('/api/intake').then(data=>{draft=data.draft;state=data.status;dueAt=data.dueAt;fill(draft);ready=true;lock(false);})
 .catch(e=>{message(words[lang].error+' · '+e.message);});
