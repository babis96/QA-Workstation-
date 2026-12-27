const el=id=>document.getElementById(id);
const fragment=new URLSearchParams(location.hash.slice(1));
const token=fragment.get('token')||sessionStorage.getItem('fixture-live-token')||'';
if(/^[a-f0-9]{64}$/.test(token))sessionStorage.setItem('fixture-live-token',token);
if(fragment.has('token'))history.replaceState(null,'',location.pathname);
let recoveryFingerprint=null;
const states={running:'Σε εξέλιξη',completed:'Ολοκληρώθηκε',completed_with_gaps:'Ολοκληρώθηκε με εκκρεμότητες',failed:'Αποτυχία',stopped:'Διακόπηκε'};
const labels={expected:'Επιτυχία',unexpected:'Απόκλιση',skipped:'Δεν ελέγχθηκε'};
async function request(path,options={}){
 const r=await fetch(path,{...options,headers:{Authorization:'Bearer '+token,...options.headers}});
 if(!r.ok)throw Error('Η πρόσβαση απορρίφθηκε ('+r.status+')');
 return r.json();
}
function render(p){
 if(!p){el('status').textContent='Δεν υπάρχει καταγεγραμμένη εκτέλεση';el('stop').disabled=true;return;}
 el('status').textContent=(states[p.state]||p.state)+(p.stale?' · Δεν υπάρχει πρόσφατη ενημέρωση':'');
 const skipped=p.events.filter(e=>e.status==='skipped').length;
 el('bar').value=p.percent;el('count').textContent=p.completed+' / '+p.total+' βήματα επεξεργασμένα · '+p.percent+'% · '+skipped+' χωρίς έλεγχο';
 el('stop').disabled=p.state!=='running';
 el('events').replaceChildren(...p.events.map(e=>{
  const tr=document.createElement('tr');
  for(const v of [e.caseId,e.engine,e.viewport.width+'×'+e.viewport.height,labels[e.status]||e.status,e.reason]){
   const td=document.createElement('td');td.textContent=v;tr.append(td);
  }
  return tr;
 }));
}
async function refresh(){
 try{const data=await request('/api/progress');render(data.progress);recoveryFingerprint=data.recovery?.fingerprint||null;el('recover').hidden=!recoveryFingerprint;el('restart').hidden=!data.restartAvailable;}catch(e){el('status').textContent=e.message;el('stop').disabled=true;el('restart').hidden=true;el('recover').hidden=true;recoveryFingerprint=null;}
}
el('stop').onclick=async()=>{
 el('stop').disabled=true;
 try{const r=await request('/api/stop',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
  el('message').textContent=r.stopped?'Η άδεια αυτού του ελέγχου ανακλήθηκε.':'Ο έλεγχος είχε ήδη σταματήσει.';await refresh();
 }catch(e){el('message').textContent=e.message;await refresh();}
};
el('recover').onclick=async()=>{
 const fingerprint=recoveryFingerprint;
 if(!fingerprint||!confirm('Η προηγούμενη άδεια θα ανακληθεί. Μπορεί να υπάρχει ακόμη ενεργό βήμα. Συνέχεια;'))return;
 el('recover').disabled=true;
 try{
  await request('/api/recover',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fingerprint})});
  el('message').textContent='Η προηγούμενη άδεια ανακλήθηκε. Νέα εκτέλεση απαιτεί ξεχωριστή έγκριση.';
 }catch(e){el('message').textContent='Η κατάσταση άλλαξε ή η ανάκτηση απορρίφθηκε.';}
 finally{el('recover').disabled=false;await refresh();}
};
el('restart').onclick=async()=>{
 el('restart').disabled=true;
 try{
  const result=await request('/api/restart',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
  if(!/^http:\/\/127\.0\.0\.1:[1-9]\d{0,4}\/#token=[a-f0-9]{64}$/.test(result.url))throw Error('Μη έγκυρη τοπική συνεδρία');
  location.assign(result.url);
 }catch(e){el('message').textContent='Η νέα εκτέλεση δεν ξεκίνησε. Απαιτείται έγκυρη ξεχωριστή έγκριση.';el('restart').disabled=false;await refresh();}
};
await refresh();setInterval(refresh,1000);
