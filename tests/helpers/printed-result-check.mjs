import assert from 'node:assert/strict';

// Inspect the extracted PDF text without using the report renderer.
export function checkPrintedResults(text,model,lang){
 const normalized=text.replace(/\s+/g,' ').trim();
 const label=lang==='el'?'Κωδικός δοκιμής':'Case ID';
 const statuses=lang==='el'?{passed:'Επιτυχία',failed:'Αποτυχία',flaky:'Ασταθές',skipped:'Παράλειψη',blocked:'Μπλοκαρισμένο',untested:'Χωρίς δοκιμή'}:
  {passed:'Passed',failed:'Failed',flaky:'Flaky',skipped:'Skipped',blocked:'Blocked',untested:'Untested'};
 const groups=new Map();
 for(const row of model.entries){
  if(!groups.has(row.caseId))groups.set(row.caseId,[]);
  groups.get(row.caseId).push(row);
 }
 for(const [id,rows] of groups){
  const marker=label+' · '+id+' ',start=normalized.indexOf(marker);
  assert.ok(start>=0,'Missing printed case '+id);
  const next=normalized.indexOf(label+' · ',start+marker.length);
  const section=normalized.slice(start+marker.length,next<0?undefined:next);
  const pattern=new RegExp('(?:^| )(\\d+)[ ]+([a-zA-Z0-9_.@:-]+)[ ]+(browser|api|manual|legacy|planner)[ ]+('+Object.values(statuses).join('|')+')(?= |$)','g');
  const actual=[...section.matchAll(pattern)].map(m=>m.slice(1).join(' ')).sort();
  const expected=rows.map(row=>[row.attempt,row.profile,row.source,statuses[row.status]].join(' ')).sort();
  assert.deepEqual(actual,expected,'Printed results differ for '+id);
 }
}
