import {createHash} from 'node:crypto';

const escape=value=>String(value??'—').replace(/[&<>"']/g,c=>(
 {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');

function replaceSection(html,pattern,replace){
 const matches=[...html.matchAll(pattern)];
 if(matches.length!==1)throw Error('PREMIUM_PRIORITY_SECTION_INVALID');
 return html.replace(pattern,(section,body)=>{
  const heading=/^[\s\S]*?<\/h1>/.exec(body);
  if(!heading)throw Error('PREMIUM_PRIORITY_HEADING_INVALID');
  return replace(section,heading[0]);
 });
}
function replaceDiv(html,marker,replacement){
 const start=html.indexOf(marker);
 if(start<0||html.indexOf(marker,start+1)>=0)throw Error('PREMIUM_PRIORITY_DIV_INVALID');
 const tags=/<div(?:\s[^>]*)?>|<\/div>/g;tags.lastIndex=start;
 let depth=0,match;
 while((match=tags.exec(html))){
  depth+=match[0]==='</div>'?-1:1;
  if(depth===0)return html.slice(0,start)+replacement+html.slice(tags.lastIndex);
 }
 throw Error('PREMIUM_PRIORITY_DIV_INVALID');
}

// Only the guarded delivery service supplies this desk, after verifying the
// reviewer signatures and binding each decision to the captured evidence.
export function projectPremiumPriorities(html,data,lang,desk){
 if(!['en','el'].includes(lang)||!desk||!Array.isArray(desk.rows)||!Array.isArray(desk.actionPlan)||
  !Array.isArray(data.observedFindings))throw Error('PREMIUM_PRIORITY_INVALID');
 const {digest,...body}=desk;
 if(digest!==hash(body))throw Error('PREMIUM_PRIORITY_DESK_CHANGED');
 const L=(en,el)=>lang==='el'?el:en, observations=new Map(),rows=new Map();
 for(const finding of data.observedFindings){
  if(!finding.findingId)continue;
  if(observations.has(finding.findingId))throw Error('PREMIUM_PRIORITY_DUPLICATE');
  observations.set(finding.findingId,finding);
 }
 for(const row of desk.rows){
  const finding=observations.get(row.findingId);
  if(!finding||rows.has(row.findingId)||finding.captureSha256!==row.captureSha256)
   throw Error('PREMIUM_PRIORITY_EVIDENCE_CHANGED');
  rows.set(row.findingId,{...row,finding});
 }
 // Match the A- identifiers used by the locked report's finding details.
 const visible=data.observedFindings.filter(f=>rows.get(f.findingId)?.state!=='rejected');
 const references=new Map(visible.map((f,i)=>[f.findingId,'A-'+String(i+1).padStart(3,'0')]));
 const plan=desk.actionPlan.map(action=>{
  const row=rows.get(action.findingId);
  if(!row||row.state!==action.state||!['approved','review-required','reproduction-required'].includes(row.state))
   throw Error('PREMIUM_PRIORITY_ACTION_INVALID');
  return row;
 });
 if(new Set(plan.map(r=>r.findingId)).size!==plan.length)throw Error('PREMIUM_PRIORITY_DUPLICATE');
 const approved=plan.filter(r=>r.state==='approved'), top=approved.slice(0,3);
 const title=r=>references.get(r.findingId)+' · '+(r.finding.translations?.[lang]?.title??r.finding.title);
 const impact=r=>r.state==='approved'&&r.impact?.[lang]?r.impact[lang]:
  L('Impact not assessed','Ο αντίκτυπος δεν έχει αξιολογηθεί');
 const owners={catalog:L('Catalog','Κατάλογος'),pricing:L('Pricing','Τιμολόγηση'),
  inventory:L('Inventory','Απόθεμα'),checkout:'Checkout','qa-triage':'QA'};
 const fixes={
  productTitle:L('Verify the product title against the approved catalog.','Ελέγξτε τον τίτλο με τον εγκεκριμένο κατάλογο.'),
  sku:L('Preserve the selected SKU through the cart.','Διατηρήστε τον επιλεγμένο κωδικό στο καλάθι.'),
  priceMinor:L('Reconcile the displayed price with the approved quote.','Συμφωνήστε την εμφανιζόμενη τιμή με την εγκεκριμένη.'),
  currency:L('Use the approved currency throughout the purchase.','Χρησιμοποιήστε το εγκεκριμένο νόμισμα στην αγορά.'),
  totalMinor:L('Reconcile the total with the approved quote.','Συμφωνήστε το σύνολο με την εγκεκριμένη τιμή.'),
  stock:L('Verify availability against the approved stock source.','Ελέγξτε τη διαθεσιμότητα με την εγκεκριμένη πηγή.'),
  quantity:L('Preserve the selected quantity in the cart.','Διατηρήστε την επιλεγμένη ποσότητα στο καλάθι.')
 };
 const correction=r=>r.state!=='approved'?L('Reproduce and review the recorded evidence.','Αναπαραγάγετε και ελέγξτε τα καταγεγραμμένα στοιχεία.'):
  fixes[r.field]??L('Reconcile with the approved expectation.','Συμφωνήστε με την εγκεκριμένη προσδοκία.');
 const coverTop=top.length?top.map((r,i)=>'<div class="top-finding"><span class="number">'+(i+1)+
  '</span><div><strong>'+escape(title(r))+'</strong><span class="description">'+escape(impact(r))+'</span></div></div>').join(''):
  '<p>'+escape(L('No independently confirmed findings yet.','Δεν υπάρχουν ακόμη ανεξάρτητα επιβεβαιωμένα ευρήματα.'))+'</p>';
 const actions=top.length?top.map((r,i)=>'<div><span class="number">'+(i+1)+'</span><span>'+escape(correction(r))+'</span></div>').join(''):
  '<div><span class="number">1</span><span>'+escape(L('Review recorded findings and blocked cases before prioritizing.',
   'Ελέγξτε τα ευρήματα και τις μπλοκαρισμένες δοκιμές πριν ορίσετε προτεραιότητες.'))+'</span></div>';
 const coverPattern=/<section id="cover" class="premium-page premium-cover">([\s\S]*?)<\/section>/g;
 html=replaceSection(html,coverPattern,section=>{
  const label='<span class="label">'+escape(L('Top three findings','Τρία κύρια ευρήματα'))+'</span>';
  const end='</div><div><span class="label">'+escape(L('Business impact','Επιχειρησιακός αντίκτυπος'))+'</span>';
  const a=section.indexOf(label),b=section.indexOf(end,a+label.length);
  if(a<0||b<0)throw Error('PREMIUM_PRIORITY_COVER_INVALID');
  section=section.slice(0,a+label.length)+coverTop+section.slice(b);
  return replaceDiv(section,'<div class="actions">','<div class="actions">'+actions+'</div>');
 });
 const headers=[L('#','Α/Α'),L('Next action','Επόμενη ενέργεια'),L('Impact','Αντίκτυπος'),
  L('Correction and owner','Διόρθωση και υπεύθυνος'),L('Retest','Επανέλεγχος')];
 const table=plan.length?'<table><thead><tr>'+headers.map((h,i)=>'<th'+(i===0?' class="num"':'')+'>'+escape(h)+'</th>').join('')+
  '</tr></thead><tbody>'+plan.map((r,i)=>{
   const state=r.state==='approved'?L('Reviewed','Ελεγμένο'):L('Review required','Απαιτείται αξιολόγηση');
   const expected=r.finding.translations?.[lang]?.expected??r.finding.expected??L('Approved expectation','Εγκεκριμένη προσδοκία');
   const owner=owners[r.ownerRole]??owners['qa-triage'];
   const caseId=/^[a-zA-Z0-9_-]{1,64}$/.test(r.caseId??'')?r.caseId:L('Recorded case','Καταγεγραμμένη δοκιμή');
   const cells=[i+1,title(r)+' · '+state,impact(r),correction(r)+' · '+owner+' · '+L('Effort not estimated','Χωρίς εκτίμηση προσπάθειας'),
    caseId+' · '+L('Match expectation','Συμφωνία με την προσδοκία')+': '+expected];
   return '<tr>'+cells.map((c,j)=>'<td class="'+(j===0?'num ':'')+'">'+escape(c)+'</td>').join('')+'</tr>';
  }).join('')+'</tbody></table>':'<div class="notice">'+escape(L('No recorded actions','Δεν υπάρχουν καταγεγραμμένες ενέργειες'))+'</div>';
 const roadmapPattern=/<section id="remediation" class="premium-page">([\s\S]*?)<\/section>/g;
 return replaceSection(html,roadmapPattern,(_section,heading)=>'<section id="remediation" class="premium-page">'+heading+
  '<p>'+escape(L('Reviewed findings are ordered by severity. Other actions require review. Effort is not estimated.',
   'Τα ελεγμένα ευρήματα ταξινομούνται κατά σοβαρότητα. Οι υπόλοιπες ενέργειες απαιτούν αξιολόγηση. Η προσπάθεια δεν έχει εκτιμηθεί.'))+
  '</p>'+table+'</section>');
}
