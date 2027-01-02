const $=id=>document.getElementById(id);
let token='',info=null,planDigest='',selectedRun=null,connection=0,restGrants=[],prospectCursor=null,selectedEngagement=null;
function status(s){$('status').textContent=s;}
async function request(path,data){
  if(!token)throw Error('Χρειάζεται σύνδεση');
  const session=connection,credential=token;
  const r=await fetch(path,{method:data===undefined?'GET':'POST',
    headers:{authorization:'Bearer '+credential,...(data===undefined?{}:{'content-type':'application/json'})},
    ...(data===undefined?{}:{body:JSON.stringify(data)})});
  const v=await r.json();if(session!==connection)throw Error('Η σύνδεση άλλαξε.');
  if(!r.ok)throw Error(v.error||'Αποτυχία');return v;
}
function action(id,fn){$(id).onclick=async()=>{try{await fn();}catch(e){status(e.message);}};}
const step=(action,target,expected,input)=>({action,target,compare:'equals',expected,...(input?{input}:{})});
async function template(){
  if(!info)throw Error('Συνδέσου πρώτα');
  const kind=$('preset').value,{tenant,project}=info.identity;
  if(['authorized-rest','authorized-web','authorized-discovery'].includes(kind)){
    const a=restGrants.find(x=>x.grant.id===$('rest-grant').value);
    if(!a)throw Error('Φόρτωσε πρώτα μια εγκεκριμένη άδεια.');
    const web=kind!=='authorized-rest';
    if(a.purpose!==(web?'web-source':'api'))throw Error('Η άδεια δεν αντιστοιχεί στο πρότυπο.');
    const g=a.grant;
    if(kind==='authorized-discovery'){
      const sitemaps=g.paths.filter(p=>p.endsWith('.xml')).slice(0,3);
      const allowedPaths=g.paths.filter(p=>!p.endsWith('.xml')).slice(0,20);
      if(!allowedPaths.length)throw Error('Χρειάζεται εγκεκριμένη διαδρομή HTML.');
      $('plan').value=JSON.stringify({profile:'website',grant:g,cases:[{id:'discovery',path:allowedPaths[0],
        capability:'site-discovery',steps:[{action:'read',target:'discoveryMismatches',compare:'equals',expected:0}],
        scenario:{version:1,startPath:allowedPaths[0],allowedPaths,sitemaps,maxPages:allowedPaths.length,expectedPaths:allowedPaths}}]},null,2);
      $('driver').value=kind;planDigest='';$('digest').textContent='';
      status('Έλεγξε τις διαδρομές και τα αναμενόμενα canonical πριν την αποθήκευση.');return;
    }
    $('plan').value=JSON.stringify({profile:web?'website':'api',grant:g,cases:g.paths.map((path,i)=>({
      id:'read-'+i,path,capability:web?'source-document':'rest',steps:web?
        [step('read','status',200),step('read','titlePresent',true),step('read','mainCount',1),
          step('read','missingImageAlt',0)]:[step('read','status',200)]}))},null,2);
    $('driver').value=kind;planDigest='';$('digest').textContent='';
    status('Φορτώθηκε σχέδιο staging. Έλεγξε τους αναμενόμενους κωδικούς.');return;
  }
  if(['stack','account','roles','responsive','data','business','localization','discovery','ticket','booking','cms','lms','lms-failed','subscription','graphql','graphql-error','events','ai','ai-missing'].includes(kind)){
    const example=await request('/v1/examples/'+kind);
    $('plan').value=JSON.stringify({profile:example.profile,grant:{id:'g-'+crypto.randomUUID(),tenant,project,build:'fixture-v1',
      origin:info.fixtureOrigin,paths:example.paths,actions:example.actions,environment:'fixture',
      revision:1,expiresAt:Date.now()+3600000,revoked:false,costCents:0},cases:example.cases},null,2);
    $('driver').value=example.driver;planDigest='';$('digest').textContent='';status('Φορτώθηκε πρότυπο.');return;
  }
  let profile='website',paths=['/','/about','/missing'],actions=['read'],cases=[],driver=kind;
  const one=(id,path,capability,s)=>({id,path,capability,steps:[s]});
  if(kind==='studio'){
    studioSteps=studioExample();renderStudio();profile='website';paths=['/studio'];actions=['validate'];
    cases=[{id:'studio-case',path:'/studio',capability:'studio',steps:[step('validate','studioMismatches',0)],
      scenario:{version:1,variables:JSON.parse($('studio-variables').value),steps:studioSteps}}];
  }
  if(kind==='web')cases=[one('home','/','navigation',step('read','page',200)),
    one('about','/about','navigation',step('read','page',200)),one('missing','/missing','navigation',step('read','page',404))];
  if(kind==='api'){profile='api';paths=['/api/items'];cases=[one('items','/api/items','rest',step('read','status',200))];}
  if(kind==='capacity'){
    profile='api';paths=['/api/items'];cases=[{id:'capacity',path:'/api/items',capability:'capacity',
      steps:[{action:'read',target:'p95Ms',compare:'atMost',expected:1000},
        {action:'read',target:'errorRatio',compare:'atMost',expected:0}],
      scenario:{version:1,requests:20,warmup:2,concurrency:4,timeoutMs:1000,durationMs:5000,abortAfterErrors:3}}];
  }
  if(kind==='quality'){paths=['/'];cases=[one('accessibility','/','accessibility',step('read','a11yViolations',0)),
    one('timing','/','performance',{action:'read',target:'ttfbMs',compare:'atMost',expected:10000})];}
  if(kind==='forms'){paths=['/'];actions=['validate'];cases=[one('forms','/','forms',
    {action:'validate',target:'formMismatches',compare:'atMost',expected:0})];}
  if(kind==='crud'){
    profile='saas';paths=['/records'];actions=['read','submit','update','delete'];
    const data={title:'Synthetic record',status:'draft'},edit={title:'Updated',status:'active'};
    const item=(id,s)=>one(id,'/records','crud',s);
    cases=[item('create',step('submit','status',201,{role:'editor',key:'item',data})),
      item('read',step('read','status',200,{role:'viewer',key:'item'})),
      item('edit',step('update','status',200,{role:'editor',key:'item',data:edit,revision:1})),
      item('delete',step('delete','status',200,{role:'admin',key:'item',revision:2})),
      item('missing',step('read','status',404,{role:'viewer',key:'item'}))];
  }
  $('plan').value=JSON.stringify({profile,grant:{id:'g-'+crypto.randomUUID(),tenant,project,build:'fixture-v1',
    origin:info.fixtureOrigin,paths,actions,environment:'fixture',revision:1,expiresAt:Date.now()+3600000,
    revoked:false,costCents:0},cases},null,2);
  $('driver').value=driver;planDigest='';$('digest').textContent='';status('Φορτώθηκε πρότυπο.');
}
async function inspect(){
  const id=$('selected').value.trim();selectedRun=await request('/v1/runs/'+encodeURIComponent(id));
  $('report').textContent=JSON.stringify(selectedRun,null,2);status('Ενημερώθηκε η εκτέλεση.');return selectedRun;
}
async function refresh(){
  const runs=await request('/v1/runs');$('runs').replaceChildren();
  for(const r of runs){
    const b=document.createElement('button');b.textContent=r.id+' · '+r.state+' · rev '+r.revision;
    b.onclick=async()=>{try{$('selected').value=r.id;await inspect();}catch(e){status(e.message);}};
    $('runs').append(b);
  }
  status('Ενημερώθηκε η λίστα.');
}
function runPath(action){
  const id=$('selected').value.trim();if(!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id))throw Error('Μη έγκυρο ID');
  return '/v1/runs/'+id+'/'+action;
}
function clearViews(){
  for(const id of ['plan','digest','report','output','market-output','company','website','recipient','delivery',
    'evidence-id','grant-id','offer-prospect','engagement-id','engagement-create-input','engagement-change-input','engagement-output','selected','runid','before','after','comparison']){const e=$(id);if('value' in e)e.value='';else e.textContent='';}
  resetVisual();
  resetExploration();
  selectorSelected=null;$('selector-id').replaceChildren();$('selector-output').textContent='';$('selector-input').value='';
  $('requirement-output').textContent='';$('requirement-revision').value='0';
  $('requirement-input').value='';
  studioVersionSelected=null;studioSteps=studioExample();renderStudio();
  $('studio-version-list').replaceChildren();$('studio-output').textContent='';
  $('studio-id').value='case1';$('studio-title').value='';$('studio-requirements').value='';
  $('studio-variables').value='{"name":"Sample User","team":"support"}';
  resetOpenapi();$('openapi-grant').replaceChildren();$('openapi-spec').value='';$('openapi-requests').value='[]';
  resetPostman();$('postman-grant').replaceChildren();$('postman-collection').value='';$('postman-selections').value='[]';
  restGrants=[];prospectCursor=null;selectedEngagement=null;$('prospect-next').disabled=true;$('rest-grant').replaceChildren();
  $('market-import').value='[]';$('market-file').value='';$('import-output').textContent='';$('market-commit').disabled=true;
  $('runs').replaceChildren();$('segment').replaceChildren();$('prospect').value='{"needs":[],"sources":[],"proofRuns":[]}';
  $('prospect-rev').value='0';
}
async function change(action,data){
  if(!selectedRun||selectedRun.id!==$('selected').value.trim())await inspect();
  return request(runPath(action),{revision:selectedRun.revision,...data});
}
action('connect',async()=>{
  token=$('token').value.trim();$('token').value='';info=null;selectedRun=null;planDigest='';connection++;clearViews();
  $('identity').textContent='Σύνδεση…';
  try{info=await request('/v1/info');}catch(e){token='';$('identity').textContent='Ασύνδετος';throw e;}
  const i=info.identity;$('identity').textContent=[i.tenant,i.project,i.subject,i.role].join(' · ');
  $('runid').value='run-'+crypto.randomUUID();$('report').textContent='';$('output').textContent='';
  $('selected').value='';$('runs').replaceChildren();status('Συνδέθηκε ο ρόλος '+i.role);
  if(['owner','operator'].includes(i.role))await template();
});
action('disconnect',()=>{token='';info=null;selectedRun=null;planDigest='';connection++;$('token').value='';
  clearViews();$('identity').textContent='Ασύνδετος';status('Αποσυνδέθηκε.');});
action('template',template);
action('matrix-apply',()=>{
  const matrix=['chromium','firefox','webkit'].filter(e=>$('matrix-'+e).checked);
  if(!matrix.length)throw Error('Επίλεξε τουλάχιστον έναν browser.');
  const p=JSON.parse($('plan').value);
  if(p.grant?.environment!=='fixture')throw Error('Η μήτρα αφορά τοπικά web tests.');
  p.matrix=matrix;$('plan').value=JSON.stringify(p,null,2);planDigest='';$('digest').textContent='';
  status('Ενημερώθηκε η μήτρα browsers.');
});
$('plan').addEventListener('input',()=>{planDigest='';$('digest').textContent='';});
action('save',async()=>{const source=$('plan').value,r=await request('/v1/plans',JSON.parse(source));
  if(source!==$('plan').value){planDigest='';$('digest').textContent='';status('Το σχέδιο άλλαξε. Αποθήκευσέ το ξανά.');return;}
  planDigest=r.planDigest;$('digest').textContent='Plan '+planDigest;status('Το σχέδιο αποθηκεύτηκε.');});
action('enqueue',async()=>{if(!planDigest)throw Error('Αποθήκευσε πρώτα σχέδιο');
  const r=await request('/v1/runs',{id:$('runid').value.trim(),planDigest});
  $('selected').value=r.id;await inspect();await refresh();});
action('refresh',refresh);action('inspect',inspect);
action('execute',async()=>{
  await change('execute',{driver:$('driver').value});status('Η εκτέλεση ξεκίνησε.');
  const current=connection,id=$('selected').value;
  for(let n=0;n<100;n++){
    await new Promise(resolve=>setTimeout(resolve,1000));if(current!==connection||id!==$('selected').value)return;
    const r=await request('/v1/runs/'+id);selectedRun=r;$('report').textContent=JSON.stringify(r,null,2);
    if(!['queued','running'].includes(r.state)){await refresh();return;}
  }
});
action('stop',async()=>{await change('stop',{});await inspect();});
action('quarantine',async()=>{await change('quarantine',{});await inspect();});
for(const decision of ['approve','reject'])action(decision,async()=>{
  if(!selectedRun)await inspect();
  await change('review',{decision,reportDigest:selectedRun.reportDigest});await inspect();});
action('publish',async()=>{
  if(!selectedRun)await inspect();
  const expiresAt=Math.min(selectedRun.expiresAt,Date.now()+3600000);
  const d=await change('publish',{recipient:$('recipient').value.trim(),expiresAt});
  $('delivery').value=d.id;$('output').textContent=JSON.stringify(d,null,2);await inspect();});
action('read',async()=>{$('output').textContent=JSON.stringify(await request('/v1/deliveries/'+$('delivery').value.trim()),null,2);});
action('revoke',async()=>{$('output').textContent=JSON.stringify(await request('/v1/deliveries/'+$('delivery').value.trim()+'/revoke',{}),null,2);status('Η παράδοση ανακλήθηκε.');});
action('evidence',async()=>{
  const id=$('selected').value.trim(),ev=$('evidence-id').value.trim(),d=$('delivery').value.trim();
  $('output').textContent=JSON.stringify(await request('/v1/runs/'+id+'/evidence/'+ev+(d?'?delivery='+encodeURIComponent(d):'')),null,2);
});
for(const format of ['html','pdf','csv'])action('export-'+format,async()=>{
  const id=$('delivery').value.trim(),language=$('language').value,session=connection;
  if(!token||!/^d-[a-f0-9-]+$/.test(id))throw Error('Μη έγκυρη παράδοση');
  const r=await fetch('/v1/deliveries/'+id+'/export?format='+format+'&lang='+language,
    {headers:{authorization:'Bearer '+token}});
  if(!r.ok)throw Error((await r.json()).error||'Αποτυχία εξαγωγής');
  const blob=await r.blob();if(session!==connection)return;
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='qa-'+id+'.'+format;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  status('Η έκθεση δημιουργήθηκε.');
});
action('compare',async()=>{
  const q=new URLSearchParams({before:$('before').value.trim(),after:$('after').value.trim()});
  $('comparison').textContent=JSON.stringify(await request('/v1/retests?'+q),null,2);
});
action('market-load',async()=>{
  const c=await request('/v1/market');
  $('segment').replaceChildren(...Object.entries(c.segments).map(([id,s])=>{
    const o=document.createElement('option');o.value=id;o.textContent=s.name;return o;
  }));
  $('market-output').textContent=JSON.stringify(c.capabilities,null,2);status('Φορτώθηκε ο κατάλογος.');
});
action('searches',async()=>{
  const r=await request('/v1/market/search',{segment:$('segment').value,region:$('region').value});
  $('market-output').textContent=r.queries.join('\n');
});
action('prospect-save',async()=>{
  const extra=JSON.parse($('prospect').value);
  const prospect={name:$('company').value,website:$('website').value,segment:$('segment').value,
    needs:extra.needs,sources:extra.sources,proofRuns:extra.proofRuns};
  const r=await request('/v1/prospects',{prospect,revision:Number($('prospect-rev').value)});
  $('prospect-rev').value=r.revision;$('offer-prospect').value=r.id;$('market-output').textContent=JSON.stringify(r,null,2);
  status('Η αξιολόγηση ενημερώθηκε.');
});
async function prospectPage(cursor){
  const q=cursor?'?cursor='+encodeURIComponent(cursor):'';
  const page=await request('/v1/prospects/page'+q);prospectCursor=page.next;
  $('prospect-next').disabled=!prospectCursor;$('market-output').textContent=JSON.stringify(page.items,null,2);
}
action('prospect-list',()=>prospectPage(null));
action('prospect-next',()=>prospectPage(prospectCursor));
action('grant-revoke',async()=>{const r=await request('/v1/grants/revoke',{id:$('grant-id').value.trim()});
  $('output').textContent=JSON.stringify(r,null,2);status('Η άδεια ανακλήθηκε.');});

action('rest-load',async()=>{
  restGrants=await request('/v1/rest-grants');
  $('rest-grant').replaceChildren(...restGrants.map(a=>{
    const o=document.createElement('option');o.value=a.grant.id;o.textContent=a.grant.id+' · '+a.grant.origin+' · '+a.purpose;return o;
  }));
  status('Εγκεκριμένες άδειες staging '+restGrants.length+'.');
});

let previewedImport='';
function resetImport(){previewedImport='';$('market-commit').disabled=true;$('import-output').textContent='';}
$('plan').addEventListener('input',()=>{planDigest='';$('digest').textContent='';});
$('market-import').addEventListener('input',resetImport);
$('market-file').addEventListener('change',async()=>{
  try{const file=$('market-file').files[0];if(!file)return;
    if(file.size>1048576)throw Error('Το αρχείο υπερβαίνει το 1 MB.');
    $('market-import').value=await file.text();resetImport();
  }catch(e){status(e.message);}
});
action('market-sample',async()=>{
  const records=await request('/v1/market/sample');$('market-import').value=JSON.stringify(records,null,2);resetImport();
  status('Το δημόσιο δείγμα φορτώθηκε για προεπισκόπηση.');
});
action('market-preview',async()=>{
  resetImport();const source=$('market-import').value,records=JSON.parse(source);
  const preview=await request('/v1/market/import-preview',{records});
  if(source!==$('market-import').value)return;
  previewedImport=source;$('market-commit').disabled=false;
  $('import-output').textContent=JSON.stringify(preview,null,2);status('Ελέγξτε την προεπισκόπηση.');
});
action('market-commit',async()=>{
  const source=$('market-import').value;
  if(!previewedImport||source!==previewedImport)throw Error('Χρειάζεται νέα προεπισκόπηση.');
  resetImport();const result=await request('/v1/market/import',{records:JSON.parse(source)});
  $('import-output').textContent=JSON.stringify(result,null,2);status('Η εισαγωγή ολοκληρώθηκε.');
});
action('market-export',async()=>{
  const r=await fetch('/v1/market/export',{headers:{authorization:'Bearer '+token}});
  if(!r.ok)throw Error((await r.json()).error||'Αποτυχία εξαγωγής');
  const blob=await r.blob(),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='qa-prospects.csv';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});

action('offer-draft',async()=>{
  const id=$('offer-prospect').value.trim();
  if(!/^p-[a-f0-9]{32}$/.test(id))throw Error('Μη έγκυρος κωδικός πελάτη');
  const draft=await request('/v1/prospects/'+id+'/offer');
  $('market-output').textContent=JSON.stringify(draft,null,2);
  status('Δημιουργήθηκε ιδιωτικό προσχέδιο προσφοράς.');
});

async function loadEngagement(){
  const id=$('engagement-id').value.trim();
  if(!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id))throw Error('Μη έγκυρος κωδικός έργου');
  const r=await request('/v1/engagements/'+id);
  selectedEngagement=r;$('engagement-output').textContent=JSON.stringify(r,null,2);return r;
}
action('engagement-template',()=>{
  const now=Date.now(),id='eng-'+crypto.randomUUID();
  $('engagement-id').value=id;selectedEngagement=null;
  $('engagement-create-input').value=JSON.stringify({id,prospectId:$('offer-prospect').value,
    scope:[],priceCents:0,currency:'EUR',quoteExpiresAt:now+7*86400000,dueAt:now+14*86400000},null,2);
  status('Συμπλήρωσε τεκμηριωμένο πεδίο, τιμή και ημερομηνίες.');
});
action('engagement-create',async()=>{
  const r=await request('/v1/engagements',JSON.parse($('engagement-create-input').value));
  $('engagement-id').value=r.id;await loadEngagement();status('Δημιουργήθηκε προσχέδιο.');
});
action('engagement-load',async()=>{await loadEngagement();status('Το έργο φορτώθηκε.');});
action('engagement-prepare',async()=>{
  const r=await loadEngagement(),a=$('engagement-action').value;
  $('engagement-change-input').value=JSON.stringify(a==='authorize'?{
    quoteDigest:r.quoteDigest,reference:'',targetOrigin:'',approvedAt:null,expiresAt:null
  }:{},null,2);
  status('Έλεγξε τα στοιχεία πριν την καταχώριση.');
});
action('engagement-change',async()=>{
  const id=$('engagement-id').value.trim(),a=$('engagement-action').value;
  if(!selectedEngagement||selectedEngagement.id!==id)throw Error('Φόρτωσε πρώτα το έργο.');
  if(a==='delete'&&!window.confirm('Να διαγραφεί οριστικά η τοπική εγγραφή;'))return;
  const r=await request('/v1/engagements/'+id+'/'+a,{revision:selectedEngagement.revision,
    input:JSON.parse($('engagement-change-input').value)});
  selectedEngagement=null;$('engagement-change-input').value='';
  if(r.deleted){$('engagement-output').textContent='Η εγγραφή διαγράφηκε.';return;}
  await loadEngagement();status('Η ενέργεια καταχωρίστηκε.');
});

// The visual editor edits the same declarative plan used by the runner.
let studioSteps=[];
const studioExample=()=>[
  {op:'goto',path:'/studio'},{op:'fill',target:'name',variable:'name'},
  {op:'select',target:'team',variable:'team'},{op:'check',target:'terms',value:true},
  {op:'click',target:'submit'},{op:'expectText',target:'result',value:'Request accepted'}
];
function renderStudio(){
  const root=$('studio-steps');root.replaceChildren();
  studioSteps.forEach((s,index)=>{
    const row=document.createElement('fieldset'),legend=document.createElement('legend');
    legend.textContent='Βήμα '+(index+1);row.append(legend);
    const select=document.createElement('select');select.setAttribute('aria-label','Ενέργεια');
    for(const op of ['goto','fill','select','check','click','expectText','expectValue','expectVisible']){
      const option=document.createElement('option');option.value=op;option.textContent=op;select.append(option);
    }
    select.value=s.op;select.onchange=()=>{
      const op=select.value;
      studioSteps[index]=op==='goto'?{op,path:'/studio'}:
        ['fill','select','expectValue'].includes(op)?{op,target:'',variable:''}:
        ['check','expectVisible'].includes(op)?{op,target:'',value:true}:
        op==='expectText'?{op,target:'',value:''}:{op,target:''};renderStudio();
    };row.append(select);
    for(const key of Object.keys(s).filter(k=>k!=='op')){
      const label=document.createElement('label'),input=document.createElement('input');
      label.textContent=key+' ';input.setAttribute('aria-label',key);
      if(typeof s[key]==='boolean'){input.type='checkbox';input.checked=s[key];input.onchange=()=>s[key]=input.checked;}
      else {input.value=s[key];input.oninput=()=>s[key]=input.value;}
      label.append(input);row.append(label);
    }
    for(const [label,delta] of [['↑',-1],['↓',1],['Διαγραφή',0]]){
      const b=document.createElement('button');b.textContent=label;b.type='button';
      b.onclick=()=>{if(!delta)studioSteps.splice(index,1);
        else if(index+delta>=0&&index+delta<studioSteps.length)
          [studioSteps[index],studioSteps[index+delta]]=[studioSteps[index+delta],studioSteps[index]];
        renderStudio();};row.append(b);
    }
    root.append(row);
  });
}
action('studio-add',()=>{
  if(studioSteps.length>=100)throw Error('Μέγιστο 100 βήματα.');
  studioSteps.push({op:'click',target:''});renderStudio();
});
function applyStudio(source=null){
  if(!info)throw Error('Συνδέσου πρώτα');
  const variables=JSON.parse($('studio-variables').value);
  if(studioSteps[0]?.op!=='goto')throw Error('Το πρώτο βήμα πρέπει να είναι goto.');
  const {tenant,project}=info.identity,path=studioSteps[0].path;
  const paths=[...new Set(studioSteps.filter(s=>s.op==='goto').map(s=>s.path))];
  $('plan').value=JSON.stringify({profile:'website',grant:{id:'g-'+crypto.randomUUID(),tenant,project,
    build:'fixture-v1',origin:info.fixtureOrigin,paths,actions:['validate'],environment:'fixture',
    revision:1,expiresAt:Date.now()+3600000,revoked:false,costCents:0},
    cases:[{id:'studio-case',path,capability:'studio',steps:[step('validate','studioMismatches',0)],
      scenario:{version:1,variables,steps:studioSteps},...(source?{studioSource:source}:{})}]},null,2);
  $('driver').value='studio';planDigest='';$('digest').textContent='';
  status('Το σχέδιο ενημερώθηκε. Αποθήκευσέ το για επικύρωση.');
}
action('studio-apply',()=>applyStudio());
studioSteps=studioExample();renderStudio();

let exploration=null,explorationLoadedAt=0;
function resetExploration(){
  exploration=null;$('explore-id').replaceChildren();$('explore-output').textContent='';
  $('explore-time').textContent='';$('explore-note').value='';$('explore-input').value='';
  $('explore-index').value='0';
}
function showExploration(v){
  exploration=v;explorationLoadedAt=performance.now();
  $('explore-output').textContent=JSON.stringify(v,null,2);updateExplorationTime();
}
function updateExplorationTime(){
  if(!exploration)return;
  const ms=(exploration.elapsedMs??exploration.elapsed)+(exploration.state==='running'?performance.now()-explorationLoadedAt:0);
  $('explore-time').textContent=exploration.state+' · '+Math.floor(ms/60000)+'/'+exploration.minutes+' min';
}
setInterval(updateExplorationTime,1000);
async function loadExploration(id){
  if(!id)throw Error('Επίλεξε συνεδρία.');
  showExploration(await request('/v1/explorations/'+id));
}
action('explore-start',async()=>{
  const v=await request('/v1/explorations',JSON.parse($('explore-input').value));
  await loadExploration(v.id);
});
action('explore-list',async()=>{
  const rows=await request('/v1/explorations');
  $('explore-id').replaceChildren(...rows.map(v=>{const o=document.createElement('option');
    o.value=v.id;o.textContent=v.id+' · '+v.state;return o;}));
});
action('explore-load',()=>loadExploration($('explore-id').value));
for(const [id,op] of [['explore-pause','pause'],['explore-resume','resume'],['explore-finish','finish'],['explore-add','note']])
  action(id,async()=>{
    if(!exploration)throw Error('Φόρτωσε πρώτα μια συνεδρία.');
    const v=await request('/v1/explorations/'+exploration.id+'/'+op,{revision:exploration.revision,
      ...(op==='note'?{note:JSON.parse($('explore-note').value)}:{})});
    await loadExploration(v.id);
  });
for(const [id,kind] of [['explore-defect','defect'],['explore-regression','regression']])
  action(id,async()=>{
    if(!exploration)throw Error('Φόρτωσε πρώτα μια συνεδρία.');
    const draft=await request('/v1/explorations/'+exploration.id+'/draft',{revision:exploration.revision,
      index:Number($('explore-index').value),kind,...(kind==='regression'?{scenario:{
        version:1,variables:JSON.parse($('studio-variables').value),steps:studioSteps}}:{})});
    $('explore-output').textContent=JSON.stringify(draft,null,2);
    if(kind==='regression'){$('studio-title').value=draft.title;status('Έλεγξε το προσχέδιο στο Studio πριν την αποθήκευση.');}
  });

let selectorSelected=null;
function showSelector(v){selectorSelected=v;$('selector-output').textContent=JSON.stringify(v,null,2);}
action('selector-propose',async()=>{
  if(!studioVersionSelected||studioVersionSelected.state!=='approved')throw Error('Φόρτωσε εγκεκριμένο case.');
  const {id,revision,digest}=studioVersionSelected;
  showSelector(await request('/v1/selectors',{...JSON.parse($('selector-input').value),source:{id,revision,digest}}));
});
action('selector-list',async()=>{
  const rows=await request('/v1/selectors');
  $('selector-id').replaceChildren(...rows.map(v=>{const o=document.createElement('option');
    o.value=v.id;o.textContent=v.id+' · '+v.state;return o;}));
});
action('selector-load',async()=>{
  if(!$('selector-id').value)throw Error('Επίλεξε πρόταση.');
  showSelector(await request('/v1/selectors/'+$('selector-id').value));
});
for(const op of ['approve','reject'])action('selector-'+op,async()=>{
  if(!selectorSelected)throw Error('Φόρτωσε πρόταση.');
  showSelector(await request('/v1/selectors/'+selectorSelected.id+'/'+op,{digest:selectorSelected.digest}));
});
for(const op of ['draft','rollback'])action('selector-'+op,async()=>{
  if(!selectorSelected)throw Error('Φόρτωσε πρόταση.');
  const draft=await request('/v1/selectors/'+selectorSelected.id+'/'+op,{});
  studioVersionSelected=null;studioSteps=structuredClone(draft.scenario.steps);
  $('studio-variables').value=JSON.stringify(draft.scenario.variables);
  $('studio-title').value=op==='rollback'?'Restored case':'Selector revision';
  renderStudio();$('selector-output').textContent=JSON.stringify(draft,null,2);
  status('Ελέγξτε το προσχέδιο στο Studio πριν αποθηκεύσετε νέα έκδοση.');
});

let openapiDraft=null,openapiSource='';
function resetOpenapi(){
  openapiDraft=null;openapiSource='';$('openapi-apply').disabled=true;$('openapi-output').textContent='';
}
for(const id of ['openapi-spec','openapi-requests','openapi-grant'])$(id).addEventListener('input',resetOpenapi);
action('openapi-grants',async()=>{
  resetOpenapi();
  const grants=(await request('/v1/rest-grants')).filter(x=>x.purpose==='api');
  $('openapi-grant').replaceChildren(...grants.map(x=>{
    const option=document.createElement('option');option.value=x.grant.id;
    option.textContent=x.grant.id+' · '+x.grant.origin;return option;
  }));
});
const openapiInput=()=>JSON.stringify([$('openapi-grant').value,$('openapi-spec').value,$('openapi-requests').value]);
action('openapi-draft',async()=>{
  resetOpenapi();const source=openapiInput(),grantId=$('openapi-grant').value;
  const draft=await request('/v1/openapi/draft',{grantId,spec:JSON.parse($('openapi-spec').value),
    requests:JSON.parse($('openapi-requests').value)});
  if(source!==openapiInput())return;
  openapiDraft=draft;openapiSource=source;$('openapi-output').textContent=JSON.stringify(draft,null,2);
  $('openapi-apply').disabled=!draft.cases.length;
});
action('openapi-apply',async()=>{
  if(!info||!openapiDraft||openapiSource!==openapiInput())throw Error('Χρειάζεται νέα προεπισκόπηση.');
  const grant=(await request('/v1/rest-grants')).find(x=>x.purpose==='api'&&x.grant.id===$('openapi-grant').value)?.grant;
  if(!grant||openapiDraft.cases.some(c=>!grant.paths.includes(c.path)))throw Error('Η άδεια δεν είναι διαθέσιμη.');
  $('plan').value=JSON.stringify({profile:'api',grant,cases:openapiDraft.cases},null,2);
  $('driver').value='authorized-rest';planDigest='';$('digest').textContent='';
  status('Το προσχέδιο εφαρμόστηκε. Έλεγξέ το πριν την αποθήκευση.');
});

let studioVersionSelected=null;
async function listStudio(){
  const versions=await request('/v1/studio/versions');
  $('studio-version-list').replaceChildren(...versions.map(v=>{
    const option=document.createElement('option');option.value=v.id+'/'+v.revision;
    option.textContent=v.title+' · '+v.id+' r'+v.revision+' · '+v.state;return option;
  }));
}
function showStudioVersion(v){
  studioVersionSelected=v;$('studio-id').value=v.id;$('studio-title').value=v.title;
  $('studio-requirements').value=v.requirements.join(', ');
  $('studio-output').textContent=JSON.stringify({id:v.id,revision:v.revision,state:v.state,
    author:v.author,reviewer:v.reviewer,digest:v.digest},null,2);
}
action('studio-list',listStudio);
action('studio-save',async()=>{
  const id=$('studio-id').value.trim(),expectedRevision=studioVersionSelected?.id===id?studioVersionSelected.revision:0;
  const input={id,title:$('studio-title').value,requirements:$('studio-requirements').value.split(',').map(x=>x.trim()).filter(Boolean),
    scenario:{version:1,variables:JSON.parse($('studio-variables').value),steps:studioSteps}};
  const v=await request('/v1/studio/versions',{input,expectedRevision});
  showStudioVersion(v);await listStudio();status('Αποθηκεύτηκε νέα έκδοση.');
});
action('studio-load',async()=>{
  const key=$('studio-version-list').value;
  if(!/^[a-z0-9_-]+\/[1-9]\d{0,3}$/.test(key))throw Error('Επίλεξε έκδοση.');
  const v=await request('/v1/studio/versions/'+key);showStudioVersion(v);
  studioSteps=structuredClone(v.scenario.steps);$('studio-variables').value=JSON.stringify(v.scenario.variables);
  renderStudio();status('Φορτώθηκε η έκδοση.');
});
for(const [button,operation] of [['studio-submit','submit'],['studio-approve','approve'],['studio-reject','reject']])
  action(button,async()=>{
    const v=studioVersionSelected;if(!v)throw Error('Φόρτωσε πρώτα μια έκδοση.');
    const next=await request('/v1/studio/versions/'+v.id+'/'+v.revision+'/'+operation,{digest:v.digest});
    showStudioVersion(next);await listStudio();status('Καταγράφηκε η ενέργεια στην αποθηκευμένη έκδοση.');
  });
action('studio-use',async()=>{
  const v=studioVersionSelected;if(!v)throw Error('Φόρτωσε πρώτα μια έκδοση.');
  const current=await request('/v1/studio/versions/'+v.id+'/'+v.revision);
  if(current.state!=='approved'||current.digest!==v.digest)throw Error('Χρειάζεται εγκεκριμένη έκδοση.');
  studioSteps=structuredClone(current.scenario.steps);
  $('studio-variables').value=JSON.stringify(current.scenario.variables);renderStudio();
  applyStudio({id:current.id,revision:current.revision,digest:current.digest});
});


let postmanDraft=null,postmanSource='';
function resetPostman(){
  postmanDraft=null;postmanSource='';$('postman-apply').disabled=true;$('postman-output').textContent='';
}
for(const id of ['postman-grant','postman-collection','postman-selections'])
  $(id).addEventListener('input',resetPostman);
action('postman-grants',async()=>{
  resetPostman();
  const grants=(await request('/v1/rest-grants')).filter(x=>x.purpose==='api');
  $('postman-grant').replaceChildren(...grants.map(x=>{
    const option=document.createElement('option');option.value=x.grant.id;
    option.textContent=x.grant.id+' · '+x.grant.origin;return option;
  }));
});
const postmanInput=()=>JSON.stringify([$('postman-grant').value,$('postman-collection').value,$('postman-selections').value]);
action('postman-draft',async()=>{
  resetPostman();const source=postmanInput();
  const draft=await request('/v1/postman/draft',{grantId:$('postman-grant').value,
    collection:JSON.parse($('postman-collection').value),selections:JSON.parse($('postman-selections').value)});
  if(source!==postmanInput())return;
  postmanDraft=draft;postmanSource=source;$('postman-output').textContent=JSON.stringify(draft,null,2);
  $('postman-apply').disabled=!draft.cases.length;
});
action('postman-apply',async()=>{
  if(!info||!postmanDraft||postmanSource!==postmanInput())throw Error('Χρειάζεται νέα προεπισκόπηση.');
  const grant=(await request('/v1/rest-grants')).find(x=>x.purpose==='api'&&x.grant.id===$('postman-grant').value)?.grant;
  if(!grant||postmanDraft.cases.some(c=>!grant.paths.includes(c.path)))throw Error('Η άδεια δεν είναι διαθέσιμη.');
  $('plan').value=JSON.stringify({profile:'api',grant,cases:postmanDraft.cases},null,2);
  $('driver').value='authorized-rest';planDigest='';$('digest').textContent='';
  status('Το προσχέδιο εφαρμόστηκε. Έλεγξέ το πριν την αποθήκευση.');
});

action('requirement-save',async()=>{
  const expectedRevision=Number($('requirement-revision').value);
  const v=await request('/v1/requirements',{input:JSON.parse($('requirement-input').value),expectedRevision});
  $('requirement-revision').value=v.revision;
  $('requirement-output').textContent=JSON.stringify(v,null,2);status('Αποθηκεύτηκε έκδοση απαίτησης.');
});
action('requirement-list',async()=>{
  $('requirement-output').textContent=JSON.stringify(await request('/v1/requirements'),null,2);
});
action('requirement-trace',async()=>{
  const v=await request('/v1/requirements/trace',{release:$('requirement-release').value,build:$('requirement-build').value});
  $('requirement-output').textContent=JSON.stringify(v,null,2);status('Ο έλεγχος κάλυψης ολοκληρώθηκε.');
});

let visualSelected=null;
function resetVisual(){
  visualSelected=null;$('visual-selected').replaceChildren();$('visual-output').textContent='';
  for(const id of ['visual-image','visual-overlay']){$(id).hidden=true;$(id).removeAttribute('src');}
  $('visual-file').value='';$('visual-revision').value='0';
}
async function visualFile(){
  const file=$('visual-file').files[0];
  if(!file||file.size>700000||file.type!=='image/png')throw Error('Επίλεξε PNG έως 700 KB.');
  const bytes=new Uint8Array(await file.arrayBuffer());let binary='';
  for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(binary);
}
async function listVisual(){
  const rows=await request('/v1/visual/baselines');
  $('visual-selected').replaceChildren(...rows.map(v=>{
    const opt=document.createElement('option');opt.value=v.id+'/'+v.revision;
    opt.textContent=v.id+' r'+v.revision+' · '+v.state;return opt;
  }));
}
function visualPath(){
  const key=$('visual-selected').value;
  if(!/^[a-z0-9_-]+\/[1-9]\d{0,3}$/.test(key))throw Error('Επίλεξε έκδοση.');
  return '/v1/visual/baselines/'+key;
}
function showVisualImage(id,png){
  $(id).src='data:image/png;base64,'+png;$(id).hidden=false;
}
action('visual-propose',async()=>{
  const v=await request('/v1/visual/baselines',{expectedRevision:Number($('visual-revision').value),
    input:{id:$('visual-id').value,context:JSON.parse($('visual-context').value),
      policy:JSON.parse($('visual-policy').value),png:await visualFile()}});
  $('visual-revision').value=v.revision;$('visual-output').textContent=JSON.stringify(v.proposal,null,2);await listVisual();
});
action('visual-list',listVisual);
action('visual-load',async()=>{
  const v=await request(visualPath());visualSelected=v;
  $('visual-id').value=v.id;$('visual-revision').value=v.revision;
  $('visual-output').textContent=JSON.stringify({proposal:v.proposal,state:v.state,author:v.author,reviewer:v.reviewer},null,2);
  showVisualImage('visual-image',v.png);$('visual-overlay').hidden=true;
});
for(const [button,decision] of [['visual-approve','approve'],['visual-reject','reject']])
  action(button,async()=>{
    if(!visualSelected||visualPath()!=='/v1/visual/baselines/'+visualSelected.id+'/'+visualSelected.revision)
      throw Error('Φόρτωσε πρώτα την έκδοση.');
    const v=await request(visualPath()+'/'+decision,{digest:visualSelected.proposal.digest});
    visualSelected=null;$('visual-output').textContent=JSON.stringify(v,null,2);await listVisual();
  });
action('visual-compare',async()=>{
  const v=await request(visualPath()+'/compare',{input:{context:JSON.parse($('visual-context').value),png:await visualFile()}});
  $('visual-output').textContent=JSON.stringify(v.receipt,null,2);
  showVisualImage('visual-image',v.heatmap);showVisualImage('visual-overlay',v.overlay);
});
