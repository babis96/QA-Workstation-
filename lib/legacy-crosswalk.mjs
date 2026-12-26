// Cross-namespace references are candidates. A shared number or letter never
// establishes equivalence between a historical item and a current decision.
const check=(condition,message)=>{if(!condition)throw Error(message);};
const pad=n=>String(n).padStart(3,'0');
const key=(namespace,stream,id)=>namespace+'/'+stream+'/'+id;
function lines(text){return text.split(/\r?\n/);}
export function legacyReferences(text){
 const result=[];
 const rx=/(?<![A-Z0-9-])(REPORT-TB|TB|CP)[-‐‑–—]?(\d{3})(?:\s*(?:–|—|-|έως)\s*(?:(?:REPORT-TB|TB|CP)[-‐‑–—]?)?(\d{3}))?(?![A-Z0-9])/gi;
 for(const m of text.matchAll(rx)){
  const first=+m[2],last=m[3]?+m[3]:first;
  check(last>=first&&last-first<=100,'INVALID_LEGACY_RANGE '+m[0]);
  for(let n=first;n<=last;n++)result.push({namespace:m[1].toUpperCase(),id:m[1].toUpperCase()+'-'+pad(n),
   kind:m[3]?'range':'explicit',token:m[0]});
 }
 for(const m of text.matchAll(/(?<![A-Z0-9-])L(0[1-6])(?:\s*[–-]\s*L?(0[1-6]))?(?![A-Z0-9])/g)){
  const first=+m[1],last=m[2]?+m[2]:first;check(last>=first,'INVALID_LEGACY_RANGE '+m[0]);
  for(let n=first;n<=last;n++)result.push({namespace:'L',id:'L0'+n,kind:m[2]?'range':'explicit',token:m[0]});
 }
 return result;
}
function definitions(source,text){
 const out=[];
 function add(id,line,title,acceptance=null){
  out.push({key:key(source.namespace,source.stream,id),namespace:source.namespace,stream:source.stream,
   id,source:source.key,line,title,acceptance,definitionStatus:'defined'});
 }
 const ls=lines(text);
 if(source.format==='tb-table'||source.format==='competitive'){
  const seen=new Set();
  for(const [i,l] of ls.entries()){
   const m=l.match(/^\|\s*(\d{3})\s*\|/);if(!m)continue;
   const n=+m[1];if(n<source.first||n>source.last||seen.has(n))continue;seen.add(n);
   const cols=l.split('|').map(v=>v.trim());
   add('TB-'+pad(n),i+1,source.format==='competitive'?cols[2]:cols[3],cols[4]||null);
  }
 }else if(source.format==='tb-headings'){
  for(const [i,l] of ls.entries()){
   const m=l.match(/^##\s+TB[-‐‑–—]?(\d{3})\s*·\s*(.+)$/);
   if(m)add('TB-'+m[1],i+1,m[2]);
  }
 }else if(source.format==='report'){
  for(const [i,l] of ls.entries()){
   const m=l.match(/^\|\s*(\d{3})\s*·\s*P\d\s*·\s*([^|]+)\|/)||
    l.match(/^###\s+REPORT-TB-(\d{3})\s*·\s*P\d\s*·\s*(.+)$/);
   if(m)add('REPORT-TB-'+m[1],i+1,m[2].trim());
  }
 }else if(source.format==='cp-registry'||source.format==='cp-ai'){
  const parsed=JSON.parse(text),items=Array.isArray(parsed)?parsed:parsed.tasks;
  for(const item of items){
   const line=ls.findIndex(l=>l.includes('"id": "'+item.id+'"'))+1;
   check(line>0,'CP_SOURCE_LINE '+item.id);
   add(item.id,line,item.title||item.spec,item.acceptance||null);
  }
 }else if(source.format==='launch'){
  for(const [i,l] of ls.entries()){
   const m=l.match(/^- (L0[1-6]):\s*(.+)$/);if(m)add(m[1],i+1,m[2]);
  }
 }
 if(source.first){
  check(out.length===source.last-source.first+1,'DEFINITION_COUNT '+source.key+' '+out.length);
  for(let n=source.first;n<=source.last;n++)
   check(out.some(x=>x.id===(source.namespace==='L'?'L0'+n:source.namespace==='COMPETITIVE-TB'?'TB-'+pad(n):source.namespace+'-'+pad(n))),
    'MISSING_DEFINITION '+source.key+' '+n);
 }
 return out;
}
export function buildLegacyCrosswalk({manifest,documents,trace,checkpoints,reviews}){
 const entries=[],byKey=new Map();
 function add(entry){
  check(!byKey.has(entry.key),'DUPLICATE_DEFINITION '+entry.key);
  byKey.set(entry.key,entry);entries.push(entry);
 }
 for(const source of manifest.sources){
  check(typeof documents[source.key]==='string','MISSING_SOURCE '+source.key);
  for(const entry of definitions(source,documents[source.key]))add(entry);
 }
 // References in the business design identify some older TBs without defining
 // their acceptance. Preserve those references without inventing definitions.
 const business=manifest.sources.find(s=>s.key==='business');
 for(const [i,line] of lines(documents.business).entries())for(const ref of legacyReferences(line)){
  if(ref.namespace!=='TB')continue;
  const k=key('TB','workstation',ref.id);
  if(!byKey.has(k))add({key:k,namespace:'TB',stream:'workstation',id:ref.id,source:business.key,
   line:i+1,title:null,acceptance:null,definitionStatus:'reference-only',referenceKind:ref.kind,referenceToken:ref.token});
 }
 const targets=new Map();
 for(const entry of entries){
  // A plain TB reference may denote the workstation or competitive plan.
  const n=entry.namespace==='COMPETITIVE-TB'?'TB':entry.namespace;
  const lookup=n+'/'+entry.id;
  if(!targets.has(lookup))targets.set(lookup,[]);
  targets.get(lookup).push(entry.key);
 }
 function resolveRefs(text,field){
  const found=[],seen=new Set();
  for(const ref of legacyReferences(text)){
   const k=ref.namespace+'/'+ref.id,choices=targets.get(k)||[];
   const signature=field+'/'+k+'/'+ref.kind;if(seen.has(signature))continue;seen.add(signature);
   found.push({id:ref.id,namespace:ref.namespace,field,kind:ref.kind,targets:[...choices],
    ambiguous:choices.length>1,unresolved:choices.length===0});
  }
  return found;
 }
 const fixes=[];
 for(const point of checkpoints.checkpoints){
  const group=point.id.split('-').slice(0,2).join('-'),review=reviews[group]?.tasks?.[point.id];
  check(review&&Array.isArray(review.related_requirements),'MISSING_FIX_REVIEW '+point.id);
  const alias=point.description.match(/^\*\*([E-H]-\d{2})\*\*/)?.[1]||null;
  fixes.push({id:point.id,group,scenarioAlias:alias,relatedRequirements:review.related_requirements});
 }
 check(fixes.length===92&&new Set(fixes.map(f=>f.id)).size===92,'FIX_COUNT');
 const requirements=trace.requirements.map(r=>{
  const references=[...resolveRefs(r.reuseAnchor,'reuseAnchor'),...resolveRefs(r.deliverable,'deliverable')];
  for(const [i,m] of r.planningMappings.entries())
   for(const [j,col] of m.columns.entries())references.push(...resolveRefs(col,'planningMapping/'+i+'/'+j));
  return {id:r.id,planningPhase:r.phase,references,fixCandidates:fixes.filter(f=>f.relatedRequirements.includes(r.id)).map(f=>f.id)};
 });
 check(requirements.length===200&&new Set(requirements.map(r=>r.id)).size===200,'REQUIREMENT_COUNT');
 const known=new Set(requirements.map(r=>r.id));
 for(const f of fixes)for(const id of f.relatedRequirements)check(known.has(id),'UNKNOWN_REQUIREMENT '+f.id+' '+id);
 const packages=checkpoints.packages.map(p=>({id:p.id,productPhase:p.id.split('-')[0],
  legacyReferences:resolveRefs(p.description,'packageDescription'),
  mentionedRequirements:[...new Set([...p.description.matchAll(/\b(?:QBE|APQA|UEA|ECJA|RIE)-\d{3}\b/g)].map(m=>m[0]))]}));
 const phaseIndex={
  planning:[...new Set(requirements.map(r=>r.planningPhase))].sort().map(id=>({id,requirements:requirements.filter(r=>r.planningPhase===id).map(r=>r.id)})),
  product:[...new Set(packages.map(p=>p.productPhase))].sort().map(id=>({id,packages:packages.filter(p=>p.productPhase===id).map(p=>p.id)})),
  fixGroups:[...new Set(fixes.map(f=>f.group))].sort().map(id=>({id,fixes:fixes.filter(f=>f.group===id).map(f=>f.id)})),
  scenarioAliases:fixes.filter(f=>f.scenarioAlias).map(f=>({alias:f.scenarioAlias,fix:f.id}))
 };
 for(const entry of entries){
  const linked=requirements.filter(r=>r.references.some(ref=>ref.targets.includes(entry.key)));
  entry.candidateRequirements=linked.map(r=>r.id);
  entry.candidateFixes=[...new Set(linked.flatMap(r=>r.fixCandidates))].sort();
  entry.packageMentions=packages.filter(p=>p.legacyReferences.some(ref=>ref.targets.includes(entry.key))).map(p=>p.id);
 }
 const refs=requirements.flatMap(r=>r.references);
 const summary={legacyEntries:entries.length,defined:entries.filter(e=>e.definitionStatus==='defined').length,
  referenceOnly:entries.filter(e=>e.definitionStatus==='reference-only').length,
  requirements:requirements.length,fixes:fixes.length,packages:packages.length,
  ambiguousReferences:refs.filter(r=>r.ambiguous).length,unresolvedReferences:refs.filter(r=>r.unresolved).length};
 return {version:1,scope:'Pinned textual references and candidate links only. Namespace collisions and missing definitions require review. Phase letters do not establish equivalence.',
  summary,sourcePins:manifest.sources,legacyEntries:entries,requirements,fixes,packages,phaseIndex};
}
