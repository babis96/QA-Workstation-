const $=id=>document.getElementById(id);
const names={overview:"Επισκόπηση",clients:"Πελάτες",runs:"Εκτελέσεις",findings:"Ευρήματα",reports:"Αναφορές"};
const checks={HTTP:"Απόκριση HTTP",TITLE:"Τίτλος HTML",CART_LINK:"Σύνδεσμος καλαθιού",HTML:"Τύπος περιεχομένου",BODY_LIMIT:"Όριο μεγέθους",FETCH:"Σύνδεση"};
const tones={PASS:"good",FAIL:"bad",INCOMPLETE:"warn",RUNNING:"warn",APPROVED:"good",DRAFT:"warn"};
let profile=null,runs=[],busy=false,loaded=false;
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function link(text,href){const n=el("a",text);n.href=href;return n;}
function btn(text,fn,secondary=false){const n=el("button",text,secondary?"secondary":"");n.type="button";n.disabled=busy;n.onclick=fn;return n;}
function pill(status){return el("span",status||"—","pill "+(tones[status]||"neutral"));}
function card(...children){const n=el("section",undefined,"card");n.append(...children);return n;}
function title(text,description){const n=el("div",undefined,"intro"),d=el("div");d.append(el("h1",text),el("p",description));n.append(d);return n;}
function fmt(value){return value?new Date(value).toLocaleString("el-GR",{dateStyle:"medium",timeStyle:"short"}):"—";}
function msg(text,error=false){$("message").textContent=text;$("message").className=error?"notice-error":"";}
async function api(path,body){
 const r=await fetch("/api/live/"+path,{cache:"no-store",...(body===undefined?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)})});
 const data=await r.json().catch(()=>({error:"INVALID_RESPONSE"}));
 if(!r.ok)throw Error(data.error||"REQUEST_FAILED");return data;
}
async function refresh(){
 try{
  const [p,r]=await Promise.all([api("profile"),api("runs")]);profile=p.profile;runs=r.runs;loaded=true;
  $("connection").textContent="Συνδεδεμένο";$("connection").className="pill good";
  $("updated").textContent="Ενημέρωση "+fmt(new Date().toISOString());
  render();
 }catch(e){loaded=false;$("connection").textContent="Μη διαθέσιμο";$("connection").className="pill bad";msg("Αδυναμία φόρτωσης · "+e.message,true);render();}
}
async function action(path,body){
 if(busy)return;busy=true;msg("Σε εξέλιξη…");render();
 try{await api(path,body);msg("Η ενέργεια ολοκληρώθηκε.");await refresh();}
 catch(e){msg(e.message==="RATE_LIMIT_60_SECONDS"?"Περίμενε ένα λεπτό πριν από νέο έλεγχο.":"Η ενέργεια απέτυχε · "+e.message,true);}
 finally{busy=false;render();}
}
function profileCard(){
 const c=card(el("h2","Κατάστημα και πλάνο"),el("p","Unieuro · Δημόσια παρατήρηση δύο σταθερών σελίδων.","live-scope"));
 c.append(link("Άνοιγμα Unieuro ↗","https://www.unieuro.it/online/"));
 if(!profile){c.append(el("p","Το κατάστημα δεν έχει προστεθεί ακόμη.","live-scope"),btn("Προσθήκη καταστήματος",()=>action("profile",{action:"register"})));return c;}
 c.append(el("p","Κατάσταση πλάνου · Έκδοση 1","live-scope"),pill(profile.status));
 const scope=el("ul");scope.append(el("li","GET στην αρχική και στη σελίδα προσφορών."),el("li","Έλεγχος HTTP, τίτλων HTML και συνδέσμου καλαθιού."),el("li","Χωρίς λογαριασμό, αλλαγή καλαθιού ή αγορά."));
 c.append(scope);
 const actions=el("div",undefined,"actions live-actions");
 if(profile.status==="DRAFT")actions.append(btn("Έγκριση δημόσιου πλάνου",()=>action("profile",{action:"approve"})));
 if(profile.status==="APPROVED")actions.append(btn("Εκτέλεση δημόσιου ελέγχου",()=>action("audit",{})),btn("Ανάκληση έγκρισης",()=>action("profile",{action:"revoke"}),true));
 c.append(actions);return c;
}
function allChecks(run){return (run?.result?.pages||[]).flatMap(p=>(p.checks||[]).map(c=>({...c,url:p.url})));}
function metric(label,value,detail){
 const c=card(el("div",label,"label"),el("div",String(value),"value"),el("small",detail));c.classList.add("metric");return c;
}
function overview(){
 const root=el("div");root.append(title("Επισκόπηση λειτουργιών","Πραγματικά στοιχεία από τους δημόσιους ελέγχους."));
 const latest=runs[0],checksRun=allChecks(latest);
 const grid=el("div",undefined,"grid metrics");
 grid.append(metric("Καταστήματα",profile?1:0,"Καταχωρισμένα"),metric("Εκτελέσεις",runs.length,"Τελευταίες 20"),
  metric("Αποτυχίες",checksRun.filter(c=>c.status==="FAIL").length,"Τελευταία εκτέλεση"),
  metric("Ελλιπείς έλεγχοι",checksRun.filter(c=>c.status==="INCOMPLETE").length,"Τελευταία εκτέλεση"));
 root.append(grid);
 const split=el("div",undefined,"grid split");split.append(profileCard(),card(el("h2","Κατάσταση έκδοσης"),pill("Χωρίς έγκριση"),el("p","Οι δημόσιες παρατηρήσεις δεν πιστοποιούν το προϊόν.","live-scope")));root.append(split);
 if(latest)root.append(el("p","Τελευταία εκτέλεση · "+fmt(latest.createdAt),"live-scope"),link("Άνοιγμα αναφορών","#reports"));
 return root;
}
function exportRun(run){
 const url=URL.createObjectURL(new Blob([JSON.stringify(run,null,2)],{type:"application/json"}));
 const a=link("","");a.href=url;a.download="qa-public-"+run.id+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function reportCard(run){
 const c=card(el("h3",fmt(run.createdAt)),pill(run.status));c.classList.add("live-run");
 for(const p of run.result?.pages||[]){
  const d=el("details");d.append(el("summary",p.url),el("p","HTTP "+(p.httpStatus??"—")+" · "+p.elapsedMs+" ms · "+p.bytes+" bytes"));
  if(p.sha256)d.append(el("p","SHA-256: "+p.sha256,"code"));
  for(const x of p.checks||[]){const row=el("div",undefined,"keyval");row.append(el("span",checks[x.id]||x.id),pill(x.status));d.append(row,el("p",x.detail));}
  c.append(d);
 }
 c.append(el("p","Πιστοποίηση έκδοσης · Δεν πραγματοποιήθηκε","muted"),btn("Εξαγωγή JSON",()=>exportRun(run),true));return c;
}
function render(){
 const page=location.hash.slice(1)||"overview",p=Object.hasOwn(names,page)?page:"overview";
 $("page-title").textContent=names[p];for(const n of document.querySelectorAll("[data-page]")) {
  if(n.dataset.page===p)n.setAttribute("aria-current","page");else n.removeAttribute("aria-current");
 }
 const view=$("view");view.replaceChildren();
 if(!loaded){view.append(el("p","Δεν υπάρχουν διαθέσιμα δεδομένα σύνδεσης.","empty"));return;}
 if(p==="overview"){view.append(overview());return;}
 if(p==="clients"){view.append(title("Κατάλογος πελατών","Καταχώριση και έγκριση του δημόσιου πλάνου."),profileCard());return;}
 if(p==="runs"||p==="reports"){
  view.append(title(names[p],p==="runs"?"Ιστορικό πραγματικών μετρήσεων.":"Αποθηκευμένα αποτελέσματα και τεκμήρια."));
  if(!runs.length)view.append(el("p","Δεν υπάρχουν εκτελέσεις ακόμη.","empty"),link("Μετάβαση στους πελάτες","#clients"));
  for(const r of runs)view.append(reportCard(r));return;
 }
 view.append(title("Ευρήματα","Αποτυχίες και ελλιπείς παρατηρήσεις της τελευταίας εκτέλεσης."));
 const found=allChecks(runs[0]).filter(c=>c.status!=="PASS");
 if(!found.length)view.append(el("p",runs.length?"Δεν καταγράφηκαν αποτυχίες στο συγκεκριμένο εύρος.":"Δεν υπάρχουν αποτελέσματα ακόμη.","empty"));
 for(const c of found)view.append(card(el("h3",checks[c.id]||c.id),pill(c.status),el("p",c.url),el("p",c.detail)));
}
$("refresh").onclick=()=>{msg("");refresh();};window.addEventListener("hashchange",()=>{msg("");render();});
refresh();
