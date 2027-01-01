import { normalizeProspect } from './market.mjs';
import { freeze } from './contracts.mjs';

// Imports never replace an existing record or associate unrelated test proofs.
export function prepareProspectImport(input,now=Date.now()){
  if(!Array.isArray(input)||!input.length||input.length>100)throw Error('UQA_MARKET_IMPORT');
  const records=input.map(p=>{
    if(!p||!Array.isArray(p.proofRuns)||p.proofRuns.length)throw Error('UQA_MARKET_IMPORT_PROOFS');
    return normalizeProspect(p,now);
  });
  if(new Set(records.map(p=>p.id)).size!==records.length)throw Error('UQA_MARKET_IMPORT_DUPLICATE');
  return freeze(records);
}
function cell(v){
  let s=String(v??'');if(/^\s*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
  return '"'+s.replace(/"/g,'""')+'"';
}
export function prospectsCsv(rows){
  const values=[['company','website','segment','status','gaps','research_needed','sources'],
    ...rows.map(p=>[p.name,p.website,p.segment,p.assessment.status,p.assessment.gaps.join(' '),
      p.assessment.unresearched.join(' '),p.sources.map(s=>s.url).join(' ')])];
  return values.map(r=>r.map(cell).join(',')).join('\r\n')+'\r\n';
}
