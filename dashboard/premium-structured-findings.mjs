const escape=value=>String(value??'—').replace(/[&<>"']/g,c=>(
 {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Structured captures already provide the detailed findings. Legacy execution
// groups remain in the evidence model, but must not duplicate those findings
// in the client report. Keep the locked page structure and styles intact.
export function projectStructuredFindings(html,data,lang,{structured=false}={}){
 const findings=data.observedFindings;
 if(!structured)return html;
 if(!Array.isArray(findings)||!findings.every(f=>
  typeof f.findingId==='string'&&/^[a-f0-9]{64}$/.test(f.findingId)))throw Error('STRUCTURED_FINDINGS_INVALID');
 if(!['en','el'].includes(lang)||new Set(findings.map(f=>f.findingId)).size!==findings.length)
  throw Error('STRUCTURED_FINDINGS_INVALID');
 const L=(en,el)=>lang==='el'?el:en;
 const section=(id,change)=>{
  const pattern=new RegExp('(<section id="'+id+'" class="premium-page">)([\\s\\S]*?)(<\\/section>)','g');
  if([...html.matchAll(pattern)].length!==1)throw Error('STRUCTURED_FINDINGS_SECTION_INVALID');
  html=html.replace(pattern,(_all,open,body,close)=>open+change(body)+close);
 };
 const removeLegacyRows=body=>body.replace(/<tr>[\s\S]*?<\/tr>/g,row=>{
  const first=/<td class="(?:num )?">([^<]*)<\/td>/.exec(row)?.[1];
  return first!==undefined&&!/^[AM]-\d{3,}$/.test(first)?'':row;
 });
 section('impact',removeLegacyRows);
 const levels={low:L('Low','Χαμηλή'),medium:L('Medium','Μέτρια'),high:L('High','Υψηλή'),critical:L('Critical','Κρίσιμη')};
 section('findings',body=>removeLegacyRows(body).replace(/<tr>[\s\S]*?<\/tr>/g,row=>{
  const index=/^<tr><td class="">A-(\d{3,})<\/td>/.exec(row)?.[1];
  const assessment=index?findings[Number(index)-1]?.assessment:null;
  if(assessment?.verified!==true||!Object.hasOwn(levels,assessment.severity))return row;
  return row.replace(/<td class="">[^<]*<\/td><\/tr>$/,'<td class="">'+escape(levels[assessment.severity])+'</td></tr>');
 })
  .replace(/<p>Severity is shown only when it has been assessed\.[\s\S]*?<\/p>/,
   '<p>'+escape(L('Severity is shown after review.','Η σοβαρότητα εμφανίζεται μετά την αξιολόγηση.'))+'</p>')
  .replace(/<p>Η σοβαρότητα εμφανίζεται μόνο μετά από αξιολόγηση\.[\s\S]*?<\/p>/,
   '<p>'+escape(L('Severity is shown after review.','Η σοβαρότητα εμφανίζεται μετά την αξιολόγηση.'))+'</p>'));
 section('detail',body=>{
  let retained=0;
  body=body.replace(/<article class="finding">[\s\S]*?<\/article>/g,article=>{
   if(/<div class="finding-meta"><span>A-\d{3,}(?: ·|<\/span>)/.test(article)){retained++;return article;}
   return '';
  });
  if(retained!==findings.length)throw Error('STRUCTURED_FINDINGS_DETAIL_INVALID');
  // The appendix already explains private retention of the original logs.
  body=body.replace(/<p>(?:Original automated logs are retained separately|Τα πρωτογενή αυτοματοποιημένα logs διατηρούνται χωριστά)[\s\S]*?<\/p>/,'');
  return findings.length?body:body+'<div class="notice">'+escape(L('No recorded data','Δεν υπάρχουν καταγεγραμμένα δεδομένα'))+'</div><p>'+
   escape(L('Original automated logs are retained separately for authorized technical review.',
    'Τα πρωτογενή αυτοματοποιημένα logs διατηρούνται χωριστά για εξουσιοδοτημένο τεχνικό έλεγχο.'))+'</p>';
 });
 section('summary',body=>{
  const heading=/^[\s\S]*?<\/h1>/.exec(body);
  if(!heading)throw Error('STRUCTURED_FINDINGS_SECTION_INVALID');
  return heading[0]+'<p>'+escape(L(
   findings.length+' recorded findings are presented below. Review status is shown with each finding.',
   'Παρουσιάζονται '+findings.length+' καταγεγραμμένα ευρήματα. Η κατάσταση αξιολόγησης εμφανίζεται σε κάθε εύρημα.'
  ))+'</p>';
 });
 // Place the limitations with the appendix so a short list cannot spill
 // onto an otherwise empty page after the remediation table.
 const boundary=/(<section id="limitations" class="premium-page">[\s\S]*?<\/section>)(<\/div><div class="page-group" data-page-group="7">)/;
 if(!boundary.test(html))throw Error('STRUCTURED_FINDINGS_SECTION_INVALID');
 html=html.replace(boundary,'$2$1');
 // Keep a captured figure with its finding on paper. This changes page flow
 // only, while preserving the locked typography, colors and section layout.
 return html.replace('</style>','@media print{.finding:has(.evidence){break-inside:avoid}}</style>');
}
