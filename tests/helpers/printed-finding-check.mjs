import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const normalize=s=>s.replace(/\s+/g,' ').trim();

// The fixture uses explicit total and stock observations. Check each printed
// finding and its caption against the observed run, without the renderer.
export function checkPrintedFindings({raw,html,audit,provenance,lang}){
 const text=normalize(raw);
 const figures=[...html.matchAll(/<figure class="evidence">([\s\S]*?)<\/figure>/g)].map(m=>m[1]);
 const findings=audit.results.filter(r=>r.status==='unexpected').flatMap(row=>
  row.findings.map(finding=>({row,finding})));
 assert.equal(figures.length,findings.length);
 assert.equal(provenance.length,findings.length);
 for(const [i,{row,finding}] of findings.entries()){
  const cap=provenance[i],figure=figures[i],id=String(i+1).padStart(3,'0');
  assert.equal(cap.caseId,row.id);
  assert.equal(cap.engine,row.engine);
  const image=/<img [^>]*src="data:image\/png;base64,([A-Za-z0-9+/=]+)"/.exec(figure);
  assert.ok(image,'Missing HTML image '+id);
  assert.equal(sha(Buffer.from(image[1],'base64')),cap.sha256,'Wrong HTML image '+id);
  const context=row.id+' · '+row.engine+' · '+finding.source;
  assert.ok(figure.includes('A-'+id+' · '+context),'Wrong HTML caption '+id);
  assert.ok(text.includes('E-'+id+' · A-'+id+' · '+context),'Wrong printed caption '+id);
  const route=row.provenance.route;
  const steps=lang==='el'?'Ανοίξτε '+route+' στον '+row.engine+', ελέγξτε το πεδίο και επαναφορτώστε τη σελίδα.':
   'Open '+route+' in '+row.engine+', inspect the field and reload the page.';
  assert.ok(text.includes(steps),'Missing printed reproduction '+id);
  assert.ok(['totalMinor','stock'].includes(finding.field),'Unexpected fixture field');
  const title=finding.field==='totalMinor'?(lang==='el'?'Σύνολο':'Total'):(lang==='el'?'Απόθεμα':'Stock');
  assert.ok(text.includes(title),'Missing printed cause '+id);
  const value=v=>finding.field==='totalMinor'?String(v)+(lang==='el'?' μονάδες υποδιαίρεσης':' minor units'):String(v);
  for(const v of [finding.expected,finding.actual]){
   assert.ok(text.includes(value(v)),'Missing printed observation '+id+' '+value(v));
  }
 }
}
