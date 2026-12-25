import { buildReportIntelligence } from './report-intelligence.mjs';
import fs from 'node:fs';
const tokens=JSON.parse(fs.readFileSync(new URL('./design-tokens.json',import.meta.url),'utf8'));
const css=fs.readFileSync(new URL('./premium-report.css',import.meta.url),'utf8');
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=c=>c.identity||c.name;
const scenario=c=>c.scope?.id||c.name;
const pct=(n,d)=>d?Math.round(n/d*100):null;
const percent=(n,d)=>d?pct(n,d)+'%':'—';
const fraction=(n,d)=>d?100*n/d:0;
const statuses=['expected','unexpected','skipped','flaky'];
const color=['pass','fail','skip','warning'];
const order=['CHECKOUT-ENTRY','CHECKOUT-FORM','CART-SKU','CART-VARIANT','CART-SUBTOTAL','CART-CURRENCY','CART-QUANTITY'];
const coverOrder=['CHECKOUT-ENTRY','CHECKOUT-FORM','CART-VARIANT','CART-SUBTOTAL','CART-SKU','CART-CURRENCY','CART-QUANTITY'];
const rank=(list,code)=>list.includes(code)?list.indexOf(code):list.length;
// Exact decimal subtraction, never invent a value from a missing observation.
function decimalDifference(actual,expected){
 const parse=v=>{const m=/^(-?)(\d{1,15})(?:\.(\d{1,6}))?$/.exec(String(v??''));return m&&{negative:m[1]==='-',whole:m[2],decimal:m[3]||''};};
 const a=parse(actual),e=parse(expected);if(!a||!e)return null;
 const scale=Math.max(2,a.decimal.length,e.decimal.length);
 const int=x=>BigInt(x.whole+x.decimal.padEnd(scale,'0'))*(x.negative?-1n:1n);
 const d=int(a)-int(e), abs=(d<0n?-d:d).toString().padStart(scale+1,'0');
 return (d<0n?'-':d>0n?'+':'')+abs.slice(0,-scale)+'.'+abs.slice(-scale);
}
export function renderPremium(data,lang='en'){
 if(!['en','el'].includes(lang)||!data.client||!Array.isArray(data.coverage)||!Array.isArray(data.failures)||!Array.isArray(data.manual)||!data.history?.length) throw Error('Invalid report input');
 const el=lang==='el', L=(en,gr)=>el?gr:en;
 if(data.coverage.some(c=>c.site!==data.client))throw Error('Foreign client coverage');
 const run=data.history.at(-1);
 if(run.runKey!==data.runKey)throw Error('Run mismatch');
 const counts=['passed','failed','skipped','flaky'].map(k=>run[k]);
 if(counts.some(n=>!Number.isSafeInteger(n)||n<0))throw Error('Invalid counts');
 const [pass,fail,skip,flaky]=counts, executed=pass+fail+flaky,total=executed+skip;
 if(data.coverage.length!==total)throw Error('Coverage total mismatch');
 const intelligence=buildReportIntelligence(data,lang);
 const profiles=[...new Set(data.coverage.map(c=>c.project))];
 const profile=p=>({desktop:'Chromium desktop',mobile:'Chromium Pixel 7 ('+L('emulated','εξομοίωση')+')'}[p]||p);
 const scenarios=[...new Set(data.coverage.map(scenario))];
 const groups=[...intelligence.groups].sort((a,b)=>rank(order,a.code)-rank(order,b.code));
 const groupFor=id=>groups.find(g=>g.cases.some(c=>c.id===id));
 const labels=[L('PASS','ΕΠΙΤΥΧΙΑ'),L('FAIL','ΑΠΟΤΥΧΙΑ'),L('SKIP','ΠΑΡΑΛΕΙΨΗ'),L('FLAKY','ΑΣΤΑΘΕΣ')];
 const status=s=>labels[statuses.indexOf(s)]||'—';
 const reason=c=>c?.reason?.includes('OUT-OF-SCOPE')?L('Out of scope','Εκτός ανάθεσης'):c?.reason?.includes('BLOCKED')?L('Access blocked','Φραγή πρόσβασης'):c?.reason?L('See technical evidence','Βλ. τεχνικά στοιχεία'):'—';
 const notTested=L('NOT TESTED','ΔΕΝ ΕΛΕΓΧΘΗΚΕ');
 const statusClass=x=>['pass','fail','skip','flaky'][labels.indexOf(x)]||(x===notTested?'not-tested':'');
 const table=(headers,rows,numeric=[])=>'<table><thead><tr>'+headers.map((x,i)=>'<th'+(numeric.includes(i)?' class="num"':'')+'>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>'<td class="'+(numeric.includes(i)?'num ':'')+statusClass(x)+'">'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const notice=(x,warning=false)=>'<div class="notice'+(warning?' warn':'')+'">'+esc(x)+'</div>';
 const empty=()=>notice(L('No recorded data','Δεν υπάρχουν καταγεγραμμένα δεδομένα'));
 const P=x=>'<p>'+esc(x)+'</p>';
 const label=x=>'<span class="label">'+esc(x)+'</span>';
 const kpi=(v,l)=>'<div><div class="kpi-value">'+esc(v)+'</div><div class="kpi-label">'+esc(l)+'</div></div>';
 const count=(arr)=>statuses.map(s=>arr.filter(c=>c.status===s).length);
 const bar=(ns,max)=>'<div class="bar" aria-hidden="true">'+ns.map((n,i)=>'<span style="width:'+fraction(n,max)+'%;background:var(--'+color[i]+')"></span>').join('')+'</div>';
 const legend=ns=>'<div class="legend">'+ns.map((n,i)=>'<span><i class="swatch" style="background:var(--'+color[i]+')"></i>'+esc(n+' '+labels[i])+'</span>').join('')+'</div>';
 const h=(x)=>'<h2>'+esc(x)+'</h2>';
 const metric=(title,n,d,col)=>'<div class="metric"><div><span>'+esc(title)+' · '+n+'/'+d+'</span><strong style="color:var(--'+col+')">'+percent(n,d)+'</strong></div><div class="bar"><span style="background:var(--'+col+');width:'+fraction(n,d)+'%"></span></div></div>';
 const impact=g=>({
 'CHECKOUT-ENTRY':L('Buyers may be blocked before checkout.','Οι αγοραστές μπορεί να μην μπορούν να προχωρήσουν στο checkout.'),
 'CHECKOUT-FORM':L('Buyers may be unable to complete the checkout form.','Οι αγοραστές μπορεί να μην μπορούν να συμπληρώσουν τη φόρμα.'),
 'CART-VARIANT':L('Buyer may purchase the wrong variant.','Ο αγοραστής μπορεί να αγοράσει λάθος παραλλαγή.'),
 'CART-SKU':L('Incorrect or empty cart may prevent purchase.','Λανθασμένο ή κενό καλάθι μπορεί να εμποδίσει την αγορά.'),
 'CART-SUBTOTAL':L('Incorrect displayed price; charged amount not established.','Λανθασμένη εμφανιζόμενη τιμή· δεν τεκμηριώνεται η χρέωση.'),
 'CART-CURRENCY':L('Buyer may see the wrong currency.','Ο αγοραστής μπορεί να δει λάθος νόμισμα.'),
 'CART-QUANTITY':L('Buyer may receive the wrong quantity.','Ο αγοραστής μπορεί να παραλάβει λάθος ποσότητα.')
 }[g.code]||L('Impact requires human review.','Ο αντίκτυπος απαιτεί ανθρώπινη αξιολόγηση.'));
 const manual=data.manual.map((b,i)=>({...b,id:'M-'+String(i+1).padStart(3,'0'),group:b.source?groupFor(b.source):null}));
 for(const b of manual)if(b.source&&!b.group)throw Error('Unmatched manual source');
 const manualDecision=b=>({confirmed:L('Confirmed','Επιβεβαιωμένο'),'needs-retest':L('Needs retest','Απαιτείται επανέλεγχος'),'not-a-bug':L('Not a bug','Δεν είναι σφάλμα')}[b.decision]||L('Not reviewed','Χωρίς αξιολόγηση'));
 const decision=intelligence.decision==='NO-GO'?'NO-GO':L('REVIEW REQUIRED','ΑΠΑΙΤΕΙΤΑΙ ΕΛΕΓΧΟΣ');
 const provisional=L('Provisional recommendation. Human release decision required.','Προσωρινή σύσταση. Απαιτείται ανθρώπινη απόφαση κυκλοφορίας.');
 const demo=data.synthetic===true?'SYNTHETIC DEMO · '+L('NOT A REAL CUSTOMER','ΟΧΙ ΠΡΑΓΜΑΤΙΚΟΣ ΠΕΛΑΤΗΣ'):L('Client audit','Έλεγχος πελάτη');
 const limitation=L('Scope limited to recorded scenarios. Real payments and full store functionality are not certified. Issue groups are not verified unique root causes.','Η κάλυψη περιορίζεται στα καταγεγραμμένα σενάρια. Δεν πιστοποιούνται πραγματικές πληρωμές ή ολόκληρο το κατάστημα. Οι ομάδες δεν αποτελούν επαληθευμένες μοναδικές αιτίες.');
 const revenue=L('Revenue exposure not estimated; no validated commercial exposure supplied.','Δεν εκτιμήθηκε οικονομική έκθεση· δεν παρέχονται επαληθευμένα εμπορικά στοιχεία.');
 const ref='QAW-'+String(data.runKey).slice(0,12);
 const printRef=String(data.runKey).replace(/[^a-zA-Z0-9]/g,'').slice(0,12);
 const printMetadata='@page{@top-right{content:'+JSON.stringify(L('QA AUDIT','ΕΛΕΓΧΟΣ QA'))+'}@bottom-left{content:'+JSON.stringify('QA WORKSTATION'+(data.synthetic===true?' · SYNTHETIC DEMO':'')+' · QAW-'+printRef)+'}}@page:first{@top-right{content:none}}';
 const sections=[];
 const add=(id,title,body,cover=false)=>sections.push({id,title,body,cover});
 const top=[...groups].sort((a,b)=>rank(coverOrder,a.code)-rank(coverOrder,b.code)).slice(0,3);
 const actionList=top.map(g=>'<div><strong>'+esc(g.code)+'</strong><br>'+esc(g.action)+'</div>').join('');
 const kpis='<div class="kpi-strip">'+[
 [total,L('Planned','Πλάνο')],[executed,L('Executed','Εκτελέστηκαν')],[percent(executed,total),L('Coverage','Κάλυψη')],[percent(pass,executed),L('Pass rate','Επιτυχία')],[flaky,L('Flaky','Ασταθή')],[profiles.length,L('Profiles','Προφίλ')],[groups.length,L('Issue groups','Ομάδες')],[manual.length,L('Manual findings','Χειροκ. ευρήματα')]
 ].map(([v,l])=>kpi(v,l)).join('')+'</div>';
 const decisionPanel='<div class="decision'+(decision==='NO-GO'?'':' review')+'"><strong>'+esc(decision)+'</strong><span>'+esc(provisional)+'</span></div>';
 const linkedCount=manual.filter(b=>b.group).length;
 const summary=L(executed+' of '+total+' planned cases executed; '+pass+' passed, '+fail+' failed, '+skip+' skipped and '+flaky+' flaky. '+groups.length+' automated issue groups; '+manual.length+' '+(manual.length===1?'manual finding':'manual findings')+' ('+linkedCount+' linked to automated groups).', 'Εκτελέστηκαν '+executed+' από '+total+' προγραμματισμένες δοκιμές· '+pass+' επιτυχίες, '+fail+' αποτυχίες, '+skip+' παραλείψεις και '+flaky+' ασταθείς. '+groups.length+' ομάδες αυτοματοποιημένων ευρημάτων· '+manual.length+' '+(manual.length===1?'χειροκίνητο εύρημα':'χειροκίνητα ευρήματα')+' ('+linkedCount+' '+(linkedCount===1?'συνδέεται':'συνδέονται')+' με αυτοματοποιημένες ομάδες).');
 const coverTitle=L('Checkout quality audit','Έλεγχος ποιότητας checkout');
 add('cover',coverTitle,'<div class="hero"><div class="hero-inner"><div class="hero-top"><span>QA WORKSTATION</span><span class="demo">'+esc(demo)+'</span></div>'+label(L('Executive audit dashboard · ecommerce QA','Σύνοψη ελέγχου · ποιότητα ηλεκτρονικού εμπορίου'))+'<h1>'+esc(coverTitle)+'</h1><div class="meta"><div>'+label(L('Customer / website','Πελάτης / ιστότοπος'))+esc(data.client)+'</div><div>'+label(L('Audit date (UTC)','Ημερομηνία (UTC)'))+esc(run.t)+'</div><div>'+label(L('Report reference','Κωδικός αναφοράς'))+esc(ref)+'</div></div><div class="decision-row"><div class="gauge" style="--coverage:'+fraction(executed,total)+'%;--score:'+fraction(pass,executed)+'%"><div class="ring"></div><div class="ring inner"></div><div class="gauge-label"><strong>'+percent(pass,executed)+'</strong>'+esc(L('QA SCORE','ΒΑΘΜΟΛΟΓΙΑ QA'))+'<br>'+pass+'/'+executed+' '+esc(L('passed','επιτυχίες'))+'</div></div><div>'+label(L('Release recommendation','Σύσταση κυκλοφορίας'))+decisionPanel+P(L(fail+' of '+executed+' executed cases failed.',fail+' από '+executed+' εκτελεσμένες δοκιμές απέτυχαν.'))+'<div class="caption">'+esc(L('Outer ring: execution coverage','Εξωτερικός δακτύλιος: κάλυψη'))+' '+percent(executed,total)+' · '+executed+'/'+total+'<br>'+esc(L('Inner ring: pass rate','Εσωτερικός δακτύλιος: επιτυχία'))+' '+percent(pass,executed)+' · '+pass+'/'+executed+'</div></div></div></div></div><div class="cover-content">'+label(L('Evidence of work performed','Τεκμηρίωση εκτελεσμένης εργασίας'))+bar(counts,total)+legend(counts)+kpis+'<div class="cols"><div>'+label(L('Top findings by potential impact','Κύρια ευρήματα κατά δυνητικό αντίκτυπο'))+(top.map(g=>'<div class="top-finding"><strong>'+esc(g.code+' · '+g.title)+'</strong>'+esc(g.profiles.length+'/'+profiles.length+' · '+impact(g))+'</div>').join('')||P(L('No automated failure groups recorded.','Δεν καταγράφηκαν αυτοματοποιημένες ομάδες αποτυχίας.')))+'</div><div>'+label(L('Business impact','Επιχειρησιακός αντίκτυπος'))+P(revenue)+label(L('Audit scope','Πεδίο ελέγχου'))+P(L(scenarios.length+' scenarios on '+profiles.length+' profiles.',scenarios.length+' σενάρια σε '+profiles.length+' προφίλ.'))+'<p class="compact">'+esc(limitation)+'</p></div></div>'+label(L('Immediate next actions','Άμεσες επόμενες ενέργειες'))+'<div class="actions">'+(actionList||'<div>'+esc(L('Review coverage before release.','Ελέγξτε την κάλυψη πριν την κυκλοφορία.'))+'</div>')+'</div></div>',true);
 add('summary',L('Executive summary','Εκτελεστική σύνοψη'),P(data.client+' · '+run.t)+P(summary)+P(limitation));
 add('score',L('Score, coverage and outcomes','Βαθμολογία, κάλυψη και αποτελέσματα'),'<div class="metrics">'+metric(L('Execution coverage','Κάλυψη εκτέλεσης'),executed,total,'ink')+metric(L('Pass rate','Ποσοστό επιτυχίας'),pass,executed,'pass')+metric(L('Failure rate','Ποσοστό αποτυχίας'),fail,executed,'fail')+'</div>'+label(L('Results by profile','Αποτελέσματα ανά προφίλ'))+table([L('Profile','Προφίλ'),L('Executed','Εκτέλεση'),L('Passed','Επιτυχία'),L('Failed','Αποτυχία'),L('Skipped','Παράλ.'),L('Flaky','Ασταθή'),L('Rate','Ποσοστό')],profiles.map(p=>{const [a,b,c,d]=count(data.coverage.filter(x=>x.project===p));return[profile(p),a+b+d,a,b,c,d,percent(a,a+b+d)];}),[1,2,3,4,5,6]));
 add('release',L('Release recommendation','Σύσταση κυκλοφορίας'),decisionPanel+table([L('Observation','Παρατήρηση'),L('Outcome','Αποτέλεσμα')],[[L('Failed / flaky cases','Αποτυχημένες / ασταθείς δοκιμές'),fail+' / '+flaky],[L('Skipped cases','Παραλειφθείσες δοκιμές'),skip],[L('Warnings','Προειδοποιήσεις'),run.warns],[L('Real payments and full store','Πραγματικές πληρωμές και κατάστημα'),notTested]])+notice(limitation));
 add('impact',L('Business impact','Επιχειρησιακός αντίκτυπος'),P(revenue)+(groups.length||manual.length?table([L('Finding','Εύρημα'),L('Potential impact','Δυνητικός αντίκτυπος'),L('Profiles / link','Προφίλ / σύνδεση')],[...groups.map(g=>[g.code,impact(g),g.profiles.map(profile).join(', ')]),...manual.map(b=>[b.id,b.impact,b.group?.code||b.context||'—'])]):empty()));
 const severity=L('Not assessed','Δεν αξιολογήθηκε');
 add('findings',L('Findings overview','Επισκόπηση ευρημάτων'),(groups.length||manual.length?table([L('ID','Κωδικός'),L('Finding','Εύρημα'),L('Type / link','Τύπος / σύνδεση'),L('Profiles','Προφίλ'),L('Severity','Σοβαρότητα')],[...groups.map(g=>[g.code,g.title,L('Automated','Αυτοματοποιημένο'),g.profiles.length+'/'+profiles.length,severity]),...manual.map(b=>[b.id,b.title,manualDecision(b)+(b.group?' · '+b.group.code:''),b.context||'—',severity])]):empty())+P(L('Groups combine recorded failing checks; linked manual evidence does not establish an additional root cause. Severity has not been assigned.','Οι ομάδες συνδυάζουν καταγεγραμμένες αποτυχίες· η συνδεδεμένη χειροκίνητη τεκμηρίωση δεν αποδεικνύει επιπλέον αιτία. Δεν έχει αποδοθεί σοβαρότητα.'))+(groups.length?label(L('Affected profiles per automated issue group','Επηρεαζόμενα προφίλ ανά ομάδα'))+'<div class="chart">'+groups.map(g=>'<div class="chart-row"><span>'+esc(g.code)+'</span><div class="bar"><span style="background:var(--fail);width:'+fraction(g.profiles.length,profiles.length)+'%"></span></div><span class="value">'+g.profiles.length+'/'+profiles.length+'</span></div>').join('')+'</div>':''));
 const panels=(expected,actual)=>'<div class="panels"><div class="panel expected">'+label(L('Expected','Αναμενόμενο'))+esc(expected)+'</div><div class="panel actual">'+label(L('Actual','Πραγματικό'))+esc(actual)+'</div></div>';
 const findingHead=(id,title,kind)=>'<div class="finding-head"><div class="finding-meta">'+label(id)+label(kind+' · '+severity)+'</div><h2>'+esc(title)+'</h2></div>';
 const detail=(b)=>'<article class="finding">'+findingHead(b.id,b.title,L('Manual','Χειροκίνητο')+' · '+manualDecision(b))+'<div class="cols"><div>'+label(L('What was found','Τι διαπιστώθηκε'))+P(b.steps)+(b.context?P(b.context):'')+'</div>'+panels(b.expected,b.actual)+'</div><div class="cols context"><div>'+label(L('Business implication','Επιχειρησιακή συνέπεια'))+P(b.impact)+'</div><div>'+label(L('Recommended correction','Προτεινόμενη διόρθωση'))+P(b.group?b.group.code+' · '+b.group.action:L('Review and retest manually.','Αξιολόγηση και χειροκίνητος επανέλεγχος.'))+'</div></div>'+ (b.evidenceApproved===true&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(b.image||'')?'<figure class="evidence"><div class="caption">'+esc('E-'+b.id.slice(2)+' · '+b.id+' · '+(b.context||b.title))+'</div><div class="frame"><img alt="'+esc(b.title)+'" src="'+esc(b.image)+'"></div><figcaption>'+esc(L('Approved original screenshot. Supports ','Εγκεκριμένο πρωτογενές στιγμιότυπο. Τεκμηριώνει ')+b.id+(b.group?' · '+b.group.code:''))+'</figcaption></figure>':'')+'</article>';
 const unique=xs=>[...new Set(xs.map(x=>x===''?L('(empty value)','(κενή τιμή)'):x??'—'))].join(' · ');
 const automatic=(g)=>'<article class="finding">'+findingHead(g.code,g.title,L('Automated','Αυτοματοποιημένο'))+'<div class="cols"><div>'+label(L('What was found','Τι διαπιστώθηκε'))+P(g.title+' · '+g.cases.length+' '+L('recorded cases','καταγεγραμμένες δοκιμές'))+P(manual.filter(b=>b.group===g).map(b=>b.id).join(', ')||'')+'</div>'+panels(unique(g.cases.map(c=>c.expected)),unique(g.cases.map(c=>c.actual)))+'</div><div class="compact context">'+label(L('By profile','Ανά προφίλ'))+esc(g.cases.map(c=>profile(c.profile)+' · '+c.scenario+' · '+status(c.status)+' · '+(c.actual??L('Observation unavailable','Χωρίς καταγεγραμμένη τιμή'))).join(' | '))+'</div><div class="cols context"><div>'+label(L('Business implication','Επιχειρησιακή συνέπεια'))+P(impact(g))+'</div><div>'+label(L('Recommended correction','Προτεινόμενη διόρθωση'))+P(g.action)+'</div></div></article>';
 const linked=new Set(manual.map(b=>b.group).filter(Boolean));
 add('detail',L('Findings in detail','Αναλυτικά ευρήματα'),(manual.map(detail).join('')+[...linked,...groups.filter(g=>!linked.has(g))].map(automatic).join('')||empty())+notice(L('Original automated logs are retained separately for authorized technical review. No screenshot is assumed for automated findings.','Τα πρωτογενή αυτοματοποιημένα logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο. Δεν υποτίθεται ύπαρξη screenshot για αυτοματοποιημένα ευρήματα.')));
 const matrix=scenarios.map(id=>{const cs=data.coverage.filter(c=>scenario(c)===id);return[id,...profiles.map(p=>{const matches=cs.filter(c=>c.project===p);return matches.map(c=>status(c.status)).join(' / ')||'—';}),[...new Set(cs.map(c=>groupFor(key(c))?.code|| (c.status==='skipped'?reason(c):'')).filter(Boolean))].join(', ')||'—'];});
 // Chunk profile columns: never squeeze arbitrary profile counts onto one physical page.
 const matrixTables=profiles.length?Array.from({length:Math.ceil(profiles.length/4)},(_,i)=>{const pp=profiles.slice(i*4,i*4+4);return table([L('Scenario','Σενάριο'),...pp.map(profile),L('Group / reason','Ομάδα / αιτία')],matrix.map(r=>[r[0],...r.slice(i*4+1,i*4+1+pp.length),r.at(-1)]));}).join(''):empty();
 add('compatibility',L('Browser and device compatibility','Συμβατότητα browsers και συσκευών'),matrixTables+P(L('Profiles are the recorded execution environments. Emulation is not a physical device test. Cross-profile failures are not proof of a shared root cause.','Τα προφίλ είναι τα καταγεγραμμένα περιβάλλοντα εκτέλεσης. Η εξομοίωση δεν είναι δοκιμή φυσικής συσκευής. Οι κοινές αποτυχίες δεν αποδεικνύουν κοινή αιτία.')));
 add('journey',L('Customer journey','Διαδρομή πελάτη'),(groups.length?table([L('Recorded check','Καταγεγραμμένος έλεγχος'),L('Observation','Παρατήρηση'),L('Affected profiles','Επηρεαζόμενα προφίλ')],groups.map(g=>[g.code,g.title,g.profiles.length+'/'+profiles.length])):empty())+P(L('No unrecorded stage is assumed to have passed.','Καμία μη καταγεγραμμένη φάση δεν θεωρείται επιτυχής.')));
 const fin=intelligence.financial.map(f=>[f.code+' · '+(f.currency??'—'),profile(f.profile),f.expected,f.actual,f.code==='CART-SUBTOTAL'?decimalDifference(f.actual,f.expected):f.actual!=null&&f.expected!=null?(f.actual===f.expected?'0':L('Mismatch','Διαφορά')):null,status(f.status)]);
 const pricingRows=(data.pricing||[]).flatMap(c=>{
  if(c.site!==data.client)throw Error('Foreign client pricing');
  return (c.rows||[]).map(r=>({id:c.id,project:profile(c.project),...r}));
 });
 const money=n=>Number.isSafeInteger(n)?(n/100).toFixed(2):null;
 const priceLabels={subtotal:L('Subtotal','Υποσύνολο'),discount:L('Discounts','Εκπτώσεις'),net:L('Net amount','Καθαρή αξία'),vat:L('VAT','ΦΠΑ'),shipping:L('Shipping','Μεταφορικά'),total:L('Order total','Σύνολο παραγγελίας')};
 const pricingTable=pricingRows.length?h(L('Recorded UI and API pricing','Καταγεγραμμένες τιμές UI και API'))+table([L('Case / field','Δοκιμή / πεδίο'),L('Profile','Προφίλ'),L('Expected','Αναμεν.'),'UI','API',L('Status','Κατάσταση')],pricingRows.map(r=>[r.id+' · '+(priceLabels[r.field]||r.field),r.project,money(r.expected),money(r.ui),money(r.api),[r.expected,r.ui,r.api].every(Number.isSafeInteger)?status(r.ui===r.expected&&r.api===r.expected?'expected':'unexpected'):notTested]),[2,3,4]):'';
 const absent=['vat','discount','shipping','total'].filter(k=>!pricingRows.some(r=>r.field===k&&[r.expected,r.ui,r.api].every(Number.isSafeInteger))).map(k=>[priceLabels[k],'—','—','—','—',notTested]);
 add('financial',L('Financial accuracy','Οικονομική ακρίβεια'),P(L('Recorded financial failures against the approved baseline; difference is actual minus expected.','Καταγεγραμμένες οικονομικές αποτυχίες έναντι της εγκεκριμένης βάσης· διαφορά = πραγματικό μείον αναμενόμενο.'))+table([L('Check','Έλεγχος'),L('Profile','Προφίλ'),L('Expected','Αναμεν.'),L('Actual','Πραγματ.'),L('Diff.','Διαφ.'),L('Status','Κατάσταση')],[...fin,...absent],[2,3,4])+pricingTable+notice(L('Not tested means not established by this checkout evidence. Amount actually charged was not certified.','Δεν ελέγχθηκε σημαίνει ότι δεν τεκμηριώνεται από αυτά τα στοιχεία checkout. Δεν πιστοποιείται η πραγματική χρέωση.')));
 const perScenario=scenarios.map(s=>[s,count(data.coverage.filter(c=>scenario(c)===s))]);
 const max=Math.max(1,...perScenario.map(([,ns])=>ns.reduce((a,b)=>a+b,0)));
 const skipped=data.coverage.filter(c=>c.status==='skipped');
 add('coverage',L('Test coverage and execution','Κάλυψη και εκτέλεση δοκιμών'),P(summary)+legend(counts)+'<div class="chart">'+perScenario.map(([id,ns])=>'<div class="chart-row"><span>'+esc(id)+'</span>'+bar(ns,max)+'<span class="value">'+ns.reduce((a,b)=>a+b,0)+'</span></div>').join('')+'</div>'+(skipped.length?table([L('Skipped scenario','Παράλειψη'),L('Cases','Δοκιμές'),L('Reason','Αιτία')],[...new Set(skipped.map(scenario))].map(s=>[s,skipped.filter(c=>scenario(c)===s).length,[...new Set(skipped.filter(c=>scenario(c)===s).map(reason))].join(', ')]),[1]):''));
 add('remediation',L('Remediation roadmap','Πλάνο αποκατάστασης'),P(L('Suggested order by purchase journey; severity and priority require human review.','Προτεινόμενη σειρά βάσει διαδρομής αγοράς· η σοβαρότητα και προτεραιότητα απαιτούν ανθρώπινη αξιολόγηση.'))+(groups.length?table([L('Finding','Εύρημα'),L('Why it matters','Γιατί έχει σημασία'),L('Correction','Διόρθωση'),L('Retest','Επανέλεγχος')],groups.map(g=>[g.code,impact(g),g.action,[...new Set(g.cases.map(c=>c.scenario))].join(', ')+' · '+g.cases.length])):empty()));
 add('retest',L('Retest results','Αποτελέσματα επανελέγχου'),notice(L('No independently verified retest supplied.','Δεν παρέχεται ανεξάρτητα επαληθευμένος επανέλεγχος.'))+(groups.length?table([L('Finding','Εύρημα'),L('Cases','Δοκιμές'),L('Original result','Αρχικό αποτέλεσμα'),L('Retest result','Επανέλεγχος')],groups.map(g=>[g.code,g.cases.length,[...new Set(g.cases.map(c=>status(c.status)))].join(' / '),L('Awaiting','Εκκρεμεί')]),[1]):''));
 add('limitations',L('What remains unverified','Τι παραμένει ανεπιβεβαίωτο'),'<ul>'+[limitation,revenue,L('Skipped cases, root causes, physical devices and commercial exposure require separate evidence.','Οι παραλείψεις, αιτίες, φυσικές συσκευές και εμπορική έκθεση απαιτούν χωριστά στοιχεία.')].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
 add('appendix',L('Technical appendix','Τεχνικό παράρτημα'),table([L('Scenario','Σενάριο'),L('Group / reason','Ομάδα / αιτία'),L('Pass','Επιτ.'),L('Fail','Αποτ.'),L('Skip','Παρ.'),L('Flaky','Αστ.'),L('Attempts','Προσπ.')],perScenario.map(([s,ns],i)=>[s,matrix[i].at(-1),...ns,data.coverage.filter(c=>scenario(c)===s).reduce((a,c)=>a+(Number.isSafeInteger(c.attempts)?c.attempts:0),0)]),[2,3,4,5,6])+P(L('Per-profile results are in the compatibility matrix. Original logs are retained separately for authorized review.','Τα αποτελέσματα ανά προφίλ βρίσκονται στον πίνακα συμβατότητας. Τα πρωτογενή logs διατηρούνται χωριστά για εξουσιοδοτημένο έλεγχο.')));
 add('conclusion',L('Conclusions and next steps','Συμπεράσματα και επόμενα βήματα'),'<ul>'+[L('Fix and retest recorded failures.','Διορθώστε και επανελέγξτε τις καταγεγραμμένες αποτυχίες.'),L('Review findings and assign severity before release.','Αξιολογήστε τα ευρήματα και αποδώστε σοβαρότητα πριν την κυκλοφορία.'),L('Extend scope only with agreed evidence.','Επεκτείνετε την κάλυψη μόνο με συμφωνημένη τεκμηρίωση.')].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+notice(limitation,true));
 add('delivery',L('Delivery information','Πληροφορίες παράδοσης'),'<div class="meta"><div>'+label(L('Customer','Πελάτης'))+esc(data.client)+'</div><div>'+label(L('Report','Αναφορά'))+esc(coverTitle)+'</div><div>'+label(L('Reference','Κωδικός'))+esc(ref)+'</div><div>'+label(L('Audit date','Ημερομηνία'))+esc(run.t)+'</div><div>'+label(L('Profiles','Προφίλ'))+esc(profiles.map(profile).join(', '))+'</div><div>'+label(L('Status','Κατάσταση'))+esc(demo)+'</div></div>');
 const pageGroups=[['cover'],['summary','score','release'],['impact','findings'],['detail'],['compatibility','journey'],['financial','coverage'],['remediation','retest','limitations'],['appendix','conclusion','delivery']];
 const vars={...Object.fromEntries(Object.entries(tokens.color).filter(([,v])=>typeof v==='string')),...tokens.color.status};
 return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; font-src data:"><title>'+esc(coverTitle)+'</title><style>:root{'+Object.entries(vars).map(([k,v])=>'--'+k+':'+v).join(';')+'}'+css+printMetadata+'</style></head><body data-premium-version="4">'+pageGroups.map(ids=>'<div class="page-group">'+ids.map(id=>{const s=sections.find(x=>x.id===id);return '<section id="'+id+'" class="premium-page'+(s.cover?' premium-cover':'')+'">'+(s.cover?'':'<h1>'+esc(s.title)+'</h1>')+s.body+'</section>';}).join('')+'</div>').join('')+'</body></html>';
}
