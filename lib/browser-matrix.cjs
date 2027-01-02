'use strict';
const {summarizeObservedBrowsers}=require('./browser-evidence.cjs');
// Legacy rows without runtime evidence remain unattributed.
function summarizeBrowserMatrix(entries=[]){
 const executed=(entries||[]).filter(e=>e&&e.executed===true);
 const observed=summarizeObservedBrowsers(executed.map(r=>({
  caseKey:r.testKey||r.title||'unknown',evidence:r.evidence||null,status:r.status
 })));
 return {executedCount:executed.length,browsers:[...new Set(observed.observations.map(r=>r.engine))],
  executed,browserSpecificFailures:observed.browserSpecificFailures,
  observations:observed.observations,unattributedCount:observed.unattributedCount};
}
module.exports={summarizeBrowserMatrix};
