import resultModelModule from '../lib/qa-result-model.cjs';
import { buildReportIntelligence } from './report-intelligence.mjs';
import {formatMinor,resolveMonetaryContext} from './monetary-value.mjs';
import fs from 'node:fs';
import {brandMarkup,tickGauge,runningPages} from './premium-v4-layout.mjs';
import {assertPremiumDesignLock} from './premium-design-lock.mjs';
assertPremiumDesignLock();
const tokens=JSON.parse(fs.readFileSync(new URL('./design-tokens.json',import.meta.url),'utf8'));
const css=fs.readFileSync(new URL('./premium-report.css',import.meta.url),'utf8');
const fontCss=[['regular',400],['bold',700]].map(([name,weight])=>{
 const bytes=fs.readFileSync(new URL('./fonts/noto-sans-'+name+'.woff.b64',import.meta.url),'utf8').trim();
 return '@font-face{font-family:"Noto Sans";font-style:normal;font-weight:'+weight+';src:url(data:font/woff;base64,'+bytes+') format("woff");font-display:block}';
}).join('');
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=c=>c.identity||c.name;
const scenario=c=>c.scope?.id||c.name;
const pct=(n,d)=>d?Math.round(n/d*100):null;
const percent=(n,d)=>d?pct(n,d)+'%':'—';
const formatAuditDate=(value,lang)=>{
 if(value==null||value==='')return '—';
 const date=new Date(value);if(!Number.isFinite(date.getTime()))return '—';
 const locale=lang==='el'?'el-GR':'en-GB';
 const day=new Intl.DateTimeFormat(locale,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date);
 const time=new Intl.DateTimeFormat(locale,{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'UTC'}).format(date);
 return day+' · '+time+' UTC';
};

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
 const groups=[...intelligence.groups];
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
 const legend=ns=>'<div class="legend">'+ns.map((n,i)=>n?'<span><i class="swatch" style="background:var(--'+color[i]+')"></i>'+esc([L('Passed','Επιτυχία'),L('Failed','Αποτυχία'),L('Skipped','Παράλειψη'),L('Flaky','Ασταθές')][i])+'</span>':'').join('')+'</div>';
 const h=(x)=>'<h2>'+esc(x)+'</h2>';
 const metric=(title,n,d,col,description)=>'<div class="metric"><div><span class="metric-name">'+esc(title)+'</span><span class="metric-detail">'+esc(description)+'</span><strong style="color:var(--'+col+')">'+percent(n,d)+'</strong></div><div class="bar"><span style="background:var(--'+col+');width:'+fraction(n,d)+'%"></span></div></div>';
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
 const safeRunKey=String(data.runKey).replace(/[^a-zA-Z0-9-]/g,'');
 const printRef=/^\d{8}-\d{4}$/.test(safeRunKey)?safeRunKey:safeRunKey.slice(0,12);
 const ref='QAW-'+printRef;
 const pageLabels=[
  L('Cover','Εξώφυλλο'),L('Summary and recommendation','Σύνοψη και σύσταση'),
  L('Impact and findings','Αντίκτυπος και ευρήματα'),L('Findings in detail','Αναλυτικά ευρήματα'),
  L('Compatibility and journey','Συμβατότητα και διαδρομή'),L('Financial accuracy and coverage','Οικονομική ακρίβεια και κάλυψη'),
  L('Remediation and retest','Αποκατάσταση και επανέλεγχος'),L('Appendix and conclusions','Παράρτημα και συμπεράσματα')
 ];
 const printMetadata=runningPages({title:L('Checkout quality audit','Έλεγχος ποιότητας checkout'),client:data.client,
  groups:pageLabels,synthetic:data.synthetic===true,reference:'QAW-'+printRef});
 const sections=[];
 const add=(id,title,body,cover=false)=>sections.push({id,title,body,cover});
 const top=[...groups].sort((a,b)=>rank(coverOrder,a.code)-rank(coverOrder,b.code)).slice(0,3);
 const actionList=top.map(g=>'<div><strong>'+esc(g.code)+'</strong><br>'+esc(g.action)+'</div>').join('');
 const kpis='<div class="kpi-strip">'+[
  [total,L('Planned','Πλάνο')],[executed,L('Executed','Εκτελέστηκαν')],[percent(executed,total),L('Coverage','Κάλυψη')],
  [percent(pass,executed),L('Pass rate','Επιτυχία')],[flaky,L('Flaky','Ασταθή')],[profiles.length,L('Profiles','Προφίλ')],
  [groups.length,L('Issue groups','Ομάδες')],[manualRecords.length,L('Manual finding','Χειροκ. ευρήματα')]
 ].map(([v,l],i)=>'<div'+(i===3&&fail?' class="fail"':'')+'>'+kpi(v,l).replace(/^<div>|<\/div>$/g,'')+'</div>').join('')+'</div>';
 const decisionPanel='<div class="decision'+(decision==='NO-GO'?'':' review')+'"><strong>'+esc(decision)+'</strong><span>'+esc(provisional)+'</span></div>';
 const summary=L(executed+' of '+total+' planned cases executed; '+pass+' passed, '+fail+' failed, '+skip+' skipped and '+flaky+' flaky. '+groups.length+' automated issue groups; '+manualRecords.length+' manual findings ('+manual.filter(b=>b.group).length+' linked to automated groups).', 'Εκτελέστηκαν '+executed+' από '+total+' προγραμματισμένες δοκιμές· '+pass+' επιτυχίες, '+fail+' αποτυχίες, '+skip+' παραλείψεις και '+flaky+' ασταθείς. '+groups.length+' ομάδες αυτοματοποιημένων ευρημάτων· '+manualRecords.length+' χειροκίνητα ευρήματα.');
 const coverTitle=L('Checkout quality audit','Έλεγχος ποιότητας checkout');
 const outcomeNames=[L('passed','επιτυχίες'),L('failed','αποτυχίες'),L('skipped','παραλείψεις'),L('flaky','ασταθή')];
 const coverCounts=countsForCover();
 const shortSegments=coverCounts.some(n=>n>0&&fraction(n,total)<12);
 const outcomeLabels='<div class="outcome-labels'+(shortSegments?' compact-labels':'')+'">'+coverCounts.map((n,i)=>n?'<span style="color:var(--'+color[i]+');width:'+fraction(n,total)+'%">'+esc(n+' '+outcomeNames[i])+'</span>':'').join('')+'</div>';
 function countsForCover(){return [pass,fail,skip,flaky];}
 const gauge=tickGauge({coverage:fraction(executed,total),score:fraction(pass,executed),scoreText:percent(pass,executed),
  label:L('QA SCORE','ΒΑΘΜΟΛΟΓΙΑ QA'),detail:L(pass+' of '+executed+' passed',pass+' από '+executed+' επιτυχίες')});
 const coverDescription=g=>{
  const first=g.cases[0],linked=manualRecords.find(b=>b.group===g&&b.decision==='confirmed');
  if(linked){
   const a=/^Cart shows size (.+)$/.exec(String(linked.actual??'')),e=/^Cart shows size (.+)$/.exec(String(linked.expected??''));
   if(!el&&a&&e)return 'Cart shows size '+a[1]+' when '+e[1]+' is selected; confirmed manually.';
   return escFreeText(linked.actual)+'; '+L('expected ','αναμενόταν ')+escFreeText(linked.expected)+'. '+L('Confirmed manually.','Επιβεβαιώθηκε χειροκίνητα.');
  }
  if(g.code==='CART-SUBTOTAL'&&first?.actual!=null&&first?.expected!=null)
   return L('Displays ','Εμφανίζει ')+first.actual+L(' instead of the approved ',' αντί για το εγκεκριμένο ')+first.expected+'.';
  if(g.code==='CHECKOUT-ENTRY')return g.title+'. '+L('Potential checkout blocker.','Πιθανή φραγή checkout.');
  return g.title+'.';
 };
 function escFreeText(x){return x==null||x==='—'?L('unrecorded','μη καταγεγραμμένο'):String(x);}
 const coverFindings=top.map((g,i)=>'<div class="top-finding"><span class="number">'+(i+1)+'</span><div><strong>'+esc(g.code)+'</strong><span class="description">'+esc(coverDescription(g)+' '+g.profiles.length+' '+L('of','από')+' '+profiles.length+' '+L('profiles','προφίλ')+'.')+'</span></div></div>').join('');
 const coverActions=top.map((g,i)=>'<div><span class="number">'+(i+1)+'</span><span>'+esc(g.action+(g.profiles.length===profiles.length?' '+L('on all ','σε όλα τα ')+profiles.length+' '+L('profiles','προφίλ'):'')+'.')+'</span></div>').join('');
 const impactSummary=coverImpactSummary();
 function coverImpactSummary(){
  if(top.some(g=>g.code==='CHECKOUT-ENTRY')&&top.some(g=>g.code.startsWith('CART-')))
   return L('Buyers may be blocked at checkout or see an incorrect cart variant, product or subtotal.','Οι αγοραστές μπορεί να αποκλειστούν στο checkout ή να δουν λανθασμένη παραλλαγή, προϊόν ή υποσύνολο στο καλάθι.');
  return top.length?top.map(g=>impact(g)).join(' '):L('No automated failure groups recorded.','Δεν καταγράφηκαν αυτοματοποιημένες ομάδες αποτυχίας.');
 }
 const coverRevenue=L('Revenue exposure is not estimated without validated commercial data.','Δεν εκτιμάται οικονομική έκθεση χωρίς επαληθευμένα εμπορικά στοιχεία.');
 const coverScope=L(scenarios.length+' scenarios on '+profiles.map(profile).join(', ')+'. Real payments and full store functionality are not certified.',
  scenarios.length+' σενάρια σε '+profiles.map(profile).join(', ')+'. Οι πραγματικές πληρωμές και το πλήρες κατάστημα παραμένουν ανεπιβεβαίωτα.');
 add('cover',coverTitle,'<div class="hero"><div class="hero-inner"><div class="hero-top">'+brandMarkup('#FFFFFF')+'<span class="demo">'+esc(demo)+'</span></div>'+
 '<div class="eyebrow">'+esc(L('Executive audit dashboard · ecommerce quality assurance','Σύνοψη ελέγχου · ποιότητα ηλεκτρονικού εμπορίου'))+'</div>'+
 '<h1>'+esc(coverTitle)+'</h1><div class="meta"><div>'+label(L('Customer / website','Πελάτης / ιστότοπος'))+esc(data.client)+'</div><div>'+label(L('Audit date','Ημερομηνία ελέγχου'))+esc(auditDate)+'</div><div>'+label(L('Report reference','Κωδικός αναφοράς'))+esc(ref)+'</div></div>'+
 '<div class="decision-row">'+gauge+'<div>'+label(L('Release recommendation','Σύσταση κυκλοφορίας'))+decisionPanel+
 '<p>'+esc((()=>{
  const entry=groups.find(g=>g.code==='CHECKOUT-ENTRY');
  return entry&&entry.profiles.length===profiles.length
   ?L(fail+' of '+executed+' executed cases failed, and checkout entry is unavailable on all '+profiles.length+' profiles tested.',fail+' από '+executed+' εκτελεσμένες δοκιμές απέτυχαν και η είσοδος checkout απέτυχε σε όλα τα '+profiles.length+' προφίλ.')
   :L(fail+' of '+executed+' executed cases failed.',fail+' από '+executed+' εκτελεσμένες δοκιμές απέτυχαν.');
 })())+'</p>'+
 '<div class="caption"><div class="ring-legend">'+esc(L('Outer ring: execution coverage','Εξωτερικός δακτύλιος: κάλυψη')+' '+percent(executed,total)+' ('+executed+' of '+total+' cases)')+'</div>'+
 '<div class="ring-legend inner">'+esc(L('Inner ring: pass rate','Εσωτερικός δακτύλιος: επιτυχία')+' '+percent(pass,executed)+' ('+pass+' of '+executed+' executed)')+'</div></div></div></div></div></div>'+
 '<div class="cover-content"><div class="evidence-heading">'+label(L('Evidence of work performed','Τεκμηρίωση εκτελεσμένης εργασίας'))+
 '<span class="caption">'+esc(L(scenarios.length+' scenarios × '+profiles.length+' profiles = '+total+' planned cases',scenarios.length+' σενάρια × '+profiles.length+' προφίλ = '+total+' δοκιμές'))+'</span></div>'+
 bar(countsForCover(),total)+outcomeLabels+kpis+
 '<div class="cols"><div>'+label(L('Top three findings','Τρία κύρια ευρήματα'))+(coverFindings||P(L('No automated failure groups recorded.','Δεν καταγράφηκαν αυτοματοποιημένες ομάδες αποτυχίας.')))+'</div>'+
 '<div>'+label(L('Business impact','Επιχειρησιακός αντίκτυπος'))+P(impactSummary+' '+coverRevenue)+
 '<div class="scope">'+label(L('Audit scope','Πεδίο ελέγχου'))+P(coverScope)+'</div></div></div>' +
 label(L('Immediate next actions','Άμεσες επόμενες ενέργειες'))+'<div class="actions">'+(coverActions||'<div><span class="number">1</span><span>'+esc(L('Review coverage before release.','Ελέγξτε την κάλυψη πριν την κυκλοφορία.'))+'</span></div>')+'</div></div>',true);
 const numberWord=n=>['zero','one','two','three','four','five','six','seven','eight','nine','ten'][n]??String(n);
 const auditInstant=new Date(run.t);
 const dayOnly=run.t&&Number.isFinite(auditInstant.getTime())?new Intl.DateTimeFormat(el?'el-GR':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(auditInstant):'—';
 const checkoutGroup=groups.find(g=>g.code==='CHECKOUT-ENTRY');
 const confirmed=manualRecords.filter(b=>b.decision==='confirmed').length;
 const executive=L(
  data.client+' was audited on '+dayOnly+' across '+numberWord(scenarios.length)+' checkout scenarios on '+numberWord(profiles.length)+' browser and device profiles. '+executed+' of the '+total+' planned cases were executed; '+pass+' passed and '+fail+' failed, a pass rate of '+percent(pass,executed)+'. The failures form '+numberWord(groups.length)+' issue groups.'+
   (checkoutGroup&&checkoutGroup.profiles.length===profiles.length?' One of them, checkout entry, is unavailable on every profile tested.':'')+
   (confirmed===1?' A further finding was confirmed manually.':confirmed>1?' '+confirmed+' findings were confirmed manually.':''),
  'Ο έλεγχος του '+data.client+' έγινε στις '+dayOnly+' σε '+scenarios.length+' σενάρια και '+profiles.length+' προφίλ browser και συσκευών. Εκτελέστηκαν '+executed+' από '+total+' δοκιμές, με '+pass+' επιτυχίες και '+fail+' αποτυχίες. Ποσοστό επιτυχίας '+percent(pass,executed)+'. Καταγράφηκαν '+groups.length+' ομάδες και '+manualRecords.length+' χειροκίνητα ευρήματα.');
 add('summary',L('Executive summary','Εκτελεστική σύνοψη'),P(executive));
 const profileRows=profiles.map(p=>{const [a,b,c,d]=count(data.coverage.filter(x=>x.project===p));return [profile(p),a+b+d,a,b,c,...(flaky?[d]:[]),percent(a,a+b+d)];});
 add('score',L('Score, coverage and outcomes','Βαθμολογία, κάλυψη και αποτελέσματα'),'<div class="metrics">'+
  metric(L('Execution coverage','Κάλυψη εκτέλεσης'),executed,total,'ink',L(executed+' of '+total+' planned cases were executed; '+skip+' were skipped.',executed+' από '+total+' εκτελέστηκαν, '+skip+' παραλείφθηκαν.'))+
  metric(L('Pass rate','Ποσοστό επιτυχίας'),pass,executed,'pass',L(pass+' of '+executed+' executed cases passed. Skipped cases are not counted.',pass+' από '+executed+' εκτελεσμένες δοκιμές πέρασαν.'))+
  metric(L('Failure rate','Ποσοστό αποτυχίας'),fail,executed,'fail',L(fail+' of '+executed+' executed cases failed. '+(flaky?flaky+' flaky. ':'')+(run.warns===0?'No warnings.':Number.isSafeInteger(run.warns)?run.warns+' warnings.':'Warnings not recorded.'),fail+' από '+executed+' εκτελεσμένες δοκιμές απέτυχαν.'))+
  '</div>'+label(L('Results by profile (executed cases)','Αποτελέσματα ανά προφίλ (εκτελεσμένες δοκιμές)'))+
  table([L('Profile','Προφίλ'),L('Executed','Εκτέλεση'),L('Passed','Επιτυχία'),L('Failed','Αποτυχία'),L('Skipped','Παράλ.'),...(flaky?[L('Flaky','Ασταθή')]:[]),L('Pass rate','Ποσοστό επιτυχίας')],profileRows,Array.from({length:flaky?6:5},(_,i)=>i+1)));
 const releaseRows=[];
 if(checkoutGroup)releaseRows.push([L('Checkout entry reachable','Προσβάσιμη είσοδος checkout'),
  new Set(data.coverage.filter(c=>c.status==='expected'&&checkoutGroup.cases.some(x=>x.scenario===scenario(c))).map(c=>c.project)).size+' of '+profiles.length+' profiles',status('unexpected')]);
 const cartGroups=groups.filter(g=>['CART-VARIANT','CART-SKU','CART-SUBTOTAL','CART-QUANTITY'].includes(g.code));
 if(cartGroups.length){
  const affected=new Set(cartGroups.flatMap(g=>g.profiles));
  releaseRows.push([L('Cart matches the agreed purchase','Το καλάθι συμφωνεί με την αγορά'),
   cartGroups.map(g=>g.code).join(', ')+' · '+affected.size+'/'+profiles.length,status('unexpected')]);
 }
 const currencyGroup=groups.find(g=>g.code==='CART-CURRENCY');
 if(currencyGroup)releaseRows.push([L('Currency matches approved','Το νόμισμα συμφωνεί με το εγκεκριμένο'),
  currencyGroup.profiles.map(profile).join(', ')+' · '+(currencyGroup.cases[0].actual??'—'),status('unexpected')]);
 releaseRows.push([L('Flaky tests and warnings','Ασταθείς δοκιμές και προειδοποιήσεις'),
  flaky+' / '+(Number.isSafeInteger(run.warns)?run.warns:'—'),Number.isSafeInteger(run.warns)?status(flaky||run.warns?'unexpected':'expected'):notTested]);
 releaseRows.push([L('Real payments and full store','Πραγματικές πληρωμές και κατάστημα'),L('Not certified','Δεν πιστοποιήθηκε'),notTested]);
 add('release',L('Release recommendation','Σύσταση κυκλοφορίας'),
  '<div class="release-intro"><div class="release-badge'+(decision==='NO-GO'?'':' review')+'">'+esc(decision)+'</div><div><strong>'+esc(provisional)+'</strong>'+P(L('Basis: observed results against the agreed purchase journey.','Βάση είναι τα καταγεγραμμένα αποτελέσματα της συμφωνημένης αγοράς.'))+'</div></div>'+
  table([L('Observation','Παρατήρηση'),L('Result','Αποτέλεσμα'),L('Status','Κατάσταση')],releaseRows));
 add('impact',L('Business impact','Επιχειρησιακός αντίκτυπος'),
  P(L('Impact is stated as potential, per finding. ','Ο αντίκτυπος είναι δυνητικός για κάθε εύρημα. ')+revenue)+
  (groups.length||manual.length?table([L('Finding','Εύρημα'),L('Potential impact','Δυνητικός αντίκτυπος'),L('Profiles','Προφίλ'),L('Revenue exposure','Οικονομική έκθεση')],
   [...manual.map(b=>[b.id+' · '+manualField(b,'title'),manualField(b,'impact'),manualField(b,'context'),L('Not estimated','Χωρίς εκτίμηση')]),
    ...groups.map(g=>[g.code,impact(g),g.profiles.length+'/'+profiles.length,L('Not estimated','Χωρίς εκτίμηση')])]):empty()));
 const severity=L('Not assessed','Δεν αξιολογήθηκε');
 const groupOrder=code=>{const i=groups.findIndex(g=>g.code===code);return i<0?null:i+1;};
 const suggestedOrder=(item,index=0)=>{const n=item.group?groupOrder(item.group.code):groupOrder(item.code);return n?String(n):String(groups.length+index+1);};
 const chartAxis=max=>{
  const steps=Math.max(1,Math.min(max,10));
  const values=[...new Set(Array.from({length:steps+1},(_,i)=>Math.round(i*max/steps)))];
  return '<div class="chart-axis" aria-hidden="true">'+values.map(n=>
   '<span style="left:'+fraction(n,max)+'%">'+n+'</span>').join('')+'</div>';
 };
 add('findings',L('Findings overview','Επισκόπηση ευρημάτων'),
  (groups.length||manual.length?table([L('ID','Κωδικός'),L('Finding','Εύρημα'),L('Type','Τύπος'),L('Profiles','Προφίλ'),L('Severity','Σοβαρότητα')],
   [...manual.map(b=>[b.id,manualField(b,'title'),b.kind==='automated'?L('Automated','Αυτοματοποιημένο'):L('Manual','Χειροκίνητο'),manualField(b,'context'),severity]),
    ...groups.map(g=>[g.code,g.title,L('Automated','Αυτοματοποιημένο'),g.profiles.length+'/'+profiles.length,severity])]):empty())+
  P(L('Severity is shown only when it has been assessed. Groups combine failing cases with the same check and are not verified unique root causes.',
   'Η σοβαρότητα εμφανίζεται μόνο μετά από αξιολόγηση. Οι ομάδες συνδυάζουν αποτυχίες του ίδιου ελέγχου και δεν αποτελούν επαληθευμένες μοναδικές αιτίες.'))+
  (chartGroups.length?label(L('Failing profiles per automated issue group','Προφίλ με αποτυχία ανά αυτοματοποιημένη ομάδα')+' ('+L('of ','από ')+profiles.length+')')+
   '<div class="chart">'+chartGroups.map(g=>'<div class="chart-row"><span>'+esc(g.code)+'</span><div class="bar"><span style="background:var(--fail);width:'+fraction(g.profiles.length,profiles.length)+'%"></span></div><span class="value">'+g.profiles.length+'/'+profiles.length+'</span></div>').join('')+
   chartAxis(profiles.length)+'<p class="chart-source">'+esc(L('Source: QA Workstation run, ','Πηγή: εκτέλεση QA Workstation, ')+auditDate)+'</p></div>':''));

 const panels=(expected,actual)=>'<div class="panels"><div class="panel expected">'+label(L('Expected','Αναμενόμενο'))+esc(expected)+'</div><div class="panel actual">'+label(L('Actual','Πραγματικό'))+esc(actual)+'</div></div>';
 const findingHead=(id,title,kind,assessment,context,link='')=>{
  const levels={low:L('Low','Χαμηλή'),medium:L('Medium','Μέτρια'),high:L('High','Υψηλή'),critical:L('Critical','Κρίσιμη')};
  const reviewed=assessment?.verified===true&&Object.hasOwn(levels,assessment.severity);
  const severity=reviewed?levels[assessment.severity]:L('Severity not assessed','Σοβαρότητα χωρίς αξιολόγηση');
  return '<div class="finding-head"><div class="finding-meta"><span>'+esc(id+(link?' · '+link:''))+
   '</span><span>'+esc(kind+' · '+severity)+'</span></div><div class="finding-title"><h2>'+esc(title)+'</h2>'+
   (context?'<span>'+esc(context)+'</span>':'')+'</div></div>';
 };
 const profileLine=content=>'<div class="by-profile">'+label(L('By profile','Ανά προφίλ'))+'<span>'+esc(content)+'</span></div>';
 const contextCols=(business,correction)=>'<div class="cols context"><div>'+label(L('Business implication','Επιχειρησιακή συνέπεια'))+
  P(business)+'</div><div>'+label(L('Recommended correction','Προτεινόμενη διόρθωση'))+P(correction)+'</div></div>';
 const detail=(b,index)=>{
  const field=k=>manualField(b,k);
  const untranslated=['title','steps','context','expected','actual','impact'].some(k=>b[k]&&field(k)===b[k]);
  const sourceNote=b.sourceLanguage&&b.sourceLanguage!==lang&&untranslated?notice(L('Original evidence is retained in its supplied language.','Το πρωτογενές στοιχείο διατηρείται στην αρχική γλώσσα του.')):'';
  const approved=b.evidenceApproved===true&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(b.image||'');
  const figure=approved?'<figure class="evidence"><div class="caption"><strong>'+esc('E-'+String(index+1).padStart(3,'0')+' · '+b.id+' · '+field('context'))+
   '</strong><span>'+esc(L('Approved original browser evidence','Εγκεκριμένο πρωτογενές οπτικό τεκμήριο'))+'</span></div><div class="frame"><img alt="'+esc(field('title'))+'" src="'+esc(b.image)+'"></div><figcaption>'+
   esc(L('Figure','Σχήμα')+' E-'+String(index+1).padStart(3,'0')+' · '+L('Evidence supports ','Το τεκμήριο υποστηρίζει ')+b.id+(b.group?' · '+b.group.code:''))+'</figcaption></figure>':'';
  return '<article class="finding">'+findingHead(b.id,field('title'),b.kind==='automated'?L('Automated','Αυτοματοποιημένο'):L('Manual','Χειροκίνητο'),
   b.assessment,b.location?(b.translations?.[lang]?.location??b.location):null,b.decision?manualDecision(b):'')+
   '<div class="cols"><div>'+label(L('What was found','Τι διαπιστώθηκε'))+P(field('steps'))+'</div>'+panels(field('expected'),field('actual'))+'</div>'+
   (field('context')!=='—'?profileLine(field('context')):'')+contextCols(field('impact'),b.correction||(b.group?b.group.code+' · '+b.group.action:
    L('Review and retest manually.','Αξιολόγηση και χειροκίνητος επανέλεγχος.')))+sourceNote+figure+'</article>';
 };
 const shortProfile=p=>({desktop:'desktop',mobile:'mobile'}[p]||p);
 const automatic=g=>{
  const linked=manual.filter(b=>b.group===g).map(b=>b.id);
  const repeated=new Set(g.cases.map(c=>c.profile)).size!==g.cases.length;
  const hidden=v=>['hidden','Hidden','Κρυφό'].includes(v);
  const displayActual=c=>g.code==='CHECKOUT-ENTRY'&&hidden(c.actual)?L('unavailable','μη διαθέσιμο'):c.actual??status(c.status);
  const observationsByValue=new Map();
  for(const c of g.cases){
   const value=displayActual(c),name=[shortProfile(c.profile),repeated?c.scenario:''].filter(Boolean).join(' ');
   if(!observationsByValue.has(value))observationsByValue.set(value,[]);
   observationsByValue.get(value).push(name);
  }
  const profilesText=[...observationsByValue].map(([value,names])=>names.join(', ')+' '+value).join(' · ');
  const observations=g.cases.map(c=>[c.scenario,c.expected,c.actual??L('Observation unavailable','Χωρίς καταγεγραμμένη τιμή'),profile(c.profile),status(c.status)]);
  const extra=repeated?label(L('Results by scenario','Αποτελέσματα ανά σενάριο'))+table([L('Scenario','Σενάριο'),L('Expected','Αναμενόμενο'),L('Actual','Πραγματικό'),L('Profile','Προφίλ'),L('Status','Κατάσταση')],observations):'';
  const first=g.cases[0],expected=first?.expected,actual=first?.actual;
  let what=g.title+' · '+g.cases.length+' '+L('recorded cases','καταγεγραμμένες δοκιμές');
  if(g.code==='CART-VARIANT'&&expected!=null)what=L('Selected variant '+expected+' is not preserved when the item reaches the cart.',
   'Η επιλεγμένη παραλλαγή '+expected+' δεν διατηρείται στο καλάθι.')+(linked.length?' '+L('Corroborates ','Συμφωνεί με ')+linked.join(', ')+'.':'');
  if(g.code==='CART-SUBTOTAL'&&decimalDifference(actual,expected)!=null)what=L('The cart subtotal differs from the approved baseline by '+decimalDifference(actual,expected).replace(/^[+-]/,'')+'.',
   'Το υποσύνολο διαφέρει από την εγκεκριμένη βάση κατά '+decimalDifference(actual,expected).replace(/^[+-]/,'')+'.');
  if(g.code==='CHECKOUT-ENTRY'&&hidden(actual))what=L('The buyer cannot proceed from the cart to the checkout form.','Ο αγοραστής δεν μπορεί να προχωρήσει από το καλάθι στη φόρμα checkout.');
  if(g.code==='CART-SKU'&&expected!=null)what=L('The agreed product, '+expected+', was not verified in the cart.','Το συμφωνημένο προϊόν '+expected+' δεν επιβεβαιώθηκε στο καλάθι.');
  if(g.code==='CART-CURRENCY')what=L(g.profiles.map(profile).join(', ')+' shows a different currency from the approved one.',
   'Στο '+g.profiles.map(profile).join(', ')+' εμφανίζεται διαφορετικό νόμισμα από το εγκεκριμένο.');
  const decorate=(v,isActual)=>v==null?'—':g.code==='CART-VARIANT'?L('Variant ','Παραλλαγή ')+v:
   g.code==='CART-SKU'?(!isActual?L('SKU ','SKU ')+v:v):
   g.code==='CART-CURRENCY'?L('Currency ','Νόμισμα ')+v:
   g.code==='CHECKOUT-ENTRY'?isActual&&hidden(v)?L('Entry unavailable','Μη διαθέσιμη είσοδος'):!isActual?L('Entry available','Διαθέσιμη είσοδος'):v:v;
  const area=g.code==='CHECKOUT-ENTRY'?L('Cart to checkout','Καλάθι προς checkout'):g.code.startsWith('CART-')?L('Cart','Καλάθι'):first?.scenario||'—';
  const context=area+', '+(g.profiles.length===1?profile(g.profiles[0])+' '+L('only','μόνο'):g.profiles.length+' of '+profiles.length);
  const retest=[...new Set(g.cases.map(c=>c.scenario))].join(', ')+' × '+g.profiles.length+' '+L('profiles','προφίλ');
  return '<article class="finding">'+findingHead(g.code,g.title,L('Automated','Αυτοματοποιημένο'),null,
   context,linked.length?L('Related to ','Σύνδεση με ')+linked.join(', '):'')+
   '<div class="cols"><div>'+label(L('What was found','Τι διαπιστώθηκε'))+P(what)+
   '</div>'+panels(unique(g.cases.map(c=>decorate(c.expected,false))),unique(g.cases.map(c=>decorate(c.actual,true))))+'</div>'+
   profileLine(profilesText)+extra+contextCols(impact(g),g.action+'. '+L('Retest: ','Επανέλεγχος: ')+retest+'.')+'</article>';
 };
 const unique=xs=>[...new Set(xs.map(x=>x===''?L('(empty value)','(κενή τιμή)'):x??'—'))].join(' · ');
 const linked=new Set(manual.map(b=>b.group).filter(Boolean));
 const orderedGroups=[...linked,...groups.filter(g=>!linked.has(g))];
 const hasEvidence=manual.some(b=>b.evidenceApproved===true&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(b.image||''));
 const continuedHeading='<h2 class="finding-continuation">'+esc(L('Automated findings (continued)','Αυτοματοποιημένα ευρήματα (συνέχεια)'))+'</h2>';
 const detailCards=orderedGroups.map((g,i)=>
  (hasEvidence&&linked.size>0&&i===linked.size?continuedHeading:'')+automatic(g)).join('');
 add('detail',L('Findings in detail','Αναλυτικά ευρήματα'),(manual.map((b,i)=>detail(b,i)).join('')+detailCards||empty())+P(L('Original automated logs are retained separately for authorized technical review. Screenshots appear only with verified evidence.','Τα πρωτογενή αυτοματοποιημένα logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο. Στιγμιότυπα εμφανίζονται μόνο με επαληθευμένα στοιχεία.')));
 const matrix=scenarios.map(id=>{const cs=data.coverage.filter(c=>scenario(c)===id);const linked=[...new Set(cs.map(c=>groupFor(key(c))?.code|| (c.status==='skipped'?reason(c):'')).filter(Boolean))].join(', ');
  return[id,...profiles.map(p=>cs.filter(c=>c.project===p).map(c=>status(c.status)).join(' / ')||'—'),
   linked||(cs.every(c=>c.status==='expected')&&id==='healthy'?L('Baseline','Βάση'):'—')];});
 const matrixProfile=p=>({desktop:L('Desktop','Desktop'),mobile:L('Mobile (emulated)','Mobile (εξομοίωση)')}[p]||profile(p));
 const matrixTables=profiles.length?Array.from({length:Math.ceil(profiles.length/4)},(_,i)=>{const pp=profiles.slice(i*4,i*4+4);return table([L('Scenario','Σενάριο'),...pp.map(matrixProfile),L('Linked group / reason','Ομάδα / αιτία')],matrix.map(r=>[r[0],...r.slice(i*4+1,i*4+1+pp.length),r.at(-1)]),pp.map((_,j)=>j+1));}).join(''):empty();
 const interpretation=[];
 const common=groups.filter(g=>g.profiles.length===profiles.length&&profiles.length);
 const limited=groups.filter(g=>g.profiles.length<profiles.length);
 if(common.length)interpretation.push([L('Failures on all profiles.','Αποτυχίες σε όλα τα προφίλ.'),common.map(g=>g.code).join(', ')+L(' require application-level review.',' απαιτούν έλεγχο της εφαρμογής.')]);
 if(limited.length)interpretation.push([L('Profile-specific failures.','Αποτυχίες ανά προφίλ.'),limited.map(g=>g.code+' ('+g.profiles.map(profile).join(', ')+')').join(' · ')+'.']);
 if(scenarios.includes('healthy')&&data.coverage.filter(c=>scenario(c)==='healthy').every(c=>c.status==='expected')&&data.coverage.filter(c=>scenario(c)==='healthy').length===profiles.length)
  interpretation.push([L('The healthy baseline passed.','Η βασική δοκιμή πέρασε.'),L('All tested profiles passed.','Όλα τα δοκιμασμένα προφίλ πέρασαν.')]);
 const skippedCount=data.coverage.filter(c=>c.status==='skipped').length;
 if(skippedCount)interpretation.push([L(skippedCount+' cases remain unverified.',skippedCount+' δοκιμές παραμένουν ανεπιβεβαίωτες.'),L('They were skipped.','Παραλείφθηκαν.')]);
 add('compatibility',L('Browser and device compatibility','Συμβατότητα browsers και συσκευών'),matrixTables+
  P(L('PASS, FAIL and SKIP are shown. Emulation is not a physical device test.','Εμφανίζονται ΕΠΙΤΥΧΙΑ, ΑΠΟΤΥΧΙΑ και ΠΑΡΑΛΕΙΨΗ. Η εξομοίωση δεν είναι δοκιμή φυσικής συσκευής.'))+
  (interpretation.length?label(L('Interpretation','Ερμηνεία'))+'<ul class="interpretation">'+interpretation.map(([title,body])=>'<li><strong>'+esc(title)+'</strong> '+esc(body)+'</li>').join('')+'</ul>':''));
 const journeyRows=[];
 const stageGroups=[
  {codes:['CART-SKU','CART-VARIANT'],stage:L('Cart line','Γραμμή καλαθιού'),check:L('Product (SKU) and variant','Προϊόν (SKU) και παραλλαγή')},
  {codes:['CART-SUBTOTAL'],stage:L('Cart totals','Σύνολα καλαθιού'),check:L('Subtotal against the approved baseline','Υποσύνολο έναντι εγκεκριμένης βάσης')},
  {codes:['CART-CURRENCY'],stage:L('Cart totals','Σύνολα καλαθιού'),check:L('Currency against the approved currency','Νόμισμα έναντι εγκεκριμένου νομίσματος')},
  {codes:['CHECKOUT-ENTRY'],stage:L('Checkout entry','Είσοδος checkout'),check:L('Entry available from the cart','Διαθέσιμη είσοδος από το καλάθι')},
  {codes:['CHECKOUT-FORM'],stage:L('Checkout form','Φόρμα checkout'),check:L('Form availability','Διαθεσιμότητα φόρμας')}
 ];
 const staged=new Set();
 for(const sg of stageGroups){
  const found=groups.filter(g=>sg.codes.includes(g.code));if(!found.length)continue;
  found.forEach(g=>staged.add(g));
  const affected=new Set(found.flatMap(g=>g.profiles)),s=found.some(g=>g.cases.some(c=>c.status==='unexpected'))?'unexpected':'flaky';
  journeyRows.push([sg.stage,sg.check,status(s),affected.size+L(' of ',' από ')+profiles.length+(affected.size===1?' ('+[...affected].map(profile).join(', ')+')':'')]);
 }
 for(const g of groups.filter(g=>!staged.has(g)))journeyRows.push([g.code,g.title,status(g.cases.some(c=>c.status==='unexpected')?'unexpected':'flaky'),g.profiles.length+'/'+profiles.length]);
 const formEvidence=data.coverage.filter(c=>c.scope?.journeyStage==='checkout-form'&&c.status==='expected');
 if(formEvidence.length)journeyRows.push([L('Checkout form','Φόρμα checkout'),L('Form reached in recorded cases','Η φόρμα ανοίγει στις καταγεγραμμένες δοκιμές'),status('expected'),formEvidence.length+' '+L('cases','δοκιμές')]);
 add('journey',L('Customer journey','Διαδρομή πελάτη'),
  P(L('Recorded stages are shown in purchase order. Unrecorded stages are not assumed to have passed.','Οι καταγεγραμμένες φάσεις εμφανίζονται με τη σειρά αγοράς. Δεν θεωρούνται επιτυχείς οι φάσεις χωρίς στοιχεία.'))+
  (journeyRows.length?table([L('Stage','Φάση'),L('Checks','Έλεγχοι'),L('Result','Αποτέλεσμα'),L('Profiles','Προφίλ')],journeyRows):empty())+
  (checkoutGroup&&checkoutGroup.profiles.length===profiles.length?P(L('Checkout entry failed on every tested profile. Review the cart and entry before retesting the form.','Η είσοδος checkout απέτυχε σε όλα τα προφίλ. Ελέγξτε το καλάθι και την είσοδο πριν τον επανέλεγχο της φόρμας.')):''));
 // Combine identical observations while keeping every contributing profile visible.
 const financialGroups=new Map();
 for(const f of intelligence.financial){
  const difference=f.code==='CART-SUBTOTAL'?decimalDifference(f.actual,f.expected):
   f.actual!=null&&f.expected!=null?(f.actual===f.expected?'0':L('Mismatch','Διαφορά')):null;
  const fields=[f.code,f.scenario,f.expected,f.actual,difference,f.currency,status(f.status)];
  const id=JSON.stringify(fields);
  if(!financialGroups.has(id))financialGroups.set(id,{fields,profiles:[]});
  const names=financialGroups.get(id).profiles;
  if(!names.includes(shortProfile(f.profile)))names.push(shortProfile(f.profile));
 }
 const fin=[...financialGroups.values()].map(({fields:[code,scenario,expected,actual,difference,currency,result],profiles:names})=>
  [code,scenario,names.join(', '),expected,actual,difference,currency,result]);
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
 const absent=['vat','discount','shipping','total'].filter(k=>!pricingRows.some(r=>r.field===k&&[r.expected,r.ui,r.api].every(Number.isSafeInteger))).map(k=>[priceLabels[k],'—','—','—','—','—','—',notTested]);
 add('financial',L('Financial accuracy','Οικονομική ακρίβεια'),P(L('Financial observations are compared with the approved baseline. Difference is actual minus expected. Untested rules remain marked as not tested.','Οι οικονομικές παρατηρήσεις συγκρίνονται με την εγκεκριμένη βάση. Η διαφορά είναι πραγματικό μείον αναμενόμενο. Οι κανόνες χωρίς δοκιμή επισημαίνονται ανάλογα.'))+table([L('Check','Έλεγχος'),L('Scenario','Σενάριο'),L('Profile','Προφίλ'),L('Expected','Αναμεν.'),L('Actual','Πραγματ.'),L('Diff.','Διαφ.'),L('Cur.','Νόμ.'),L('Status','Κατάσταση')],[...fin,...absent],[3,4,5])+pricingTable+P(L('Not tested means not established by this checkout evidence. The amount actually charged was not certified.','Δεν ελέγχθηκε σημαίνει ότι δεν τεκμηριώνεται από αυτά τα στοιχεία checkout. Δεν πιστοποιείται η πραγματική χρέωση.')));
 const perScenario=scenarios.map(s=>[s,count(data.coverage.filter(c=>scenario(c)===s))]);
 const max=Math.max(1,...perScenario.map(([,ns])=>ns.reduce((a,b)=>a+b,0)));
 const skipped=data.coverage.filter(c=>c.status==='skipped');
 add('coverage',L('Test coverage and execution','Κάλυψη και εκτέλεση δοκιμών'),P(summary)+legend(counts)+'<div class="chart">'+perScenario.map(([id,ns])=>'<div class="chart-row"><span>'+esc(id)+'</span>'+bar(ns,max)+'<span class="value">'+ns.reduce((a,b)=>a+b,0)+'</span></div>').join('')+chartAxis(max)+'<p class="chart-source">'+esc(L('Cases per scenario, out of ','Δοκιμές ανά σενάριο, από ')+max)+'</p></div>'+(skipped.length?table([L('Skipped scenario','Παράλειψη'),L('Cases','Δοκιμές'),L('Reason','Αιτία')],[...new Set(skipped.map(scenario))].map(s=>[s,skipped.filter(c=>scenario(c)===s).length,[...new Set(skipped.filter(c=>scenario(c)===s).map(reason))].join(', ')]),[1]):''));
 const remediationOrder=['CHECKOUT-ENTRY','CART-SKU','CART-VARIANT','CART-SUBTOTAL','CART-CURRENCY'];
 const roadmap=[...groups].sort((a,b)=>rank(remediationOrder,a.code)-rank(remediationOrder,b.code));
 const groupRetest=g=>[...new Set(g.cases.map(c=>c.scenario))].join(', ')+' × '+g.profiles.length;
 add('remediation',L('Remediation roadmap','Πλάνο αποκατάστασης'),
  P(L('Ordered by purchase stage. Priorities and severities remain provisional until reviewed by a person.','Η σειρά ακολουθεί την αγορά. Οι προτεραιότητες και η σοβαρότητα παραμένουν προσωρινές μέχρι την ανθρώπινη αξιολόγηση.'))+
  (roadmap.length?table([L('#','Α/Α'),L('Correct first','Πρώτη διόρθωση'),L('Why it matters','Γιατί έχει σημασία'),L('Correction','Διόρθωση'),L('Retest','Επανέλεγχος')],
   roadmap.map((g,i)=>[i+1,g.code,impact(g),g.action,groupRetest(g)]),[0]):empty()));
 const retestRows=roadmap.map(g=>[[...new Set(g.cases.map(c=>c.scenario))].join(', ')+
  (manual.some(b=>b.group===g)?' · '+manual.filter(b=>b.group===g).map(b=>b.id).join(', '):''),
  g.cases.length,[...new Set(g.cases.map(c=>status(c.status)))].join(' / '),L('Awaiting','Εκκρεμεί')]);
 for(const id of scenarios){
  const cases=data.coverage.filter(c=>scenario(c)===id);
  if(id==='healthy'&&cases.length&&cases.every(c=>c.status==='expected'))retestRows.push([id+' '+L('(regression check)','(έλεγχος παλινδρόμησης)'),cases.length,status('expected'),L('Awaiting','Εκκρεμεί')]);
 }
 add('retest',L('Retest results','Αποτελέσματα επανελέγχου'),
  P(L('No independently verified retest was supplied. The table lists checks to rerun after corrections.','Δεν παρέχεται ανεξάρτητα επαληθευμένος επανέλεγχος. Ο πίνακας δείχνει τους ελέγχους μετά τις διορθώσεις.'))+
  (retestRows.length?table([L('Scenario to rerun','Σενάριο επανελέγχου'),L('Cases','Δοκιμές'),L('Original result','Αρχικό αποτέλεσμα'),L('Retest result','Επανέλεγχος')],retestRows,[1]):empty()));
 const limits=[L('Real payment and order placement.','Πραγματική πληρωμή και παραγγελία.'),
  L('VAT, discount, shipping and order-total rules.','Κανόνες ΦΠΑ, έκπτωσης, μεταφορικών και συνόλου.'),
  L('Physical devices where only emulation was used.','Φυσικές συσκευές όπου χρησιμοποιήθηκε εξομοίωση.'),
  skippedCount?L(skippedCount+' skipped cases.','Παραλείψεις '+skippedCount+' δοκιμών.'):L('Unrecorded scenarios.','Μη καταγεγραμμένα σενάρια.'),
  L('The root cause of each issue group.','Η βασική αιτία κάθε ομάδας.'),L('Revenue exposure.','Οικονομική έκθεση.')];
 add('limitations',L('What remains unverified','Τι παραμένει ανεπιβεβαίωτο'),'<ul class="limits-list">'+limits.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
 add('appendix',L('Technical appendix','Τεχνικό παράρτημα'),
  table([L('Scenario','Σενάριο'),L('Issue group','Ομάδα ευρήματος'),L('Pass','Επιτ.'),L('Fail','Αποτ.'),L('Skip','Παρ.'),...(flaky?[L('Flaky','Αστ.')]:[]),L('Attempts','Προσπ.'),L('Reason','Αιτία')],
   perScenario.map(([sc,ns])=>{
    const cases=data.coverage.filter(c=>scenario(c)===sc);
    const linked=[...new Set(cases.map(c=>groupFor(key(c))?.code).filter(Boolean))].join(', ')||'—';
    const attempts=cases.filter(c=>Number.isSafeInteger(c.attempts)).map(c=>c.attempts);
    const lo=attempts.length?Math.min(...attempts):null,hi=attempts.length?Math.max(...attempts):null;
    return [sc,linked,...(flaky?ns:ns.slice(0,3)),lo===null?'—':lo===hi?lo:lo+'–'+hi,
     [...new Set(cases.filter(c=>c.status==='skipped').map(reason))].join(', ')||'—'];
   }),Array.from({length:flaky?5:4},(_,i)=>i+2))+
  P(L('Per-case results appear in the compatibility matrix. Original logs are retained separately for authorized technical review.',
   'Τα αποτελέσματα ανά δοκιμή εμφανίζονται στον πίνακα συμβατότητας. Τα πρωτογενή logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο.')));
 const conclusionSteps=[
  [L('Fix and retest.','Διόρθωση και επανέλεγχος.'),L('Assign owners for recorded findings'+(checkoutGroup?', starting with checkout entry':'')+', then rerun the failing cases'+(scenarios.includes('healthy')?' and the healthy baseline':'')+'.',
   'Ορίστε υπευθύνους για τα ευρήματα και επανεκτελέστε τις αποτυχημένες δοκιμές.')],
  [L('Review and rate.','Αξιολόγηση.'),L('A person should review each finding and assign severity before the release decision is taken.','Ένα άτομο πρέπει να αξιολογήσει κάθε εύρημα και τη σοβαρότητά του πριν την απόφαση κυκλοφορίας.')],
  [L('Extend the scope.','Επέκταση πεδίου.'),L('Test payments, VAT, discounts, shipping and physical devices before making quality claims about the whole store.','Ελέγξτε πληρωμές, ΦΠΑ, εκπτώσεις, μεταφορικά και φυσικές συσκευές πριν από ισχυρισμούς για ολόκληρο το κατάστημα.')]
 ];
 add('conclusion',L('Conclusions and next steps','Συμπεράσματα και επόμενα βήματα'),'<div class="conclusion-steps">'+
  conclusionSteps.map(([title,body],i)=>'<div><span class="number">'+(i+1)+'</span><div><strong>'+esc(title)+'</strong>'+P(body)+'</div></div>').join('')+'</div>'+
  '<div class="notice warn">'+label(L('Limitations of this audit','Περιορισμοί του ελέγχου'))+P(limitation+' '+revenue)+'</div>');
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
  (data.resultModel?'<meta name="qa-result-model" content="'+data.resultModel.digest+'">':'')+'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; font-src data:"><title>'+esc(coverTitle)+'</title><style>:root{'+Object.entries(vars).map(([k,v])=>'--'+k+':'+v).join(';')+'}'+fontCss+css+printMetadata+'</style></head><body data-premium-version="4" data-design-lock="canva-v4">'+pageGroups.map((ids,group)=>'<div class="page-group" data-page-group="'+group+'">'+ids.map(id=>{const s=sections.find(x=>x.id===id);const n=sections.indexOf(s)+1;return '<section id="'+id+'" class="premium-page'+(s.cover?' premium-cover':'')+'">'+(s.cover?'':'<span class="section-number">'+String(n).padStart(2,'0')+'</span><h1>'+esc(s.title)+'</h1>')+s.body+'</section>';}).join('')+'</div>').join('')+'</body></html>';
}
