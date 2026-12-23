import {createHash} from 'node:crypto';
import {evidenceBundle} from './competitive-evidence.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const slug=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(s);
export function developerHandoff({site,runKey,findings,secrets=[]}){
 if(!slug(site)||! /^[a-f0-9]{64}$/.test(runKey)||!Array.isArray(findings)||findings.length>10000||!Array.isArray(secrets)||secrets.some(s=>typeof s!=='string'||!s))throw Error('INVALID_HANDOFF_SCOPE');
 const clean=text=>{
 if(typeof text!=='string'||!text.trim()||text.length>20000)throw Error('INVALID_TICKET_TEXT');
 return evidenceBundle({site,runKey,secrets,entries:[{id:'text',findingId:'text',site,runKey,text}]}).items[0].body;
 };
 const map=new Map();
 for(const f of findings){
 if(!f||f.site!==site||f.runKey!==runKey||!slug(f.findingId)||!Array.isArray(f.steps)||!f.steps.length||f.steps.length>30||!Array.isArray(f.evidence))throw Error('INVALID_TICKET_SCOPE');
 const id=hash(JSON.stringify([site,runKey,f.findingId]));
 const evidence=f.evidence.map(e=>{
 if(!e||e.site!==site||e.runKey!==runKey||e.findingId!==f.findingId||! /^[a-f0-9]{64}$/.test(e.sha256)||!['screenshot','trace','video','text'].includes(e.kind))throw Error('INVALID_TICKET_EVIDENCE');
 return {kind:e.kind,sha256:e.sha256,access:'private-review-required'};
 });
 const ticket={id,title:clean(f.title),steps:f.steps.map(clean),expected:clean(f.expected),actual:clean(f.actual),impact:clean(f.impact),evidence:[...new Map(evidence.map(e=>[JSON.stringify(e),e])).values()].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),status:'draft-review-required'};
 const old=map.get(id);if(old&&JSON.stringify(old)!==JSON.stringify(ticket))throw Error('CONFLICTING_DUPLICATE_TICKET');map.set(id,ticket);
 }
 const tickets=[...map.values()].sort((a,b)=>a.id.localeCompare(b.id));
 const csvCell=v=>{let s=String(v);if(/^[\s\u0000-\u001f]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const columns=['id','title','steps','expected','actual','impact','evidence','status'];
 const csv=[columns.join(','),...tickets.map(t=>columns.map(k=>csvCell(typeof t[k]==='string'?t[k]:JSON.stringify(t[k]))).join(','))].join('\r\n')+'\r\n';
 const md=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/[\\`*_{}\[\]()#+.!|~-]/g,'\\$&').replace(/\r?\n/g,' ');
 const markdown=['# Developer handoff — draft review required',...tickets.map(t=>['## '+md(t.title),'ID: '+t.id,'### Reproduction',...t.steps.map((s,i)=>(i+1)+'. '+md(s)),'Expected: '+md(t.expected),'Actual: '+md(t.actual),'Impact: '+md(t.impact),...t.evidence.map(e=>'Private evidence: '+e.kind+' SHA-256 '+e.sha256)].join('\n'))].join('\n\n');
 return {tickets,json:JSON.stringify({version:1,tickets},null,2),csv,markdown};
}
