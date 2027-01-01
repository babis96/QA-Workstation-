import {buildReportIntelligence} from './report-intelligence.mjs';

const escape=value=>String(value??'—').replace(/[&<>"']/g,c=>(
 {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Project recorded journey evidence into the existing V4 table. The locked
// renderer, stylesheet, page structure and design manifest remain unchanged.
export function projectPremiumJourney(html,data,lang){
 if(!['en','el'].includes(lang))throw Error('INVALID_JOURNEY_LANGUAGE');
 const L=(en,el)=>lang==='el'?el:en;
 const intelligence=buildReportIntelligence(data,lang);
 const stages={
  'cart-line':L('Cart line','Γραμμή καλαθιού'),
  'cart-totals':L('Cart totals','Σύνολα καλαθιού'),
  'checkout-entry':L('Checkout entry','Είσοδος checkout'),
  'checkout-form':L('Checkout form','Φόρμα checkout'),
  unclassified:L('Unclassified stage','Μη ταξινομημένη φάση')
 };
 const states={
  'observed-passed':[L('PASS','ΕΠΙΤΥΧΙΑ'),'pass'],
  'observed-failed':[L('FAIL','ΑΠΟΤΥΧΙΑ'),'fail'],
  flaky:[L('FLAKY','ΑΣΤΑΘΕΣ'),'flaky'],
  blocked:[L('BLOCKED','ΜΠΛΟΚΑΡΙΣΜΕΝΟ'),'not-tested'],
  'blocked-before-form':[L('BLOCKED','ΜΠΛΟΚΑΡΙΣΜΕΝΟ'),'not-tested'],
  unverified:[L('NOT TESTED','ΔΕΝ ΕΛΕΓΧΘΗΚΕ'),'not-tested']
 };
 const groups=new Map();
 for(const row of intelligence.journey.rows){
  if(!Object.hasOwn(stages,row.stage)||!Object.hasOwn(states,row.status))throw Error('INVALID_JOURNEY_PROJECTION');
  const key=JSON.stringify([row.stage,row.code??null,row.status]);
  const group=groups.get(key)??{...row,profiles:new Set()};
  group.profiles.add(row.profile);groups.set(key,group);
 }
 const profileCount=new Set(data.coverage.map(c=>c.project)).size;
 const rows=[...groups.values()].map(row=>{
  const check=row.status==='blocked-before-form'?L('Entry failed in the recorded scenario','Η είσοδος απέτυχε στο καταγεγραμμένο σενάριο'):
   row.code?intelligence.groups.find(g=>g.code===row.code)?.title??L('Unclassified check','Μη ταξινομημένος έλεγχος'):
   L('Recorded stage check','Καταγεγραμμένος έλεγχος φάσης');
  const [status,style]=states[row.status];
  return '<tr><td class="">'+escape(stages[row.stage])+'</td><td class="">'+escape(check)+
   '</td><td class="'+style+'">'+escape(status)+'</td><td class="">'+escape(row.profiles.size+'/'+profileCount)+'</td></tr>';
 }).join('');
 const headings=[L('Stage','Φάση'),L('Checks','Έλεγχοι'),L('Result','Αποτέλεσμα'),L('Profiles','Προφίλ')];
 const table=rows?'<table><thead><tr>'+headings.map(h=>'<th>'+escape(h)+'</th>').join('')+
  '</tr></thead><tbody>'+rows+'</tbody></table>':'<div class="notice">'+escape(L('No recorded data','Δεν υπάρχουν καταγεγραμμένα δεδομένα'))+'</div>';
 const intro='<p>'+escape(L('Recorded stages are shown in purchase order. Unrecorded stages are not assumed to have passed.',
  'Οι καταγεγραμμένες φάσεις εμφανίζονται με τη σειρά αγοράς. Δεν θεωρούνται επιτυχείς οι φάσεις χωρίς στοιχεία.'))+'</p>';
 const pattern=/<section id="journey" class="premium-page">([\s\S]*?)<\/section>/g;
 const matches=[...html.matchAll(pattern)];
 if(matches.length!==1)throw Error('PREMIUM_JOURNEY_SECTION_INVALID');
 return html.replace(pattern,(section,body)=>{
  const heading=/^[\s\S]*?<\/h1>/.exec(body);
  if(!heading)throw Error('PREMIUM_JOURNEY_HEADING_INVALID');
  return '<section id="journey" class="premium-page">'+heading[0]+intro+table+'</section>';
 });
}
