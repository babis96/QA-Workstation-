const $ = id => document.getElementById(id);
const labels = {HTTP:"Απόκριση HTTP", TITLE:"Τίτλος HTML", CART_LINK:"Σύνδεσμος καλαθιού", HTML:"Τύπος περιεχομένου", BODY_LIMIT:"Όριο μεγέθους", FETCH:"Σύνδεση"};
const tones = {PASS:"good",FAIL:"bad",INCOMPLETE:"warn",RUNNING:"warn"};
function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
async function api(path, options) {
  const r = await fetch(path,{cache:"no-store",...options});
  const data = await r.json().catch(()=>({error:"INVALID_RESPONSE"}));
  if (!r.ok) throw Error(data.error || "REQUEST_FAILED");
  return data;
}
function download(run) {
  const blob = new Blob([JSON.stringify(run,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob), a = el("a");
  a.href = url; a.download = "qa-public-" + run.id + ".json"; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function render(runs) {
  const root = $("live-results"); root.replaceChildren();
  if (!runs.length) { root.append(el("p","Δεν υπάρχουν αποθηκευμένες εκτελέσεις.","empty")); return; }
  for (const run of runs) {
    const card = el("article",undefined,"card live-run");
    const header = el("div",undefined,"section-head");
    header.append(el("h3",new Date(run.createdAt).toLocaleString("el-GR")),el("span",run.status,"pill "+(tones[run.status]||"neutral")));
    card.append(header);
    if (run.status === "RUNNING") card.append(el("p","Η εκτέλεση δεν έχει ολοκληρωμένη αναφορά. Ανανέωσε για νεότερη κατάσταση.","info"));
    for (const page of run.result?.pages || []) {
      const details = el("details"), summary = el("summary",page.url);
      details.append(summary);
      details.append(el("p","HTTP "+(page.httpStatus??"—")+" · "+page.elapsedMs+" ms · "+page.bytes+" bytes"));
      if (page.sha256) details.append(el("p","SHA-256: "+page.sha256,"code"));
      if (page.truncated) details.append(el("p","Ελέγχθηκαν μόνο τα πρώτα 2 MiB.","info"));
      const table=el("table"), body=el("tbody");
      for (const c of page.checks) {
        const row=el("tr"); row.append(el("td",labels[c.id]||c.id));
        const cell=el("td");cell.append(el("span",c.status,"pill "+(tones[c.status]||"neutral")));row.append(cell,el("td",c.detail));body.append(row);
      }
      table.append(body); const wrap=el("div",undefined,"table-wrap");wrap.append(table);details.append(wrap);card.append(details);
    }
    card.append(el("p","Πιστοποίηση έκδοσης · Δεν πραγματοποιήθηκε","muted"));
    if (run.status !== "RUNNING") {
      const button=el("button","Εξαγωγή αναφοράς JSON","secondary");button.type="button";button.addEventListener("click",()=>download(run));card.append(button);
    }
    root.append(card);
  }
}
function message(text,error=false){$("live-message").textContent=text;$("live-message").className=error?"live-status notice-error":"live-status";}
async function refresh(){
  try {const data=await api("/api/live/runs");render(data.runs);message("");}
  catch(e){message("Δεν φορτώθηκε το ιστορικό · "+e.message,true);}
}
$("refresh-live").addEventListener("click",refresh);
$("run-live").addEventListener("click",async()=>{
  $("run-live").disabled=true;message("Εκτελείται ο δημόσιος έλεγχος…");
  try{
    await api("/api/live/audit",{method:"POST",headers:{"content-type":"application/json"},body:"{}"});
    await refresh();
  }catch(e){message(e.message==="RATE_LIMIT_60_SECONDS"?"Περίμενε ένα λεπτό πριν από νέο έλεγχο.":"Ο έλεγχος δεν ολοκληρώθηκε · "+e.message,true);}
  finally{$("run-live").disabled=false;}
});
refresh();
