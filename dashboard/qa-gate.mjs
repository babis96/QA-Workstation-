import { evaluateDecision } from './decision-policy.mjs';

const args = process.argv.slice(2);
const mode = args[0] || 'demo';
const sampleChecks = mode === 'blocker'
  ? [{ id: 'API-1', status: 'FAIL', severity: 'BLOCKER' }]
  : mode === 'incomplete'
    ? []
    : mode === 'go'
      ? [{ id: 'API-1', status: 'PASS', severity: 'HEALTHY' }]
      : [{ id: 'API-1', status: 'WARN', severity: 'CONDITION' }];

const res = evaluateDecision({ hasApprovedPlan:true, plannedTotal:1, checks: sampleChecks, hasSummary: mode !== 'incomplete', toolError: false });
console.log(JSON.stringify(res));
process.exit(res.code);