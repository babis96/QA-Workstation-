// Pure offline coverage calculation. No IO, network or execution.
export function coverageLedger(requirements, observations) {
  const valid = new Set(['passed','failed','blocked','skipped','not-applicable']);
  const rows = new Map();
  for (const r of requirements) {
    if (typeof r.id !== 'string' || !r.id || typeof r.project !== 'string' || !r.project) throw Error('INVALID_REQUIREMENT');
    const key = JSON.stringify([r.id,r.project]);
    if (rows.has(key)) throw Error('DUPLICATE_REQUIREMENT');
    rows.set(key,{id:r.id,project:r.project,status:'untested'});
  }
  for (const o of observations) {
    const row = rows.get(JSON.stringify([o.id,o.project]));
    if (!row) throw Error('OUT_OF_SCOPE_OBSERVATION');
    if (!valid.has(o.status)) throw Error('INVALID_STATUS');
    // Conservative aggregation: conflicting results cannot become a pass.
    const rank = {untested:0,skipped:1,blocked:2,'not-applicable':2,passed:3,failed:4};
    if (rank[o.status] > rank[row.status]) row.status=o.status;
  }
  const counts={passed:0,failed:0,blocked:0,skipped:0,untested:0,'not-applicable':0};
  for (const row of rows.values()) counts[row.status]++;
  const total=rows.size;
  return {total,counts,executedCoverage:total?(counts.passed+counts.failed)/total:null,passingCoverage:total?counts.passed/total:null,rows:[...rows.values()]};
}
