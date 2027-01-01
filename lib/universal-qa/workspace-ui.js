const $=id=>document.getElementById(id);
let token='',info=null,planDigest='',selectedRun=null,connection=0;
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
  if(['ticket','booking','cms','lms','lms-failed','subscription','graphql','graphql-error','events'].includes(kind)){
    const example=await request('/v1/examples/'+kind);
    $('plan').value=JSON.stringify({profile:example.profile,grant:{id:'g-'+crypto.randomUUID(),tenant,project,build:'fixture-v1',
      origin:info.fixtureOrigin,paths:example.paths,actions:example.actions,environment:'fixture',
      revision:1,expiresAt:Date.now()+3600000,revoked:false,costCents:0},cases:example.cases},null,2);
    $('driver').value=example.driver;planDigest='';$('digest').textContent='';status('Φορτώθηκε πρότυπο.');return;
  }
  let profile='website',paths=['/','/about','/missing'],actions=['read'],cases=[],driver=kind;
  const one=(id,path,capability,s)=>({id,path,capability,steps:[s]});
  if(kind==='web')cases=[one('home','/','navigation',step('read','page',200)),
    one('about','/about','navigation',step('read','page',200)),one('missing','/missing','navigation',step('read','page',404))];
  if(kind==='api'){profile='api';paths=['/api/items'];cases=[one('items','/api/items','rest',step('read','status',200))];}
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
    'evidence-id','grant-id','selected','runid']){const e=$(id);if('value' in e)e.value='';else e.textContent='';}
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
action('save',async()=>{const r=await request('/v1/plans',JSON.parse($('plan').value));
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
  $('prospect-rev').value=r.revision;$('market-output').textContent=JSON.stringify(r,null,2);
  status('Η αξιολόγηση ενημερώθηκε.');
});
action('prospect-list',async()=>{$('market-output').textContent=JSON.stringify(await request('/v1/prospects'),null,2);});
action('grant-revoke',async()=>{const r=await request('/v1/grants/revoke',{id:$('grant-id').value.trim()});
  $('output').textContent=JSON.stringify(r,null,2);status('Η άδεια ανακλήθηκε.');});
