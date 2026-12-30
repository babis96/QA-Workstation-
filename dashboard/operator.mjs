const $=id=>document.getElementById(id);
const greek={
 'Visual':'Οπτικός έλεγχος','Visual baseline':'Οπτική βάση','No visual baseline available.':'Δεν υπάρχει διαθέσιμη οπτική βάση.','Schedule preview':'Προεπισκόπηση προγραμματισμού','Priority':'Προτεραιότητα','Offset':'Χρονική μετατόπιση','Budget':'Προϋπολογισμός','Planning only. Execution requires a reserved job.':'Μόνο σχεδιασμός. Η εκτέλεση απαιτεί δέσμευση εργασίας.',
 'Preview mode · Synthetic data · Execution disabled':'Προεπισκόπηση · Δοκιμαστικά δεδομένα · Εκτέλεση απενεργοποιημένη',
 'Title':'Τίτλος','Remove':'Αφαίρεση','Add check':'Προσθήκη ελέγχου','Note':'Σημείωση','Run history':'Ιστορικό εκτελέσεων','Local process lifecycle and recorded outcomes.':'Κατάσταση τοπικών διεργασιών και καταγεγραμμένα αποτελέσματα.',
 'Overview':'Επισκόπηση','Clients':'Πελάτες','Runs':'Εκτελέσεις','Findings':'Ευρήματα','Reports':'Αναφορές',
 'Operator console':'Κονσόλα διαχείρισης','Workspace':'Χώρος εργασίας','Advanced workspace':'Προχωρημένες λειτουργίες',
 'Local operator access':'Τοπική πρόσβαση διαχειριστή','QA OPERATIONS':'ΛΕΙΤΟΥΡΓΙΕΣ QA','Refresh':'Ανανέωση',
 'Connected':'Συνδεδεμένο','Partial data':'Μερικά δεδομένα','Unavailable':'Μη διαθέσιμο',
 'Operations overview':'Επισκόπηση λειτουργιών','Monitor client evidence and manage local QA operations.':'Παρακολούθηση στοιχείων πελατών και τοπικών εργασιών QA.',
 'Clients configured':'Ρυθμισμένοι πελάτες','Open blockers':'Ανοιχτά εμπόδια','Open conditions':'Ανοιχτές προϋποθέσεις','Active runs':'Ενεργές εκτελέσεις',
 'From available reports':'Από διαθέσιμες αναφορές','Product quality gate':'Πύλη ποιότητας προϊόντος','Local decision':'Τοπική απόφαση','Release authorization':'Έγκριση έκδοσης',
 'Not authorized':'Χωρίς έγκριση','Authorized':'Εγκεκριμένο','Evidence status':'Κατάσταση στοιχείων','Recent runs':'Πρόσφατες εκτελέσεις',
 'Run verification':'Επαλήθευση','View all runs':'Όλες οι εκτελέσεις','Client directory':'Κατάλογος πελατών','Manage client drafts, plans and available evidence.':'Διαχείριση προσχεδίων, πλάνων και στοιχείων πελατών.',
 'New client':'Νέος πελάτης','Search clients':'Αναζήτηση πελατών','Client':'Πελάτης','Decision':'Απόφαση','Updated':'Ενημέρωση','Actions':'Ενέργειες',
 'No clients available.':'Δεν υπάρχουν διαθέσιμοι πελάτες.','No matching clients.':'Δεν βρέθηκαν πελάτες.',
 'No report':'Χωρίς αναφορά','Open client':'Άνοιγμα πελάτη','Back to clients':'Επιστροφή στους πελάτες','Summary':'Σύνοψη','Test plan':'Πλάνο ελέγχων','Manual QA':'Χειροκίνητο QA','History':'Ιστορικό',
 'Run audit':'Εκτέλεση ελέγχου','Capture baseline':'Λήψη βάσης εικόνας','Open report':'Άνοιγμα αναφοράς','Export HTML':'Εξαγωγή HTML',
 'Execution requires an approved plan and a reserved loopback target.':'Η εκτέλεση απαιτεί εγκεκριμένο πλάνο και δεσμευμένο τοπικό στόχο.',
 'Checks':'Έλεγχοι','Status':'Κατάσταση','Severity':'Σοβαρότητα','Observation':'Παρατήρηση','No checks available.':'Δεν υπάρχουν διαθέσιμοι έλεγχοι.',
 'Plan version':'Έκδοση πλάνου','Edit plan':'Επεξεργασία πλάνου','Save plan':'Αποθήκευση πλάνου','Record manual QA':'Καταγραφή χειροκίνητου QA',
 'No history available.':'Δεν υπάρχει διαθέσιμο ιστορικό.','Run history':'Ιστορικό εκτελέσεων','Local process lifecycle and recorded outcomes.':'Κατάσταση τοπικών διεργασιών και καταγεγραμμένα αποτελέσματα.',
 'Run type':'Τύπος εκτέλεσης','Started':'Έναρξη','Finished':'Λήξη','Outcome':'Αποτέλεσμα','Cancel run':'Ακύρωση εκτέλεσης','No runs recorded.':'Δεν υπάρχουν καταγεγραμμένες εκτελέσεις.',
 'Verification':'Επαλήθευση','Audit':'Έλεγχος','Baseline':'Βάση εικόνας','All findings':'Όλα τα ευρήματα','Issues from the latest available client reports.':'Ευρήματα από τις τελευταίες διαθέσιμες αναφορές.',
 'All clients':'Όλοι οι πελάτες','All severities':'Όλες οι σοβαρότητες','Blockers':'Εμπόδια','Conditions':'Προϋποθέσεις','No matching findings.':'Δεν υπάρχουν αντίστοιχα ευρήματα.',
 'Report library':'Βιβλιοθήκη αναφορών','Open or export available private reports.':'Άνοιγμα ή εξαγωγή διαθέσιμων ιδιωτικών αναφορών.',
 'No reports available.':'Δεν υπάρχουν διαθέσιμες αναφορές.','Client name':'Όνομα πελάτη','Client slug':'Αναγνωριστικό πελάτη','Target URL':'URL στόχου',
 'Create draft':'Δημιουργία προσχεδίου','Cancel':'Ακύρωση','Save':'Αποθήκευση','Confirm':'Επιβεβαίωση',
 'Start this operation?':'Να ξεκινήσει η εργασία;','Stop this operation?':'Να σταματήσει η εργασία;',
 'Only lifecycle status is stored. Raw process output is not exposed.':'Αποθηκεύεται μόνο η κατάσταση. Η ακατέργαστη έξοδος παραμένει ιδιωτική.',
 'Check ID':'Αναγνωριστικό ελέγχου','Note':'Σημείωση','Record result':'Καταγραφή αποτελέσματος','Close':'Κλείσιμο',
 'Saved successfully.':'Η αποθήκευση ολοκληρώθηκε.','Operation requested.':'Η εργασία ζητήθηκε.',
 'Request failed':'Το αίτημα απέτυχε','Data unavailable':'Τα δεδομένα δεν είναι διαθέσιμα','Loading…':'Φόρτωση…',
 'Local verification does not authorize a release.':'Η τοπική επαλήθευση δεν εγκρίνει έκδοση.',
 'No report available for this client.':'Δεν υπάρχει διαθέσιμη αναφορά για αυτόν τον πελάτη.',
 'Advanced workspace':'Προχωρημένες λειτουργίες','Client draft only. Execution needs separate approval.':'Μόνο προσχέδιο. Η εκτέλεση απαιτεί ξεχωριστή έγκριση.'
};
let locale=localStorage.getItem('qa-operator-locale')||'el';
const t=s=>locale==='el'?(greek[s]??s):s;
const pages={overview:'Overview',clients:'Clients',runs:'Runs',findings:'Findings',reports:'Reports'};
const state={page:'overview',selected:null,tab:'Summary',clients:null,jobs:null,gates:null,updated:null,preview:false};
let generation=0,dialogAction=null;
function el(tag,props={},...children){
 const n=document.createElement(tag);
 for(const [k,v] of Object.entries(props)){
  if(k==='class')n.className=v;
  else if(k==='on')for(const [event,fn] of Object.entries(v))n.addEventListener(event,fn);
  else if(k in n)n[k]=v;
  else n.setAttribute(k,v);
 }
 for(const c of children.flat(Infinity))if(c!==null&&c!==undefined)n.append(c instanceof Node?c:document.createTextNode(String(c)));
 return n;
}
const button=(label,fn,cls='secondary',disabled=false)=>el('button',{type:'button',class:cls,disabled,on:{click:fn}},t(label));
const pill=(v,tone='neutral')=>el('span',{class:'pill '+tone},v??'—');
const tone=v=>['GO','PASS','COMPLETED','VERIFIED_LOCAL'].includes(v)?'good':['NO-GO','NO_GO','FAIL','FAILED','BLOCKER','TIMED_OUT'].includes(v)?'bad':['WARN','CONDITION','INCOMPLETE','GO WITH CONDITIONS','RUNNING','CANCELLED','INTERRUPTED'].includes(v)?'warn':'neutral';
const status=v=>pill(v||'—',tone(v));
const empty=s=>el('div',{class:'empty'},t(s));
const card=(...children)=>el('section',{class:'card'},...children);
const fmt=v=>{if(!v)return '—';const d=new Date(v);return Number.isFinite(d.getTime())?d.toLocaleString(locale==='el'?'el-GR':'en-GB',{dateStyle:'medium',timeStyle:'short'}):'—';};
const head=(title,desc,actions=[])=>el('div',{class:'intro'},el('div',{},el('h1',{},t(title)),el('p',{},t(desc))),el('div',{class:'actions'},actions));
const sectionHead=(title,...actions)=>el('div',{class:'section-head'},el('h2',{},t(title)),el('div',{class:'actions'},actions));
function table(headers,rows){
 return el('div',{class:'table-wrap'},el('table',{},el('thead',{},el('tr',{},headers.map(h=>el('th',{scope:'col'},t(h))))),
  el('tbody',{},rows.map(row=>el('tr',{},row.map(v=>el('td',{},v)))))));
}
function notice(message='',error=false){$('notice').textContent=t(message);$('notice').className=error?'notice-error':'';}
async function api(url,options={}){
 const response=await fetch(url,{cache:'no-store',...options,headers:{...(options.body?{'content-type':'application/json'}:{}),...options.headers}});
 const data=await response.json().catch(()=>({error:'INVALID_RESPONSE'}));
 if(!response.ok)throw Error(data.error||'REQUEST_FAILED');
 return data;
}
const send=(url,method,body)=>api(url,{method,body:JSON.stringify(body)});
function errorText(error){return t('Request failed')+' · '+String(error.message||'REQUEST_FAILED').replace(/[^A-Z0-9_]/g,'').slice(0,70);}
async function refresh(){
 const token=++generation;$('refresh').disabled=true;
 const results=await Promise.allSettled([api('/api/clients'),api('/api/operator/jobs'),api('/api/product-gates')]);
 if(token!==generation)return;
 state.clients=results[0].status==='fulfilled'?results[0].value.clients:null;
 state.jobs=results[1].status==='fulfilled'?results[1].value.jobs:null;
 state.preview=results[1].status==='fulfilled'&&results[1].value.preview===true;
 state.gates=results[2].status==='fulfilled'?results[2].value:null;
 state.updated=new Date();
 if(state.selected&&!state.clients?.some(c=>c.slug===state.selected)){state.selected=null;state.tab='Summary';}
 const count=results.filter(r=>r.status==='fulfilled').length;
 $('connection').textContent=t(count===3?'Connected':count?'Partial data':'Unavailable');
 $('connection').className='pill '+(count===3?'good':count?'warn':'bad');
 $('updated').textContent=fmt(state.updated);$('refresh').disabled=false;
 render();
}
function navigate(page){
 if(!pages[page])return;
 state.page=page;state.selected=null;state.tab='Summary';notice();
 history.pushState(null,'','#'+page);render();
}
function openClient(slug,tab='Summary'){
 state.page='clients';state.selected=slug;state.tab=tab;notice();history.pushState(null,'','#clients/'+encodeURIComponent(slug));render();
}
function metric(label,value,detail,cls=''){
 return card(el('div',{class:'metric'},el('div',{class:'label'},t(label)),el('div',{class:'value '+cls},value??'—'),el('small',{},t(detail))));
}
function overview(){
 const clients=state.clients,jobs=state.jobs,g=state.gates;
 const sum=k=>clients?clients.reduce((n,c)=>n+(c[k]||0),0):null;
 const recent=jobs?.slice(0,5);
 return [head('Operations overview','Monitor client evidence and manage local QA operations.',[button('Run verification',()=>confirmJob('verify'),'',!jobs||state.preview)]),
  el('div',{class:'grid metrics'},metric('Clients configured',clients?.length,'From available reports'),metric('Open blockers',sum('blockers'),'From available reports','tone-bad'),metric('Open conditions',sum('conditions'),'From available reports','tone-warn'),metric('Active runs',jobs?.filter(j=>j.status==='RUNNING').length,'Run history')),
  el('div',{class:'grid split'},el('div',{class:'stack'},
   card(sectionHead('Client directory',button('View all runs',()=>navigate('runs'))),clients===null?empty('Data unavailable'):clientTable(clients.slice(0,6))),
   card(sectionHead('Recent runs',button('View all runs',()=>navigate('runs'))),recent===undefined?empty('Data unavailable'):jobTable(recent))),
   card(sectionHead('Product quality gate'),g?el('div',{},
    el('div',{class:'keyval'},el('span',{},t('Evidence status')),status(g.status)),
    el('div',{class:'keyval'},el('span',{},t('Local decision')),status(g.localDecision)),
    el('div',{class:'keyval'},el('span',{},t('Release authorization')),pill(t(g.releaseAuthorized?'Authorized':'Not authorized'),g.releaseAuthorized?'good':'warn')),
    el('p',{class:'info'},t('Local verification does not authorize a release.'))):empty('Data unavailable')))];
}
function clientTable(clients){
 if(!clients.length)return empty('No clients available.');
 return table(['Client','Decision','Updated','Actions'],clients.map(c=>[
  el('div',{},el('button',{type:'button',class:'link',on:{click:()=>openClient(c.slug)}},c.name),el('span',{class:'subline'},c.slug)),
  status(c.timestamp?c.decision:'NO DATA'),fmt(c.timestamp),button('Open client',()=>openClient(c.slug))]));
}
function clientsPage(){
 const current=state.clients?.find(c=>c.slug===state.selected);
 if(current)return clientDetail(current);
 const search=el('input',{type:'search',placeholder:t('Search clients'),'aria-label':t('Search clients')});
 const list=el('div');
 const update=()=>{const q=search.value.toLowerCase(),items=(state.clients||[]).filter(c=>(c.name+' '+c.slug+' '+c.baseUrl).toLowerCase().includes(q));
  list.replaceChildren(state.clients===null?empty('Data unavailable'):items.length?clientTable(items):empty(q?'No matching clients.':'No clients available.'));};
 search.addEventListener('input',update);update();
 return [head('Client directory','Manage client drafts, plans and available evidence.',[button('New client',newClient,'',state.clients===null)]),card(el('div',{class:'filters'},search),list)];
}
function checkTable(rows){
 return rows?.length?table(['Checks','Status','Severity','Observation'],rows.map(r=>[r.id||r.name||'—',status(r.status),r.severity||r.level||'—',r.observation||r.details||'—'])):empty('No checks available.');
}
function clientDetail(c){
 const tabs=['Summary','Test plan','Manual QA','History','Visual'];
 const body=el('div',{class:'stack'});
 const actions=el('div',{class:'actions'},button('Run audit',()=>confirmJob('audit',c.slug),'',!c.canExecute),
  button('Capture baseline',()=>confirmJob('baseline',c.slug),'secondary',!c.canExecute),
  button('Open report',()=>openReport(c.slug),'secondary',!c.timestamp),button('Export HTML',()=>exportReport(c.slug),'secondary',!c.timestamp));
 const tabbar=el('div',{class:'detail-tabs'},tabs.map(tab=>el('button',{type:'button',class:'secondary','aria-selected':String(state.tab===tab),on:{click:()=>{state.tab=tab;render();}}},t(tab))));
 if(state.tab==='Summary')body.append(checkTable(c.rows));
 else if(state.tab==='Test plan')loadDetail(body,'/api/clients/'+encodeURIComponent(c.slug)+'/plan',data=>{
  body.replaceChildren(el('div',{class:'section-head'},el('h3',{},t('Plan version')+' '+data.version),button('Edit plan',()=>editPlan(c.slug,data),'secondary')),
   data.checks?.length?checkTable(data.checks):empty('No checks available.'));
 });
 else if(state.tab==='Manual QA'){
  body.append(el('div',{class:'info'},t('Client draft only. Execution needs separate approval.')),button('Record manual QA',()=>manual(c.slug),''));
 }else if(state.tab==='Visual'){
  body.append(c.hasBaseline?el('img',{class:'baseline',src:'/api/clients/'+encodeURIComponent(c.slug)+'/baseline',alt:t('Visual baseline')}):empty('No visual baseline available.'));
 }else loadDetail(body,'/api/history/'+encodeURIComponent(c.slug),data=>{
  const rows=data.history||[];body.replaceChildren(rows.length?table(['Checks','Status','Updated','Note'],rows.map(r=>[r.id||r.type||'—',status(r.status),fmt(r.recordedAt||r.timestamp),r.note||'—'])):empty('No history available.'));
 });
 return [el('div',{class:'intro'},button('Back to clients',()=>navigate('clients'))),
  card(sectionHead(c.name,status(c.timestamp?c.decision:'NO DATA')),el('p',{class:'subline'},c.baseUrl||c.slug),actions,
   !c.canExecute?el('p',{class:'info'},t('Execution requires an approved plan and a reserved loopback target.')):null,tabbar,body)];
}
async function loadDetail(target,url,renderData){
 target.replaceChildren(empty('Loading…'));
 try{const data=await api(url);if(target.isConnected)renderData(data);}catch(e){if(target.isConnected)target.replaceChildren(empty('Data unavailable'),el('p',{},errorText(e)));}
}
function jobTable(jobs){
 if(!jobs.length)return empty('No runs recorded.');
 return table(['Run type','Client','Status','Started','Finished','Actions'],jobs.map(j=>[
  t({verify:'Verification',audit:'Audit',baseline:'Baseline'}[j.kind]||j.kind),j.slug||'—',status(j.status),fmt(j.startedAt),fmt(j.finishedAt),
  j.status==='RUNNING'&&j.canCancel?button('Cancel run',()=>cancelJob(j),'danger'): '—']));
}
function runsPage(){
 const schedule=el('div');
 loadDetail(schedule,'/api/scheduler/plan',data=>{
  const queued=(data.queued||[]).map(r=>[r.clientId,r.tier,r.startOffsetMinutes+' min',r.budgetMinutes+' min',r.delayExceeded?'DELAY_EXCEEDED':'QUEUED']);
  const deferred=(data.deferred||[]).map(r=>[r.clientId,'—','—','—',r.reason]);
  schedule.replaceChildren(el('p',{class:'muted'},fmt(data.evaluatedAt)),
   queued.length||deferred.length?table(['Client','Priority','Offset','Budget','Status'],[...queued,...deferred]):empty('No clients available.'));
 });
 return [head('Run history','Local process lifecycle and recorded outcomes.',[button('Run verification',()=>confirmJob('verify'),'',!state.jobs||state.preview)]),
  el('div',{class:'stack'},card(state.jobs===null?empty('Data unavailable'):jobTable(state.jobs),el('p',{class:'info'},t('Only lifecycle status is stored. Raw process output is not exposed.'))),
   card(sectionHead('Schedule preview'),el('p',{class:'muted'},t('Planning only. Execution requires a reserved job.')),schedule))];
}
function findingsPage(){
 const client=el('select',{'aria-label':t('All clients')},el('option',{value:''},t('All clients')),(state.clients||[]).map(c=>el('option',{value:c.slug},c.name)));
 const severity=el('select',{'aria-label':t('All severities')},[['','All severities'],['BLOCKER','Blockers'],['CONDITION','Conditions']].map(([value,label])=>el('option',{value},t(label))));
 const area=el('div');
 const update=()=>{
  const rows=(state.clients||[]).filter(c=>!client.value||c.slug===client.value).flatMap(c=>(c.rows||[])
   .filter(r=>r.status==='FAIL'||r.status==='WARN'||['BLOCKER','CONDITION'].includes(r.severity))
   .filter(r=>!severity.value||(r.severity||r.level||(r.status==='FAIL'?'BLOCKER':'CONDITION'))===severity.value)
   .map(r=>[button(c.name,()=>openClient(c.slug)),r.id||'—',status(r.status),r.severity||r.level||'—',r.observation||r.details||'—']));
  area.replaceChildren(state.clients===null?empty('Data unavailable'):rows.length?table(['Client','Checks','Status','Severity','Observation'],rows):empty('No matching findings.'));
 };
 client.addEventListener('change',update);severity.addEventListener('change',update);update();
 return [head('All findings','Issues from the latest available client reports.'),card(el('div',{class:'filters'},client,severity),area)];
}
function reportsPage(){
 const reports=state.clients?.filter(c=>c.timestamp);
 return [head('Report library','Open or export available private reports.'),card(reports===undefined?empty('Data unavailable'):reports.length?
  table(['Client','Decision','Updated','Actions'],reports.map(c=>[c.name,status(c.decision),fmt(c.timestamp),
   el('div',{class:'actions'},button('Open report',()=>openReport(c.slug)),button('Export HTML',()=>exportReport(c.slug)))])):empty('No reports available.'))];
}
function render(){
 document.documentElement.lang=locale;
 for(const n of document.querySelectorAll('[data-i18n]'))n.textContent=t(n.dataset.i18n);
 $('language').textContent=locale==='el'?'EN':'ΕΛ';$('refresh').textContent=t('Refresh');
 $('page-title').textContent=t(pages[state.page]);
 for(const n of document.querySelectorAll('[data-page]')){
  n.textContent=t(pages[n.dataset.page]);n.setAttribute('aria-current',n.dataset.page===state.page?'page':'false');
 }
 const view={overview,clients:clientsPage,runs:runsPage,findings:findingsPage,reports:reportsPage}[state.page]();
 $('view').replaceChildren(...(state.preview?[el('p',{class:'info'},t('Preview mode · Synthetic data · Execution disabled'))]:[]),...view);
}
function field(label,input){return el('label',{class:'field'},t(label),input);}
function showDialog(title,content,submit,buttonText='Save'){
 $('dialog-title').textContent=t(title);$('dialog-body').replaceChildren(...[content].flat());$('dialog-error').textContent='';
 $('dialog-submit').textContent=t(buttonText);$('dialog-cancel').textContent=t('Cancel');dialogAction=submit;
 $('dialog').showModal();
}
function newClient(){
 const name=el('input',{required:true,maxLength:200}),slug=el('input',{required:true,pattern:'[a-z0-9][a-z0-9_-]{0,99}'}),url=el('input',{type:'url',required:true,placeholder:'https://'});
 showDialog('New client',[el('p',{},t('Client draft only. Execution needs separate approval.')),field('Client name',name),field('Client slug',slug),field('Target URL',url)],async()=>{
  await send('/api/run/intake','POST',{name:name.value.trim(),slug:slug.value.trim(),baseUrl:url.value.trim()});await refresh();openClient(slug.value.trim());
 },'Create draft');
}
function editPlan(slug,data){
 const container=el('div',{class:'stack'}),rows=[];
 function add(check={}){
  const id=el('input',{required:true,pattern:'[A-Za-z0-9][A-Za-z0-9._-]{0,99}',value:check.id||'',placeholder:'CHECK-001'});
  const title=el('input',{maxLength:200,value:check.title||'',placeholder:t('Observation')});
  const item={check,id,title};
  const row=el('div',{class:'info'},field('Check ID',id),field('Title',title),button('Remove',()=>{
   rows.splice(rows.indexOf(item),1);row.remove();
  },'secondary'));
  rows.push(item);container.append(row);
 }
 for(const check of data.checks||[])add(check);
 const content=el('div',{class:'stack'},container,button('Add check',()=>add()));
 showDialog('Edit plan',[content],async()=>{
  const checks=rows.map(({check,id,title})=>({...check,id:id.value.trim(),...(title.value.trim()?{title:title.value.trim()}:{} )}));
  await send('/api/clients/'+encodeURIComponent(slug)+'/plan','PUT',{checks});render();
 },'Save plan');
}
function manual(slug){
 const id=el('input',{required:true,maxLength:100}),result=el('select',{},['PASS','FAIL','WARN','BLOCKED'].map(v=>el('option',{value:v},v))),
  note=el('textarea',{maxLength:4000});
 showDialog('Record manual QA',[field('Check ID',id),field('Status',result),field('Note',note)],async()=>{
  await send('/api/clients/'+encodeURIComponent(slug)+'/manual-qa','POST',{id:id.value.trim(),status:result.value,note:note.value});
  notice('Saved successfully.');
 },'Record result');
}
function confirmJob(kind,slug=null){
 showDialog('Start this operation?',[el('p',{},t({verify:'Verification',audit:'Audit',baseline:'Baseline'}[kind])+(slug?' · '+slug:'')),
  el('p',{class:'info'},t('Only lifecycle status is stored. Raw process output is not exposed.'))],async()=>{
  await send('/api/operator/jobs','POST',{kind,slug,confirmed:true});notice('Operation requested.');await refresh();
 },'Confirm');
}
function cancelJob(job){
 showDialog('Stop this operation?',[el('p',{},job.id)],async()=>{
  await send('/api/operator/jobs/'+encodeURIComponent(job.id)+'/cancel','POST',{confirmed:true});await refresh();
 },'Confirm');
}
function openReport(slug){window.open('/report?slug='+encodeURIComponent(slug),'_blank','noopener');}
async function exportReport(slug){
 try{
  const r=await fetch('/api/clients/'+encodeURIComponent(slug)+'/export',{method:'POST'});
  if(!r.ok)throw Error('EXPORT_BLOCKED');
  const url=URL.createObjectURL(await r.blob()),a=el('a',{href:url,download:'QA-Audit-Report-'+slug+'.html'});
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }catch(e){notice(errorText(e),true);}
}
$('dialog-form').addEventListener('submit',async e=>{
 e.preventDefault();if(!dialogAction)return;
 $('dialog-submit').disabled=true;$('dialog-error').textContent='';
 try{await dialogAction();$('dialog').close();dialogAction=null;}catch(error){$('dialog-error').textContent=errorText(error);}
 finally{$('dialog-submit').disabled=false;}
});
for(const id of ['dialog-close','dialog-cancel'])$(id).addEventListener('click',()=>$('dialog').close());
$('dialog').addEventListener('close',()=>{dialogAction=null;});
for(const n of document.querySelectorAll('[data-page]'))n.addEventListener('click',()=>navigate(n.dataset.page));
$('refresh').addEventListener('click',()=>{notice();refresh();});
function applyRoute(){
 const hash=location.hash.slice(1).split('/');
 state.page=pages[hash[0]]?hash[0]:'overview';state.selected=null;state.tab='Summary';
 if(state.page==='clients'&&hash[1])try{state.selected=decodeURIComponent(hash[1]);}catch{}
 render();
}
$('language').addEventListener('click',()=>{
 locale=locale==='el'?'en':'el';localStorage.setItem('qa-operator-locale',locale);render();
});
window.addEventListener('popstate',applyRoute);
window.addEventListener('hashchange',applyRoute);
applyRoute();
render();refresh();
setInterval(async()=>{
 if(document.hidden||$('dialog').open)return;
 try{
  const data=await api('/api/operator/jobs'),before=JSON.stringify(state.jobs);
  state.jobs=data.jobs;
  if(before!==JSON.stringify(state.jobs)&&['overview','runs'].includes(state.page))render();
 }catch{/* Explicit refresh displays storage errors. */}
},10000);
