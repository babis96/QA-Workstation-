import resultModelModule from '../lib/qa-result-model.cjs';
import { buildReportIntelligence } from './report-intelligence.mjs';
import {formatMinor,resolveMonetaryContext} from './monetary-value.mjs';
import fs from 'node:fs';
const tokens=JSON.parse(fs.readFileSync(new URL('./design-tokens.json',import.meta.url),'utf8'));
const css=fs.readFileSync(new URL('./premium-report.css',import.meta.url),'utf8');
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=c=>c.identity||c.name;
const scenario=c=>c.scope?.id||c.name;
const pct=(n,d)=>d?Math.round(n/d*100):null;
const percent=(n,d)=>d?pct(n,d)+'%':'—';
const formatAuditDate=(value,lang)=>{if(value==null||value==='')return '—';const date=new Date(value);if(!Number.isFinite(date.getTime()))return String(value??'—');return new Intl.DateTimeFormat(lang==='el'?'el-GR':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date)+' UTC';};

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
 if(data.resultModel)resultModelModule.assertResultView(data.resultModel,data.coverage);
 if(!['en','el'].includes(lang)||!data.client||!Array.isArray(data.coverage)||!Array.isArray(data.failures)||!Array.isArray(data.manual)||!data.history?.length) throw Error('Invalid report input');
 const el=lang==='el', L=(en,gr)=>el?gr:en;
 if(data.coverage.some(c=>c.site!==data.client))throw Error('Foreign client coverage');
 const run=data.history.at(-1);
 const auditDate=formatAuditDate(run.t,lang);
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
 const chartGroups=groups.filter(g=>g.code!=='UNKNOWN');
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
 const brand='<span class="brand-lockup"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>QA WORKSTATION</span></span>';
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
 const manualRecords=data.manual.map((b,i)=>({...b,id:'M-'+String(i+1).padStart(3,'0'),group:b.source?groupFor(b.source):null}));
 const observed=(data.observedFindings||[]).map((b,i)=>({...b,kind:'automated',id:'A-'+String(i+1).padStart(3,'0'),group:null}));
 const manual=[...manualRecords,...observed];
 const manualField=(b,k)=>b.translations?.[lang]?.[k]??b[k]??'—';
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
 const kpis='<div class="kpi-strip primary-kpis">'+[
  [pass,L('Passed','Επιτυχίες'),'pass'],[fail,L('Failed','Αποτυχίες'),'fail'],[skip,L('Skipped','Παραλείψεις'),'skip']
 ].map(([v,l,kind])=>'<div class="status-kpi '+kind+'">'+kpi(v,l)+'</div>').join('')+'</div>'+
 '<div class="kpi-strip secondary-kpis">'+[
  [total,L('Planned','Πλάνο')],[executed,L('Executed','Εκτελέστηκαν')],[percent(executed,total),L('Coverage','Κάλυψη')],
  [flaky,L('Flaky','Ασταθή')],[profiles.length,L('Profiles','Προφίλ')]
 ].map(([v,l])=>kpi(v,l)).join('')+'</div>';
 const decisionPanel='<div class="decision'+(decision==='NO-GO'?'':' review')+'"><strong>'+esc(decision)+'</strong><span>'+esc(provisional)+'</span></div>';
 const summary=L(executed+' of '+total+' planned cases executed; '+pass+' passed, '+fail+' failed, '+skip+' skipped and '+flaky+' flaky. '+groups.length+' automated issue groups; '+manualRecords.length+' manual findings ('+manual.filter(b=>b.group).length+' linked to automated groups).', 'Εκτελέστηκαν '+executed+' από '+total+' προγραμματισμένες δοκιμές. '+pass+' επιτυχίες, '+fail+' αποτυχίες, '+skip+' παραλείψεις και '+flaky+' ασταθείς. '+groups.length+' ομάδες αυτοματοποιημένων ευρημάτων και '+manualRecords.length+' χειροκίνητα ευρήματα.');
 const coverTitle=L('Checkout quality audit','Έλεγχος ποιότητας checkout');
 const sectionLabel=(n,s)=>'<div class="section-label"><span>'+esc(n)+'</span><h2>'+esc(s)+'</h2></div>';
 const approvedImage=manual.find(b=>b.evidenceApproved===true&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(b.image||''));
 const summaryVisual=approvedImage?'<div class="summary-visual">'+sectionLabel('04',L('Visual evidence','Οπτικό τεκμήριο'))+
  '<figure class="evidence"><div class="frame"><img alt="'+esc(manualField(approvedImage,'title'))+'" src="'+esc(approvedImage.image)+'"></div>'+
  '<figcaption>'+esc(L('Approved capture','Εγκεκριμένο στιγμιότυπο')+' · '+approvedImage.id+' · '+manualField(approvedImage,'context'))+'</figcaption></figure></div>':'';
 const actions=top.map(g=>'<div class="priority-row"><span class="priority-code">'+esc(g.code)+'</span><div><strong>'+esc(g.title)+'</strong><br>'+esc(g.action)+'</div></div>').join('');
 add('cover',coverTitle,'<header class="report-masthead">'+brand+'<span class="report-type">'+esc(demo)+'</span></header>'+
 '<div class="hero"><div class="eyebrow">'+esc(L('Quality & release readiness report','Αναφορά ποιότητας και ετοιμότητας'))+'</div>'+
 '<h1>'+esc(data.client)+'</h1><p class="cover-subtitle">'+esc(coverTitle)+'</p>'+
 '<div class="meta"><div>'+label(L('Audit date (UTC)','Ημερομηνία (UTC)'))+esc(auditDate)+'</div><div>'+label(L('Report reference','Κωδικός αναφοράς'))+esc(ref)+'</div></div>'+
 '</div><div class="cover-overview"><div class="gauge" style="--coverage:'+fraction(executed,total)+'%;--score:'+fraction(pass,executed)+'%">'+
 '<div class="ring"></div><div class="ring inner"></div><div class="gauge-label"><strong>'+percent(pass,executed)+'</strong>'+esc(L('PASS RATE','ΕΠΙΤΥΧΙΑ'))+'</div></div>'+
 '<div>'+label(L('Release recommendation','Σύσταση κυκλοφορίας'))+decisionPanel+P(summary)+
 '<p class="caption">'+esc(L('Rings show execution coverage and pass rate for recorded cases.','Οι δακτύλιοι δείχνουν κάλυψη εκτέλεσης και επιτυχία στις καταγεγραμμένες δοκιμές.'))+'</p></div></div>'+
 '<div class="cover-content">'+sectionLabel('01',L('Recorded results','Καταγεγραμμένα αποτελέσματα'))+kpis+
 sectionLabel('02',L('Priority review actions','Προτεραιότητες ανασκόπησης'))+
 '<div class="priority-list">'+(actions||P(L('Review coverage before release.','Ελέγξτε την κάλυψη πριν την κυκλοφορία.')))+'</div>'+
 sectionLabel('03',L('Scope and limitations','Πεδίο και περιορισμοί'))+
 '<div class="cols equal"><div>'+label(L('Checked','Ελέγχθηκαν'))+P(L(scenarios.length+' scenarios across '+profiles.length+' profiles.',scenarios.length+' σενάρια σε '+profiles.length+' προφίλ.'))+'</div>'+
 '<div>'+label(L('Limitations','Περιορισμοί'))+P(limitation)+'</div></div></div>',true);
 add('summary',L('Executive summary','Εκτελεστική σύνοψη'),P(data.client+' · '+auditDate)+P(summary)+P(limitation)+summaryVisual);
 add('score',L('Score, coverage and outcomes','Βαθμολογία, κάλυψη και αποτελέσματα'),'<div class="metrics">'+metric(L('Execution coverage','Κάλυψη εκτέλεσης'),executed,total,'ink')+metric(L('Pass rate','Ποσοστό επιτυχίας'),pass,executed,'pass')+metric(L('Failure rate','Ποσοστό αποτυχίας'),fail,executed,'fail')+'</div>'+label(L('Results by profile','Αποτελέσματα ανά προφίλ'))+table([L('Profile','Προφίλ'),L('Executed','Εκτέλεση'),L('Passed','Επιτυχία'),L('Failed','Αποτυχία'),L('Skipped','Παράλ.'),L('Flaky','Ασταθή'),L('Rate','Ποσοστό')],profiles.map(p=>{const [a,b,c,d]=count(data.coverage.filter(x=>x.project===p));return[profile(p),a+b+d,a,b,c,d,percent(a,a+b+d)];}),[1,2,3,4,5,6]));
 add('release',L('Release recommendation','Σύσταση κυκλοφορίας'),decisionPanel+table([L('Observation','Παρατήρηση'),L('Outcome','Αποτέλεσμα')],[[L('Failed / flaky cases','Αποτυχημένες / ασταθείς δοκιμές'),fail+' / '+flaky],[L('Skipped cases','Παραλειφθείσες δοκιμές'),skip],[L('Warnings','Προειδοποιήσεις'),run.warns],[L('Real payments and full store','Πραγματικές πληρωμές και κατάστημα'),notTested]])+notice(limitation));
 add('impact',L('Business impact','Επιχειρησιακός αντίκτυπος'),P(revenue)+(groups.length||manual.length?table([L('Finding','Εύρημα'),L('Potential impact','Δυνητικός αντίκτυπος'),L('Profiles / link','Προφίλ / σύνδεση')],[...groups.map(g=>[g.code,impact(g),g.profiles.map(profile).join(', ')]),...manual.map(b=>[b.id,manualField(b,'impact'),b.group?.code||manualField(b,'context')])]):empty()));
 const severity=L('Not assessed','Δεν αξιολογήθηκε');
 const groupOrder=code=>{const i=groups.findIndex(g=>g.code===code);return i<0?null:i+1;};
 const suggestedOrder=(item,index=0)=>{const n=item.group?groupOrder(item.group.code):groupOrder(item.code);return n?String(n):String(groups.length+index+1);};
 add('findings',L('Findings overview','Επισκόπηση ευρημάτων'),P(L('Suggested review order follows the recorded purchase journey. Unreviewed findings have no severity rating, and the sequence is not a severity rating.','Η προτεινόμενη σειρά ελέγχου ακολουθεί την καταγεγραμμένη διαδρομή αγοράς. Τα ευρήματα χωρίς έγκριση δεν έχουν βαθμό σοβαρότητας και η σειρά δεν αποτελεί βαθμό σοβαρότητας.'))+(groups.length||manual.length?table([L('ID','Κωδικός'),L('Finding','Εύρημα'),L('Type / link','Τύπος / σύνδεση'),L('Profiles','Προφίλ'),L('Suggested review order','Προτεινόμενη σειρά ελέγχου'),L('Severity','Σοβαρότητα')],[...groups.map(g=>[g.code,g.title,L('Automated','Αυτοματοποιημένο'),g.profiles.length+'/'+profiles.length,suggestedOrder(g),severity]),...manual.map((b,i)=>[b.id,manualField(b,'title'),(b.kind==='automated'?L('Automated','Αυτοματοποιημένο'):manualDecision(b))+(b.group?' · '+b.group.code:''),manualField(b,'context'),suggestedOrder(b,i),severity])]):empty())+(chartGroups.length?label(L('Affected profiles per automated issue group','Επηρεαζόμενα προφίλ ανά ομάδα'))+'<div class="chart">'+chartGroups.map(g=>'<div class="chart-row"><span>'+esc(g.code)+'</span><div class="bar"><span style="background:var(--fail);width:'+fraction(g.profiles.length,profiles.length)+'%"></span></div><span class="value">'+g.profiles.length+'/'+profiles.length+'</span></div>').join('')+'</div>':''));
 const panels=(expected,actual)=>'<div class="panels"><div class="panel expected">'+label(L('Expected','Αναμενόμενο'))+esc(expected)+'</div><div class="panel actual">'+label(L('Actual','Πραγματικό'))+esc(actual)+'</div></div>';
 const findingHead=(id,title,kind,reviewOrder,assessment=null)=>{
  const levels={low:L('Low','Χαμηλή'),medium:L('Medium','Μέτρια'),high:L('High','Υψηλή'),critical:L('Critical','Κρίσιμη')};
  const reviewed=assessment?.verified===true&&Object.hasOwn(levels,assessment.severity)&&Object.hasOwn(levels,assessment.confidence);
  return '<div class="finding-head"><div class="finding-meta">'+label(id)+label(kind)+
   label(reviewed?L('Severity','Σοβαρότητα')+' · '+levels[assessment.severity]:L('Severity · not assessed','Σοβαρότητα · χωρίς αξιολόγηση'))+
   (reviewed?label(L('Confidence','Εμπιστοσύνη')+' · '+levels[assessment.confidence]):'')+label(reviewOrder)+'</div><h2>'+esc(title)+'</h2></div>';
 };
 const detail=(b,index)=>{const field=k=>manualField(b,k);const untranslated=['title','steps','context','expected','actual','impact'].some(k=>b[k]&&manualField(b,k)===b[k]);const sourceNote=b.sourceLanguage&&b.sourceLanguage!==lang&&untranslated?notice(L('Original evidence is retained in its supplied language.','Το πρωτογενές στοιχείο διατηρείται στην αρχική γλώσσα του.')):'';const orderText=L('Suggested review order ','Προτεινόμενη σειρά ελέγχου ')+suggestedOrder(b,index);return '<article class="finding">'+findingHead(b.id,field('title'),(b.kind==='automated'?L('Automated','Αυτοματοποιημένο'):L('Manual','Χειροκίνητο'))+' · '+manualDecision(b),orderText,b.assessment)+'<div class="cols"><div>'+label(L('What was found','Τι διαπιστώθηκε'))+P(field('steps'))+(field('context')!=='—'?P(field('context')):'')+'</div>'+panels(field('expected'),field('actual'))+'</div><div class="cols context"><div>'+label(L('Business implication','Επιχειρησιακή συνέπεια'))+P(field('impact'))+'</div><div>'+label(L('Recommended correction','Προτεινόμενη διόρθωση'))+P(b.group?b.group.code+' · '+b.group.action:L('Review and retest manually.','Αξιολόγηση και χειροκίνητος επανέλεγχος.'))+'</div></div>'+sourceNote+(b.evidenceApproved===true&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(b.image||'')?'<figure class="evidence"><div class="caption">'+esc('E-'+b.id.slice(2)+' · '+b.id+' · '+field('context'))+'</div><div class="frame"><img alt="'+esc(field('title'))+'" src="'+esc(b.image)+'"></div><figcaption>'+esc((b.kind==='automated'?L('Verified fixture capture. Supports ','Επαληθευμένο στιγμιότυπο δοκιμής. Τεκμηριώνει '):L('Approved original screenshot. Supports ','Εγκεκριμένο πρωτογενές στιγμιότυπο. Τεκμηριώνει '))+b.id+(b.group?' · '+b.group.code:''))+'</figcaption></figure>':'')+'</article>';};
 const automatic=(g)=>{const observed=new Map();for(const c of g.cases){const signature=JSON.stringify([c.scenario,c.expected,c.actual,c.status]);const row=observed.get(signature)||{scenario:c.scenario,expected:c.expected??'—',actual:c.actual??L('Observation unavailable','Χωρίς καταγεγραμμένη τιμή'),status:c.status,profiles:[]};row.profiles.push(profile(c.profile));observed.set(signature,row);}const rows=[...observed.values()].map(r=>[r.scenario,r.expected,r.actual,r.profiles.join(', '),status(r.status)]);return '<article class="finding">'+findingHead(g.code,g.title,L('Automated','Αυτοματοποιημένο'),L('Suggested review order ','Προτεινόμενη σειρά ελέγχου ')+suggestedOrder(g))+'<div class="cols"><div>'+label(L('What was found','Τι διαπιστώθηκε'))+P(g.title+' · '+g.cases.length+' '+L('recorded cases','καταγεγραμμένες δοκιμές'))+P(manual.filter(b=>b.group===g).map(b=>b.id).join(', ')||'')+'</div>'+panels(unique(g.cases.map(c=>c.expected)),unique(g.cases.map(c=>c.actual)))+'</div>'+label(L('Results grouped by matching observation','Αποτελέσματα ομαδοποιημένα ανά ίδια παρατήρηση'))+table([L('Scenario','Σενάριο'),L('Expected','Αναμενόμενο'),L('Observed','Παρατηρήθηκε'),L('Profiles','Προφίλ'),L('Result','Αποτέλεσμα')],rows)+'<div class="cols context"><div>'+label(L('Business implication','Επιχειρησιακή συνέπεια'))+P(impact(g))+'</div><div>'+label(L('Recommended correction','Προτεινόμενη διόρθωση'))+P(g.action)+'</div></div></article>';};
 const unique=xs=>[...new Set(xs.map(x=>x===''?L('(empty value)','(κενή τιμή)'):x??'—'))].join(' · ');
 const linked=new Set(manual.map(b=>b.group).filter(Boolean));
 add('detail',L('Findings in detail','Αναλυτικά ευρήματα'),(manual.map((b,i)=>detail(b,i)).join('')+[...linked,...groups.filter(g=>!linked.has(g))].map(automatic).join('')||empty())+notice(L('Original automated logs are retained separately for authorized technical review. Screenshots appear only when verified evidence is available.','Τα πρωτογενή αυτοματοποιημένα logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο. Τα στιγμιότυπα εμφανίζονται μόνο με επαληθευμένα στοιχεία.')));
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
 const money=(n,context)=>formatMinor(n,context,lang);
 const pricingStatus=r=>{
  if(![r.expected,r.ui,r.api].every(Number.isSafeInteger))return notTested;
  if(r.ui!==r.expected||r.api!==r.expected)return status('unexpected');
  const rawContexts=[r.expectedContext??r,r.uiContext??r,r.apiContext??r];
  const contexts=rawContexts.map(resolveMonetaryContext);
  if(contexts.some(c=>!c))return notTested;
  if(contexts.some(c=>c.currency!==contexts[0].currency||c.precision!==contexts[0].precision))return status('unexpected');
  if(rawContexts.some(c=>!Number.isSafeInteger(c.precision)))return L('Precision unverified','Ακρίβεια ανεπιβεβαίωτη');
  return status('expected');
 };
 const priceLabels={price:L('Price','Τιμή'),subtotal:L('Subtotal','Υποσύνολο'),discount:L('Discounts','Εκπτώσεις'),net:L('Net amount','Καθαρή αξία'),vat:L('VAT','ΦΠΑ'),shipping:L('Shipping','Μεταφορικά'),total:L('Order total','Σύνολο παραγγελίας')};
 const pricingTable=pricingRows.length?h(L('Recorded UI and API pricing','Καταγεγραμμένες τιμές UI και API'))+table([L('Case / field','Δοκιμή / πεδίο'),L('Profile','Προφίλ'),L('Expected','Αναμεν.'),'UI','API',L('Status','Κατάσταση')],pricingRows.map(r=>[r.id+' · '+(priceLabels[r.field]||r.field),r.project,money(r.expected,r.expectedContext??r),money(r.ui,r.uiContext??r),money(r.api,r.apiContext??r),pricingStatus(r)]),[2,3,4]):'';
 const absent=['vat','discount','shipping','total'].filter(k=>!pricingRows.some(r=>r.field===k&&[r.expected,r.ui,r.api].every(Number.isSafeInteger))).map(k=>[priceLabels[k],'—','—','—','—',notTested]);
 add('financial',L('Financial accuracy','Οικονομική ακρίβεια'),P(L('Recorded financial failures against the approved baseline; difference is actual minus expected.','Καταγεγραμμένες οικονομικές αποτυχίες έναντι της εγκεκριμένης βάσης· διαφορά = πραγματικό μείον αναμενόμενο.'))+table([L('Check','Έλεγχος'),L('Profile','Προφίλ'),L('Expected','Αναμεν.'),L('Actual','Πραγματ.'),L('Diff.','Διαφ.'),L('Status','Κατάσταση')],[...fin,...absent],[2,3,4])+pricingTable+notice(L('Not tested means not established by this checkout evidence. Amount actually charged was not certified.','Δεν ελέγχθηκε σημαίνει ότι δεν τεκμηριώνεται από αυτά τα στοιχεία checkout. Δεν πιστοποιείται η πραγματική χρέωση.')));
 const perScenario=scenarios.map(s=>[s,count(data.coverage.filter(c=>scenario(c)===s))]);
 const max=Math.max(1,...perScenario.map(([,ns])=>ns.reduce((a,b)=>a+b,0)));
 const skipped=data.coverage.filter(c=>c.status==='skipped');
 add('coverage',L('Test coverage and execution','Κάλυψη και εκτέλεση δοκιμών'),P(summary)+legend(counts)+'<div class="chart">'+perScenario.map(([id,ns])=>'<div class="chart-row"><span>'+esc(id)+'</span>'+bar(ns,max)+'<span class="value">'+ns.reduce((a,b)=>a+b,0)+'</span></div>').join('')+'</div>'+(skipped.length?table([L('Skipped scenario','Παράλειψη'),L('Cases','Δοκιμές'),L('Reason','Αιτία')],[...new Set(skipped.map(scenario))].map(s=>[s,skipped.filter(c=>scenario(c)===s).length,[...new Set(skipped.filter(c=>scenario(c)===s).map(reason))].join(', ')]),[1]):''));
 add('remediation',L('Remediation roadmap','Πλάνο αποκατάστασης'),P(L('Review order follows the purchase journey and is not a severity rating. Unreviewed findings have no severity rating.','Η σειρά ελέγχου ακολουθεί τη διαδρομή αγοράς και δεν είναι βαθμός σοβαρότητας. Τα ευρήματα χωρίς έγκριση δεν έχουν βαθμό σοβαρότητας.'))+(groups.length?table([L('Finding','Εύρημα'),L('Why it matters','Γιατί έχει σημασία'),L('Correction','Διόρθωση'),L('Retest','Επανέλεγχος')],groups.map(g=>[g.code,impact(g),g.action,[...new Set(g.cases.map(c=>c.scenario))].join(', ')+' · '+g.cases.length])):empty()));
 add('retest',L('Retest results','Αποτελέσματα επανελέγχου'),notice(L('No independently verified retest supplied.','Δεν παρέχεται ανεξάρτητα επαληθευμένος επανέλεγχος.'))+(groups.length?table([L('Finding','Εύρημα'),L('Cases','Δοκιμές'),L('Original result','Αρχικό αποτέλεσμα'),L('Retest result','Επανέλεγχος')],groups.map(g=>[g.code,g.cases.length,[...new Set(g.cases.map(c=>status(c.status)))].join(' / '),L('Awaiting','Εκκρεμεί')]),[1]):''));
 add('limitations',L('What remains unverified','Τι παραμένει ανεπιβεβαίωτο'),'<ul>'+[limitation,revenue,L('Skipped cases, root causes, physical devices and commercial exposure require separate evidence.','Οι παραλείψεις, αιτίες, φυσικές συσκευές και εμπορική έκθεση απαιτούν χωριστά στοιχεία.')].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
 add('appendix',L('Technical appendix','Τεχνικό παράρτημα'),table([L('Scenario','Σενάριο'),L('Group / reason','Ομάδα / αιτία'),L('Pass','Επιτ.'),L('Fail','Αποτ.'),L('Skip','Παρ.'),L('Flaky','Αστ.'),L('Attempts','Προσπ.')],perScenario.map(([s,ns],i)=>[s,matrix[i].at(-1),...ns,data.coverage.filter(c=>scenario(c)===s).reduce((a,c)=>a+(Number.isSafeInteger(c.attempts)?c.attempts:0),0)]),[2,3,4,5,6])+h(L('Recorded results by profile','Καταγεγραμμένα αποτελέσματα ανά προφίλ'))+table([L('Scenario','Σενάριο'),L('Profile','Προφίλ'),L('Result','Αποτέλεσμα'),L('Group / reason','Ομάδα / αιτία'),L('Attempts','Προσπάθειες')],data.coverage.map(c=>[scenario(c),profile(c.project),status(c.status),groupFor(key(c))?.code||(c.status==='skipped'?reason(c):'—'),Number.isSafeInteger(c.attempts)?c.attempts:'—']),[4])+P(L('Original logs are retained separately for authorized technical review.','Τα πρωτογενή logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο.')));
 add('conclusion',L('Conclusions and next steps','Συμπεράσματα και επόμενα βήματα'),'<ul>'+[L('Fix and retest recorded failures.','Διορθώστε και επανελέγξτε τις καταγεγραμμένες αποτυχίες.'),L('Review findings and assign severity before release.','Αξιολογήστε τα ευρήματα και αποδώστε σοβαρότητα πριν την κυκλοφορία.'),L('Extend scope only with agreed evidence.','Επεκτείνετε την κάλυψη μόνο με συμφωνημένη τεκμηρίωση.')].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+notice(limitation,true));
 add('delivery',L('Delivery information','Πληροφορίες παράδοσης'),'<div class="meta"><div>'+label(L('Customer','Πελάτης'))+esc(data.client)+'</div><div>'+label(L('Report','Αναφορά'))+esc(coverTitle)+'</div><div>'+label(L('Reference','Κωδικός'))+esc(ref)+'</div><div>'+label(L('Audit date','Ημερομηνία'))+esc(auditDate)+'</div><div>'+label(L('Profiles','Προφίλ'))+esc(profiles.map(profile).join(', '))+'</div><div>'+label(L('Status','Κατάσταση'))+esc(demo)+'</div></div>');
 const pageGroups=[['cover'],['summary','score','release'],['impact','findings'],['detail'],['compatibility','journey'],['financial','coverage'],['remediation','retest','limitations'],['appendix','conclusion','delivery']];
 if(data.resultModel){
  const sources=['planner','browser','api','manual','legacy'].filter(source=>data.resultModel.entries.some(r=>r.source===source));
  const records=P(L('Result model SHA-256','SHA-256 μοντέλου αποτελεσμάτων')+' · '+data.resultModel.digest)+
   P(L('Operator-reported results require independent verification.','Οι καταγραφές χειριστή απαιτούν ανεξάρτητη επαλήθευση.'))+
   table([L('Source','Πηγή'),L('Passed','Επιτυχία'),L('Failed','Αποτυχία'),L('Flaky','Ασταθή'),
    L('Skipped','Παράλειψη'),L('Blocked','Μπλοκαρισμένα'),L('Untested','Χωρίς δοκιμή')],
    sources.map(source=>{
     const rows=data.resultModel.entries.filter(r=>r.source===source);
     return [source,...['passed','failed','flaky','skipped','blocked','untested'].map(status=>rows.filter(r=>r.status===status).length)];
    }),[1,2,3,4,5,6]);
  // Keep the full case ID on its own row so printed reports retain it intact.
  const cases=new Map();
  for(const entry of data.resultModel.entries){
   if(!cases.has(entry.caseId))cases.set(entry.caseId,[]);
   cases.get(entry.caseId).push(entry);
  }
  const resultStatus={passed:L('Passed','Επιτυχία'),failed:L('Failed','Αποτυχία'),
   flaky:L('Flaky','Ασταθές'),skipped:L('Skipped','Παράλειψη'),
   blocked:L('Blocked','Μπλοκαρισμένο'),untested:L('Untested','Χωρίς δοκιμή')};
  const details=cases.size?'<table class="result-details"><thead><tr>'+
   [L('Attempt','Προσπάθεια'),L('Profile','Προφίλ'),L('Source','Πηγή'),L('Status','Κατάσταση')].map(x=>'<th>'+esc(x)+'</th>').join('')+
   '</tr></thead><tbody>'+[...cases].map(([id,rows])=>
    '<tr class="result-case"><td colspan="4"><strong>'+esc(L('Case ID','Κωδικός δοκιμής'))+' · '+esc(id)+'</strong></td></tr>'+
    rows.map(r=>'<tr>'+[r.attempt,r.profile,r.source,resultStatus[r.status]].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')
   ).join('')+'</tbody></table>':empty();
  const failures=data.resultModel.entries.filter(r=>r.reason&&['failed','blocked'].includes(r.status));
  const reasons=failures.length?'<div id="result-reasons">'+h(L('Recorded failure reasons','Καταγεγραμμένες αιτίες αποτυχίας'))+
   failures.map(r=>'<div class="result-reason"><p><strong style="white-space:nowrap;overflow-wrap:normal">'+esc(r.reason)+'</strong></p>'+
    P([r.caseId,r.attempt,r.profile,r.source].join(' · '))+'</div>').join('')+'</div>':'';
  sections.find(s=>s.id==='appendix').body+='<div id="result-model">'+h(L('Execution records','Καταγραφές εκτέλεσης'))+
   records+h(L('Results by case and attempt','Αποτελέσματα ανά δοκιμή και προσπάθεια'))+details+reasons+'</div>';
 }
 const vars={...Object.fromEntries(Object.entries(tokens.color).filter(([,v])=>typeof v==='string')),...tokens.color.status};
 return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8">'+
  (data.resultModel?'<meta name="qa-result-model" content="'+data.resultModel.digest+'">':'')+'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; font-src data:"><title>'+esc(coverTitle)+'</title><style>:root{'+Object.entries(vars).map(([k,v])=>'--'+k+':'+v).join(';')+'}'+css+printMetadata+'</style></head><body data-premium-version="5">'+pageGroups.map(ids=>'<div class="page-group">'+ids.map(id=>{const s=sections.find(x=>x.id===id);return '<section id="'+id+'" class="premium-page'+(s.cover?' premium-cover':'')+'">'+(s.cover?'':'<h1>'+esc(s.title)+'</h1>')+s.body+'</section>';}).join('')+'</div>').join('')+'</body></html>';
}
