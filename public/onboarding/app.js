const main=document.querySelector('#main'),langButton=document.querySelector('#language'),logout=document.querySelector('#logout');
const words={
 title:['Ένταξη πελάτη','Client onboarding'],intro:['Οργανώστε τον έλεγχο του eShop σας σε ένα ιδιωτικό, καθοδηγούμενο περιβάλλον.','Set up your eShop assessment in a private, guided workspace.'],
 sign:['Πρόσβαση στην πύλη','Access the portal'],email:['Επαγγελματικό email','Business email'],send:['Αποστολή ασφαλούς συνδέσμου','Send secure link'],
 sent:['Αν το email είναι έγκυρο, θα λάβετε σύνδεσμο σύνδεσης. Ελέγξτε και την ανεπιθύμητη αλληλογραφία.','If the address is valid, a sign-in link will arrive. Check your spam folder too.'],
 operator:['Πρόσβαση διαχειριστή','Operator access'],token:['Κωδικός διαχειριστή','Operator token'],login:['Σύνδεση','Sign in'],out:['Αποσύνδεση','Sign out'],
 process:['Η διαδικασία','The process'],p1:['Επιβεβαίωση email','Verify your email'],p2:['Συμπλήρωση πεδίου ελέγχου','Define the assessment scope'],p3:['Έγκριση και επαλήθευση domain','Approve and verify the domain'],p4:['Αυτόματη προετοιμασία ανάθεσης','Automatic intake preparation'],
 privacy:['Τα στοιχεία τηρούνται σε ιδιωτικό χώρο. Μην εισάγετε κωδικούς, στοιχεία καρτών ή δεδομένα πραγματικών πελατών.','Your information stays in private storage. Do not enter passwords, card details or real customer data.'],
 dash:['Οι αναθέσεις σας','Your applications'],all:['Αναθέσεις πελατών','Client applications'],new:['Νέα ανάθεση','New application'],empty:['Δεν υπάρχουν ακόμη αναθέσεις.','There are no applications yet.'],open:['Άνοιγμα','Open'],back:['Πίσω','Back'],home:['Στις αναθέσεις','Applications'],
 business:['Εμπορικοί κανόνες','Business rules'],until:['Λήξη άδειας (UTC)','Permission expiry (UTC)'],
 taxMode:['Τρόπος ΦΠΑ','Tax mode'],taxBps:['Συντελεστής ΦΠΑ (%)','Tax rate (%)'],taxShipping:['ΦΠΑ στα μεταφορικά','Tax on shipping'],
 freeShippingEnabled:['Υπάρχει δωρεάν αποστολή πάνω από όριο','Free shipping threshold available'],shippingEnabled:['Υπάρχουν μεταφορικά','Shipping enabled'],shippingMinor:['Κόστος μεταφορικών (EUR)','Shipping cost (EUR)'],
 freeShippingThresholdMinor:['Όριο δωρεάν αποστολής (EUR)','Free shipping threshold (EUR)'],
 thresholdBasis:['Βάση ορίου αποστολής','Shipping threshold basis'],couponsEnabled:['Υπάρχουν κουπόνια','Coupons enabled'],
 couponOrder:['Σειρά εφαρμογής κουπονιού','Coupon order'],rounding:['Στρογγυλοποίηση','Rounding'],
 inclusive:['Με ΦΠΑ','Tax inclusive'],exclusive:['Χωρίς ΦΠΑ','Tax exclusive'],noneTax:['Χωρίς φόρο','No tax'],
 yes:['Ναι','Yes'],no:['Όχι','No'],choose:['Επιλέξτε','Select'],
 beforeDiscount:['Πριν την έκπτωση','Before discount'],afterDiscount:['Μετά την έκπτωση','After discount'],
 beforeTax:['Πριν τον φόρο','Before tax'],afterTax:['Μετά τον φόρο','After tax'],
 halfUp:['Half up','Half up'],halfEven:['Half even','Half even'],
 colleague:['Ερώτηση σε συνεργάτη','Ask a colleague'],question:['Ερώτηση','Question'],colEmail:['Email συνεργάτη','Colleague email'],
 invite:['Αποστολή ασφαλούς ερωτήματος','Send scoped question'],invited:['Το αίτημα μπήκε στην ουρά αποστολής. Ανανεώστε το προσχέδιο όταν απαντήσει ο συνεργάτης.','The invitation is queued. Reload the draft after your colleague answers.'],
 answer:['Αποθήκευση απάντησης','Save answer'],answered:['Η απάντηση καταγράφηκε. Μπορείτε να κλείσετε τη σελίδα.','Your answer was recorded. You can close this page.'],
 INCOMPLETE_BUSINESS_RULES:['Συμπληρώστε τους σχετικούς εμπορικούς κανόνες.','Complete the applicable business rules.'],
 INVALID_BUSINESS_RULES:['Ελέγξτε τις τιμές των εμπορικών κανόνων.','Check the business rule values.'],
 INVALID_PERMISSION_EXPIRY:['Ορίστε μελλοντική λήξη άδειας εντός 30 ημερών.','Set a future permission expiry within 30 days.'],
 expired:['Η άδεια έληξε','Permission expired'],contact:['Επικοινωνία','Contact'],scope:['Πεδίο ελέγχου','Scope'],access:['Πρόσβαση','Access'],review:['Έγκριση','Approval'],
 company:['Επωνυμία οργανισμού','Organization name'],person:['Ονοματεπώνυμο υπευθύνου','Contact name'],role:['Ιδιότητα υπευθύνου','Contact role'],
 tz:['Ζώνη ώρας (IANA)','Time zone (IANA)'],reportLang:['Γλώσσα αναφοράς','Report language'],
 domain:['HTTPS origin του ιδιωτικού staging','Private staging HTTPS origin'],domainHint:['Π.χ. https://staging.example.org. Χρειάζεται δυνατότητα προσθήκης DNS TXT.','For example https://staging.example.org. DNS TXT access is needed.'],
 extraPaths:['Επιπλέον διαδρομές (μία ανά γραμμή)','Additional paths (one per line)'],extraSkus:['Επιπλέον SKU (ένα ανά γραμμή)','Additional SKUs (one per line)'],
 journeys:['Διαδρομές checkout','Checkout journeys'],journey:['Διαδρομή','Journey'],add:['Προσθήκη διαδρομής','Add journey'],remove:['Αφαίρεση','Remove'],
 jid:['Αναγνωριστικό (πεζά, αριθμοί, - ή _)','ID (lowercase, numbers, - or _)'],path:['Διαδρομή URL','URL path'],sku:['SKU προϊόντος','Product SKU'],variant:['Παραλλαγή','Variant'],qty:['Ποσότητα','Quantity'],subtotal:['Υποσύνολο σε EUR','Subtotal in EUR'],
 retest:['Επανέλεγχος','Retest'],none:['Χωρίς επανέλεγχο','No retest'],one:['Ένας επανέλεγχος εντός 30 ημερών','One retest within 30 days'],
 method:['Τρόπος πρόσβασης','Access method'],public:['Staging χωρίς σύνδεση','Staging without sign-in'],account:['Δοκιμαστικός λογαριασμός','Test account'],
 secret:['Αναφορά μυστικού','Secret reference'],secretHint:['Μόνο αναγνωριστικό όπως secret:shop-test. Τα διαπιστευτήρια παρέχονται από ασφαλές κανάλι.','Identifier only, such as secret:shop-test. Credentials are provisioned through a secure channel.'],
 proposal:['Προτεινόμενη προσφορά 99 EUR · Chromium desktop · στόχος 72 ώρες μετά την πλήρη εγκεκριμένη εισαγωγή. Τιμή, φόροι και επιστροφές εκκρεμούν έγκριση.','Proposed offer 99 EUR · Chromium desktop · target 72 hours after complete authorized intake. Price, tax and refunds await approval.'],
 retention:['Τα τεκμήρια ελέγχου έχουν προεπιλεγμένη διατήρηση 14 ημερών. Μετά την αρχειοθέτηση, τα στοιχεία ένταξης διαγράφονται σε 30 ημέρες.','Assessment evidence defaults to 14 days of retention. Archived onboarding records are deleted after 30 days.'],
 exclusions:['Η πρόταση καλύπτει έως 30 URL, 5 SKU και μία διαδρομή σε ένα staging. Εξαιρούνται πραγματικές παραγγελίες και πληρωμές, δοκιμές διείσδυσης, διορθώσεις και πιστοποίηση συμμόρφωσης. Η τιμή και οι εμπορικοί όροι δεν ενεργοποιούνται από αυτή τη διαδικασία.','The proposal covers up to 30 URLs, 5 SKUs and one journey on one staging environment. Real orders and payments, penetration testing, fixes and compliance certification are excluded. This process does not activate pricing or commercial terms.'],
 authority:['Έχω εξουσιοδότηση να εγκρίνω τον έλεγχο για τον οργανισμό.','I am authorized to approve the assessment for this organization.'],
 private:['Το περιβάλλον είναι ιδιωτικό staging και δεν περιέχει πραγματικά δεδομένα πελατών.','The environment is private staging and contains no real customer data.'],
 agree:['Εγκρίνω το παραπάνω πεδίο και τις εξαιρέσεις.','I approve the scope and exclusions above.'],
 next:['Συνέχεια','Continue'],save:['Αποθήκευση προσχεδίου','Save draft'],submit:['Υποβολή και έγκριση','Submit and approve'],
 status:['Κατάσταση ανάθεσης','Application status'],draft:['Προσχέδιο','Draft'],awaiting_dns:['Αναμονή DNS','Awaiting DNS'],intake_export_pending:['Προετοιμασία τεκμηρίων','Preparing evidence'],intake_complete:['Η ένταξη ολοκληρώθηκε','Intake complete'],export_pending:['Προετοιμασία ρυθμίσεων','Preparing configuration'],ready_for_configuration:['Οι ρυθμίσεις είναι έτοιμες','Configuration prepared'],certified:['Πιστοποιημένο scope','Scope certified'],
 dnsHelp:['Προσθέστε την παρακάτω εγγραφή TXT στο DNS του staging. Η πύλη ελέγχει αυτόματα την εγγραφή. Αν λήξει, θα εμφανιστεί νέα τιμή.','Add the following TXT record to your staging DNS. The portal checks it automatically. An expired challenge receives a new value.'],
 dnsCheck:['Έλεγχος DNS τώρα','Check DNS now'],edit:['Επανέναρξη προσχεδίου','Reopen draft'],
 complete:['Η ιδιωτική ανάθεση έχει καταγραφεί. Η εκτέλεση και η ανεξάρτητη πιστοποίηση απαιτούν τις αντίστοιχες πύλες.','The private intake has been recorded. Execution and independent certification remain subject to their respective gates.'],
 config:['Τεχνική αντιστοίχιση selectors','Technical selector mapping'],configHelp:['Συμπληρώστε τους πραγματικούς selectors του εγκεκριμένου staging. Η αντιστοίχιση χρειάζεται τεχνική επαλήθευση.','Enter the actual selectors for the approved staging site. The mapping requires technical verification.'],
 selectorsReviewed:['Επαλήθευσα τους selectors έναντι του εγκεκριμένου staging.','I reviewed the selectors against the approved staging site.'],
 businessReviewed:['Εξέτασα τους εμπορικούς κανόνες και τα αναμενόμενα αποτελέσματα.','I reviewed the business rules and expected results.'],
 approve:['Έγκριση και εξαγωγή ρυθμίσεων','Approve and export configuration'],proof:['Λήψη αιτήματος πιστοποίησης','Download certification request'],certify:['Επαλήθευση υπογεγραμμένου τεκμηρίου','Verify signed evidence'],proofFile:['Υπογεγραμμένο τεκμήριο JSON','Signed evidence JSON'],
 revoked:['Η άδεια ανακλήθηκε','Permission revoked'],revoke:['Ανάκληση άδειας','Revoke permission'],
 revokeConfirm:['Η άδεια θα ανακληθεί αμέσως. Συνέχεια;','Permission will be revoked immediately. Continue?'],
 archive:['Αρχειοθέτηση','Archive'],archived:['Αρχειοθετημένη','Archived'],archiveConfirm:['Η ανάθεση και τα ιδιωτικά αρχεία της θα διαγραφούν μετά από 30 ημέρες. Συνέχεια;','This application and its private files will be deleted after 30 days. Continue?'],
 retryMail:['Επανάληψη αποτυχημένων email','Retry failed email'],history:['Ιστορικό ενεργειών','Activity history'],health:['Κατάσταση υπηρεσίας','Service health'],refresh:['Ανανέωση','Refresh'],confirm:['Η επανέναρξη ακυρώνει τις τρέχουσες εγκρίσεις. Συνέχεια;','Reopening invalidates current approvals. Continue?'],
 loading:['Φόρτωση…','Loading…'],saved:['Το προσχέδιο αποθηκεύτηκε.','Draft saved.'],error:['Η ενέργεια δεν ολοκληρώθηκε','The action could not be completed'],
 FIRST_CLIENT_SCOPE_UNSUPPORTED:['Η πρώτη πρόταση απαιτεί μία διαδρομή και έναν επανέλεγχο.','The first proposal requires one journey and one retest.'],
 REQUIRED_FIELDS:['Συμπληρώστε όλα τα απαιτούμενα πεδία και τις εγκρίσεις.','Complete all required fields and approvals.'],
 INVALID_DOMAIN:['Ελέγξτε το HTTPS origin του staging.','Check the staging HTTPS origin.'],INVALID_SCOPE:['Ελέγξτε τις διαδρομές και τα SKU.','Check paths and SKUs.'],
 INVALID_JOURNEY:['Ελέγξτε τα στοιχεία checkout και ότι κάθε διαδρομή και SKU περιλαμβάνονται στο πεδίο.','Check checkout details and their scope paths and SKUs.'],
 INVALID_TIMEZONE:['Ελέγξτε τη ζώνη ώρας.','Check the time zone.'],SECRET_REFERENCE_REQUIRED:['Απαιτείται αναφορά μυστικού, χωρίς κωδικό.','A secret reference is required, without a password.'],
 VERSION_CONFLICT:['Η ανάθεση άλλαξε. Ανανεώστε τη σελίδα.','The application changed. Refresh the page.'],
 LINK_INVALID:['Ο σύνδεσμος έληξε ή έχει ήδη χρησιμοποιηθεί. Ζητήστε νέο.','The link expired or was already used. Request a new one.'],
 DOMAIN_DNS_CHALLENGE_MISSING:['Η εγγραφή TXT δεν βρέθηκε ακόμη.','The TXT record is not visible yet.'],
 DOMAIN_DNS_UNAVAILABLE:['Η υπηρεσία DNS δεν απάντησε. Δοκιμάστε αργότερα.','DNS did not respond. Try again later.'],
 SELECTORS_REQUIRED:['Συμπληρώστε όλους τους selectors για κάθε διαδρομή.','Complete all selectors for every journey.'],
 RATE_LIMIT:['Περιμένετε λίγο πριν δοκιμάσετε ξανά.','Please wait before trying again.'],
 MAIL_UNAVAILABLE:['Η αποστολή email δεν είναι διαθέσιμη.','Email delivery is unavailable.'],
 UNAUTHORIZED:['Απαιτείται σύνδεση.','Sign-in is required.']
};
let language=localStorage.getItem('qa-language')==='en'?'en':'el',actor=null,meta=null,current=null,mode='login',step=0,data=null,extraPaths='',extraSkus='',dirty=false,notice='',timer=null,selectorText='';
const t=k=>words[k]?.[language==='el'?0:1]||k;
function el(tag,props={},...children){
 const e=document.createElement(tag);
 for(const [k,v] of Object.entries(props)){
  if(k.startsWith('on'))e.addEventListener(k.slice(2),v);
  else if(k==='class')e.className=v;
  else if(k in e)e[k]=v;
  else e.setAttribute(k,v);
 }
 for(const c of children.flat(Infinity))if(c!==null&&c!==undefined)e.append(c instanceof Node?c:document.createTextNode(String(c)));
 return e;
}
const button=(label,fn,cls='',type='button')=>el('button',{type,class:cls,onclick:fn},label);
const p=(s,cls='')=>el('p',{class:cls},s);
const card=(...c)=>el('section',{class:'card'},...c);
const actions=(...c)=>el('div',{class:'actions'},...c);
const badge=s=>el('span',{class:'badge'},t(s));
function header(){
 document.documentElement.lang=language;langButton.textContent=language==='el'?'EN':'ΕΛ';
 logout.hidden=!actor;logout.textContent=t('out');
}
function show(...nodes){
 header();main.replaceChildren(...nodes);
 if(notice){const n=el('div',{class:'notice '+(notice.startsWith('!')?'error':'')},notice.replace(/^!/,''));main.prepend(n);notice='';}
}
async function api(url,body){
 const r=await fetch(url,body===undefined?{credentials:'same-origin'}:{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 const v=await r.json();if(!r.ok)throw Error(v.error||'REQUEST_FAILED');return v;
}
function guard(fn){return async ev=>{if(ev)ev.preventDefault();try{await fn(ev);}catch(e){
 notice='!'+t('error')+' · '+(words[e.message]?t(e.message):e.message);
 const old=main.querySelector('.notice.error');if(old)old.remove();
 main.prepend(el('div',{class:'notice error',role:'alert'},notice.slice(1)));notice='';
 }};}
function field(label,value,set,{type='text',required=false,placeholder='',hint='',maxLength=160,min,max,step}={}){
 const input=el('input',{type,value:value??'',required,placeholder,maxLength,...(min!==undefined?{min}:{}),...(max!==undefined?{max}:{}),...(step!==undefined?{step}:{}),
  oninput:e=>{set(type==='number'?Number(e.target.value):e.target.value);dirty=true;}});
 return el('label',{class:'field'},el('span',{},t(label)),input,hint?el('small',{},t(hint)):null);
}
function area(label,value,set,hint=''){
 return el('label',{class:'field'},el('span',{},t(label)),el('textarea',{value,oninput:e=>{set(e.target.value);dirty=true;}}),hint?el('small',{},t(hint)):null);
}
function select(label,value,opts,set){
 const s=el('select',{'aria-label':t(label),onchange:e=>{set(e.target.value);dirty=true;}},opts.map(([v,k])=>el('option',{value:String(v),selected:String(value)===String(v)},t(k))));
 return el('label',{class:'field'},el('span',{},t(label)),s);
}
function check(label,key){
 return el('label',{class:'check'},el('input',{type:'checkbox',required:true,checked:!!data[key],onchange:e=>{data[key]=e.target.checked;dirty=true;}}),t(label));
}
function intro(){return el('div',{},el('div',{class:'eyebrow'},'QA Workstation / Client Portal'),el('h1',{},t('title')),p(t('intro'),'muted'));}
function loginView(sent=false){
 mode='login';current=null;dirty=false;stopPoll();
 const emailInput=el('input',{type:'email',required:true,autocomplete:'email',maxLength:254});
 const form=el('form',{onsubmit:guard(async()=>{await api('/api/login',{email:emailInput.value});loginView(true);})},
  el('label',{class:'field'},el('span',{},t('email')),emailInput),actions(el('button',{type:'submit'},t('send'))));
 const opInput=el('input',{type:'password',required:true,autocomplete:'current-password'});
 const op=el('details',{},el('summary',{},t('operator')),el('form',{onsubmit:guard(async()=>{
  await api('/api/operator/login',{token:opInput.value});await refreshMe();await dashboard();
 })},el('label',{class:'field'},el('span',{},t('token')),opInput),actions(el('button',{type:'submit'},t('login')))));
 show(intro(),el('div',{class:'layout'},card(el('h2',{},t('sign')),sent?el('div',{class:'notice'},t('sent')):null,form,el('hr'),op),
  el('aside',{class:'card aside'},el('h3',{},t('process')),el('ul',{},['p1','p2','p3','p4'].map(k=>el('li',{},t(k)))),p(t('privacy'),'muted'))));
}
async function refreshMe(){actor=(await api('/api/me')).actor;}
async function dashboard(){
 stopPoll();mode='dashboard';current=null;dirty=false;
 const list=(await api('/api/apps')).apps;
 const content=card(el('div',{class:'row'},el('h2',{},t(actor.role==='operator'?'all':'dash')),
  actor.role==='client'?button(t('new'),guard(async()=>{const r=await api('/api/apps',{});edit(r.app);})):null));
 if(!list.length)content.append(p(t('empty'),'muted'));
 for(const a of list)content.append(el('div',{class:'item row'},el('div',{},el('strong',{},a.company||a.id),p(a.id,'mono muted'),badge(a.state)),
  button(t('open'),guard(()=>openApp(a.id)),'secondary')));
 const side=el('aside',{class:'card aside'},el('h3',{},t('process')),el('ul',{},['p1','p2','p3','p4'].map(k=>el('li',{},t(k)))),p(t('privacy'),'muted'));
 if(actor.role==='operator'){
  const h=await api('/api/health');side.append(el('hr'),el('h3',{},t('health')),
   el('pre',{},JSON.stringify(h,null,2)),
   button(t('retryMail'),guard(async()=>{await api('/api/mail/retry',{});await dashboard();}),'secondary'));
 }
 show(intro(),el('div',{class:'layout'},content,side));
}
function stopPoll(){if(timer){clearInterval(timer);timer=null;}}
async function openApp(id){
 const a=(await api('/api/apps/'+id)).app;
 if(a.state==='draft'&&actor.role==='client')edit(a);else statusView(a);
}
function edit(a){
 stopPoll();current=a;mode='edit';step=0;
 const d=a.data||{};
 data={company:d.company||'',contact:d.contact||'',role:d.role||'',domain:d.domain||'',paths:d.paths||[],skus:d.skus||[],
  journeys:structuredClone(d.journeys?.length?d.journeys:[{id:'guest-checkout',path:'',sku:'',variant:'',quantity:1,subtotal:''}]),
  language:d.language||language,retests:d.retests??1,rules:{...(d.rules||{})},
  permissionUntil:d.permissionUntil||new Date(Date.now()+7*86400000).toISOString().slice(0,10),timezone:d.timezone||Intl.DateTimeFormat().resolvedOptions().timeZone,
  access:d.access||'public-staging',secretReference:d.secretReference||'',authority:false,privateStaging:false,scopeAndExclusions:false};
 extraPaths=(d.paths||[]).filter(x=>!data.journeys.some(j=>j.path===x)).join('\n');
 extraSkus=(d.skus||[]).filter(x=>!data.journeys.some(j=>j.sku===x)).join('\n');
 dirty=false;editView();
}
function assemble(){
 const lines=s=>s.split('\n').map(x=>x.trim()).filter(Boolean);
 data.paths=[...new Set([...data.journeys.map(j=>j.path.trim()).filter(Boolean),...lines(extraPaths)])];
 data.skus=[...new Set([...data.journeys.map(j=>j.sku.trim()).filter(Boolean),...lines(extraSkus)])];
 return data;
}
async function saveDraft(){
 const r=await api('/api/apps/'+current.id+'/save',{version:current.version,data:assemble()});
 current=r.app;dirty=false;
}
const ruleOptions={
 taxMode:[['inclusive','inclusive'],['exclusive','exclusive'],['none','noneTax']],
 taxShipping:[[true,'yes'],[false,'no']],freeShippingEnabled:[[true,'yes'],[false,'no']],shippingEnabled:[[true,'yes'],[false,'no']],
 thresholdBasis:[['before-discount','beforeDiscount'],['after-discount','afterDiscount']],
 couponsEnabled:[[true,'yes'],[false,'no']],couponOrder:[['before-tax','beforeTax'],['after-tax','afterTax']],
 rounding:[['half-up','halfUp'],['half-even','halfEven']]
};
function activeRules(r){
 return ['taxMode',...(r.taxMode&&r.taxMode!=='none'?['taxBps','taxShipping']:[]),'shippingEnabled',
  ...(r.shippingEnabled===true?['shippingMinor','freeShippingEnabled']:[]),
  ...(r.shippingEnabled===true&&r.freeShippingEnabled===true?['freeShippingThresholdMinor','thresholdBasis']:[]),
  'couponsEnabled',...(r.couponsEnabled===true?['couponOrder']:[]),'rounding'];
}
function ruleControl(k,values,changed=()=>{}){
 if(ruleOptions[k]){
  const opts=ruleOptions[k],s=el('select',{'aria-label':t(k),required:true,onchange:e=>{
   const hit=opts.find(([v])=>String(v)===e.target.value);
   if(hit)values[k]=hit[0];else delete values[k];
   if(k==='taxMode'&&values[k]==='none'){delete values.taxBps;delete values.taxShipping;}
   if(k==='shippingEnabled'&&values[k]===false)for(const x of ['shippingMinor','freeShippingEnabled','freeShippingThresholdMinor','thresholdBasis'])delete values[x];
   if(k==='freeShippingEnabled'&&values[k]===false)for(const x of ['freeShippingThresholdMinor','thresholdBasis'])delete values[x];
   if(k==='couponsEnabled'&&values[k]===false)delete values.couponOrder;
   dirty=true;changed();
  }},el('option',{value:'',selected:values[k]===undefined},t('choose')),
   opts.map(([v,label])=>el('option',{value:String(v),selected:values[k]===v},t(label))));
  return el('label',{class:'field'},el('span',{},t(k)),s);
 }
 const input=el('input',{type:'number',required:true,min:0,max:k==='taxBps'?100:1000000,step:'0.01',
  value:values[k]===undefined?'':values[k]/100,oninput:e=>{
   if(e.target.value==='')delete values[k];else values[k]=Math.round(Number(e.target.value)*100);
   dirty=true;
  }});
 return el('label',{class:'field'},el('span',{},t(k)),input);
}
async function openColleague(){
 mode='colleague';const q=await api('/api/colleague'),values={};
 function render(){
  const form=el('form',{onsubmit:guard(async()=>{
   await api('/api/colleague',{value:values[q.field]});actor=null;dirty=false;notice=t('answered');loginView();
  })},ruleControl(q.field,values,render),actions(el('button',{type:'submit'},t('answer'))));
  show(intro(),card(el('h2',{},t('colleague')),p(q.company+' · '+q.domain,'muted'),form));
 }
 render();
}
function colleagueView(){openColleague().catch(e=>{notice='!'+e.message;loginView();});}
function editView(){
 mode='edit';
 const steps=['contact','scope','business','access','review'];
 const stepsEl=el('div',{class:'stepper'},steps.map((s,i)=>el('div',{class:'step '+(i===step?'active':i<step?'done':'')},(i+1)+' · '+t(s))));
 const form=el('form');
 const bind=(k)=>v=>{data[k]=v;};
 if(step===0){
  form.append(field('company',data.company,bind('company'),{required:true}),field('person',data.contact,bind('contact'),{required:true}),
   field('role',data.role,bind('role'),{required:true}),field('tz',data.timezone,bind('timezone'),{required:true}),
   select('reportLang',data.language,[['el','Ελληνικά'],['en','English']],bind('language')),
   p(actor.subject,'mono muted'));
 }else if(step===1){
  form.append(field('domain',data.domain,bind('domain'),{type:'url',required:true,hint:'domainHint'}),el('h3',{},t('journeys')));
  data.journeys.forEach((j,i)=>{
   const set=k=>v=>{j[k]=v;};
   const box=el('div',{class:'item'},el('h3',{},t('journey')+' '+(i+1)),
    field('jid',j.id,set('id'),{required:true,maxLength:64}),field('path',j.path,set('path'),{required:true,placeholder:'/products/example',maxLength:300}),
    el('div',{class:'grid'},field('sku',j.sku,set('sku'),{required:true,maxLength:64}),field('variant',j.variant,set('variant'),{required:true,maxLength:80}),
     field('qty',j.quantity,set('quantity'),{type:'number',required:true,min:1,max:100}),field('subtotal',j.subtotal,set('subtotal'),{required:true,placeholder:'24.00',maxLength:20})));
   if(data.journeys.length>1)box.append(button(t('remove'),()=>{data.journeys.splice(i,1);dirty=true;editView();},'secondary'));
   form.append(box);
  });
  
  form.append(el('hr'),area('extraPaths',extraPaths,v=>{extraPaths=v;}),area('extraSkus',extraSkus,v=>{extraSkus=v;}),
   select('retest',data.retests,[[1,'one']],v=>{data.retests=Number(v);}));
 }else if(step===2){
  for(const k of activeRules(data.rules))form.append(ruleControl(k,data.rules,()=>editView()));
  const fieldChoice=el('select',{'aria-label':t('question')},meta.ruleFields.map(k=>el('option',{value:k},t(k))));
  const address=el('input',{type:'email',placeholder:'name@example.org'});
  form.append(el('hr'),el('h3',{},t('colleague')),
   el('label',{class:'field'},el('span',{},t('question')),fieldChoice),
   el('label',{class:'field'},el('span',{},t('colEmail')),address),
   button(t('invite'),guard(async()=>{
    if(!address.reportValidity())return;
    if(!window.confirm(t('colleague')+' · '+t(fieldChoice.value)+' · '+address.value))return;
    await saveDraft();await api('/api/apps/'+current.id+'/invite',{version:current.version,field:fieldChoice.value,email:address.value});
    notice=t('invited');editView();
   }),'secondary'));
 }else if(step===3){
  form.append(field('until',data.permissionUntil,bind('permissionUntil'),{type:'date',required:true,
   min:new Date().toISOString().slice(0,10),max:new Date(Date.now()+30*86400000).toISOString().slice(0,10)}),select('method',data.access,[['public-staging','public'],['test-account','account']],v=>{data.access=v;editView();}));
  if(data.access==='test-account')form.append(field('secret',data.secretReference,bind('secretReference'),{required:true,hint:'secretHint',maxLength:72}));
  else form.append(p(t('privacy'),'muted'));
 }else{
  assemble();
  form.append(el('h3',{},data.company),el('dl',{},el('dt',{},t('person')),el('dd',{},data.contact),
   el('dt',{},t('domain')),el('dd',{},data.domain),el('dt',{},t('reportLang')),el('dd',{},data.language),
   el('dt',{},t('retest')),el('dd',{},t(data.retests?'one':'none'))),
   el('pre',{},JSON.stringify({paths:data.paths,skus:data.skus,journeys:data.journeys,rules:data.rules,permissionUntil:data.permissionUntil,access:data.access,secretReference:data.secretReference||null},null,2)),p(t('proposal'),'notice'),p(t('exclusions'),'muted'),p(t('retention'),'muted'),
   check('authority','authority'),check('private','privateStaging'),check('agree','scopeAndExclusions'));
 }
 form.addEventListener('submit',guard(async()=>{
  await saveDraft();
  if(step<4){step++;editView();}
  else{const r=await api('/api/apps/'+current.id+'/submit',{version:current.version});statusView(r.app);}
 }));
 const save=button(t('save'),guard(async()=>{await saveDraft();notice=t('saved');editView();}),'secondary');
 const prev=button(t('back'),guard(async()=>{await saveDraft();if(step>0){step--;editView();}else await dashboard();}),'secondary');
 form.append(actions(prev,save,el('button',{type:'submit'},t(step===4?'submit':'next'))));
 show(intro(),card(stepsEl,el('h2',{},t(steps[step])),form));
}
function statusView(a){
 stopPoll();mode='status';current=a;dirty=false;
 const box=card(el('div',{class:'row'},el('h2',{},t('status')),badge(a.state)),p(a.id,'mono muted'),
  el('dl',{},el('dt',{},t('company')),el('dd',{},a.data?.company||'—'),el('dt',{},t('domain')),el('dd',{},a.data?.domain||'—')));
 const act=async(action,more={})=>{
  const r=await api('/api/apps/'+a.id+'/'+action,{version:a.version,...more});if(r.app.state==='draft'&&actor.role==='client')edit(r.app);else statusView(r.app);
 };
 if(actor.role==='operator')box.append(el('details',{},el('summary',{},t('scope')),el('pre',{},JSON.stringify(a.data,null,2))));
 if(a.state==='awaiting_dns'&&a.challenge){
  box.append(p(t('dnsHelp')),el('pre',{},a.challenge.name+'\nTXT\n'+a.challenge.value),
   button(t('dnsCheck'),guard(()=>act('dns')),'secondary'));
 }
 if(['intake_complete','ready_for_configuration','certified'].includes(a.state))box.append(el('div',{class:'notice'},t('complete')));
 if(actor.role==='operator'&&a.state==='intake_complete'){
  const template=Object.fromEntries(a.data.journeys.map(j=>[j.id,Object.fromEntries(meta.selectors.map(k=>[k,'']))]));
  if(!selectorText)selectorText=JSON.stringify(template,null,2);
  const selectorReview=el('input',{type:'checkbox'}),businessReview=el('input',{type:'checkbox'});
  const input=el('textarea',{class:'mono',value:selectorText,rows:18,oninput:e=>{selectorText=e.target.value;dirty=true;}});
  box.append(el('hr'),el('h3',{},t('config')),p(t('configHelp'),'muted'),input,
   el('label',{class:'check'},selectorReview,t('selectorsReviewed')),
   el('label',{class:'check'},businessReview,t('businessReviewed')),
   actions(button(t('approve'),guard(async()=>{let selectors;try{selectors=JSON.parse(input.value);}catch{throw Error('INVALID_JSON');}
    if(!selectorReview.checked||!businessReview.checked)throw Error('TECHNICAL_REVIEW_REQUIRED');
    await act('approve',{selectors,review:{selectorsReviewed:true,businessReviewed:true}});selectorText='';}))));
 }
 if(actor.role==='operator'&&a.state==='ready_for_configuration'){
  const download=button(t('proof'),guard(async()=>{
   const v=await api('/api/apps/'+a.id+'/proof-request');
   const url=URL.createObjectURL(new Blob([JSON.stringify(v,null,2)],{type:'application/json'}));
   const link=el('a',{href:url,download:a.id+'-proof-request.json'});link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }),'secondary');
  const file=el('input',{type:'file',accept:'application/json,.json'});
  box.append(el('hr'),download,el('label',{class:'field'},el('span',{},t('proofFile')),file),
   actions(button(t('certify'),guard(async()=>{if(!file.files[0]||file.files[0].size>65536)throw Error('INVALID_JSON');
    let representative;try{representative=JSON.parse(await file.files[0].text());}catch{throw Error('INVALID_JSON');}
    await act('certify',{representative});}))));
  box.append(button(t('dnsCheck'),guard(()=>act('dns')),'secondary'));
 }
 const buttons=[button(t('home'),guard(async()=>{selectorText='';await dashboard();}),'secondary'),
  button(t('refresh'),guard(()=>openApp(a.id)),'secondary')];
 if((actor.role==='operator'&&a.state!=='draft'&&a.state!=='archived')||['awaiting_dns','intake_complete','expired','revoked'].includes(a.state)){
  buttons.push(button(t('edit'),guard(async()=>{if(window.confirm(t('confirm'))){await act('reopen');selectorText='';}}),'danger'));
 }
 if(['awaiting_dns','intake_export_pending','intake_complete','export_pending','ready_for_configuration','certified'].includes(a.state))
  buttons.push(button(t('revoke'),guard(async()=>{if(window.confirm(t('revokeConfirm')))await act('revoke');}),'danger'));
 if(actor.role==='operator'&&a.state!=='archived')buttons.push(button(t('archive'),guard(async()=>{
  if(window.confirm(t('archiveConfirm')))await act('archive');
 }),'danger'));
 if(a.state==='archived'&&a.purgeAt)box.append(p(new Date(a.purgeAt).toLocaleDateString(language),'muted'));
 const activity=el('details',{},el('summary',{},t('history')));
 box.append(activity,actions(buttons));show(intro(),box);
 activity.addEventListener('toggle',async()=>{
  if(!activity.open||activity.dataset.loaded)return;
  try{const r=await api('/api/apps/'+a.id+'/events');
   activity.append(el('pre',{},r.events.map(e=>new Date(e.at).toLocaleString(language)+' · '+e.kind).join('\n')));
   activity.dataset.loaded='1';
  }catch{}
 });
 if(['awaiting_dns','intake_export_pending','export_pending'].includes(a.state)){
  timer=setInterval(()=>{if(mode==='status'&&!dirty)openApp(a.id).catch(()=>{});},20000);
 }
}
langButton.addEventListener('click',()=>{
 language=language==='el'?'en':'el';localStorage.setItem('qa-language',language);
 if(mode==='colleague')colleagueView();else if(mode==='login')loginView();else if(mode==='edit')editView();else if(mode==='status')statusView(current);else dashboard().catch(()=>loginView());
});
logout.addEventListener('click',guard(async()=>{await api('/api/logout',{});actor=null;selectorText='';loginView();}));
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
async function init(){
 show(p(t('loading')));
 meta=await api('/api/meta');
 const fragment=new URLSearchParams(location.hash.slice(1)),token=fragment.get('verify');
 if(token){
  history.replaceState(null,'',location.pathname);
  try{await api('/api/verify',{token});}catch(e){loginView();notice='!'+t(e.message);loginView();return;}
 }
 await refreshMe();if(actor?.role==='colleague')await openColleague();else if(actor)await dashboard();else loginView();
}
init().catch(e=>{notice='!'+t('error')+' · '+e.message;loginView();});

window.addEventListener('hashchange',()=>{
 if(new URLSearchParams(location.hash.slice(1)).has('verify'))init().catch(e=>{notice='!'+t('error')+' · '+e.message;loginView();});
});
