import { inspectLocalFixture } from './web-fixture.mjs';
import { observation, summarize } from './results.mjs';
import { freeze } from './contracts.mjs';

// Translate observations from the local read-only adapter into the common result model.
export async function executeLocalPlan(options) {
  const { plan, grant } = options;
  if (plan.cases.some(c => c.executable && (!['navigation','content','forms'].includes(c.capability) ||
      c.steps.some(s=>s.action!=='read'))))
    throw Error('UQA_WEB_DRIVER_MISMATCH');
  const inspection = await inspectLocalFixture(options);
  const pages = new Map(inspection.records.map(r => [r.path, r]));
  const results = [];
  for (const c of plan.cases) {
    const page = pages.get(c.path);
    for (const [step, rule] of c.steps.entries()) {
      const base = { tenant: grant.tenant, project: grant.project, run: options.run,
        caseId: c.id, step, expected: rule.expected, comparator: rule.compare };
      if (!c.executable || !page) {
        results.push(observation({ ...base, state:'blocked',
          reason: c.blockedReason || 'page_not_reached_within_budget' }));
        continue;
      }
      if (page.state === 'ERROR') {
        results.push(observation({ ...base, state:'error', reason: page.reason }));
        continue;
      }
      if (page.status >= 400 && c.capability !== 'navigation') {
        results.push(observation({ ...base, state:'inconclusive', reason:'document_unavailable' }));
        continue;
      }
      const values = {
        page: page.status, scopedLinks: page.links, formCount: page.forms.length,
        imagesLoaded: page.images.length && page.images.every(i => i.complete &&
          inspection.records.some(r=>r.path===i.path && r.state!=='ERROR')) ? page.images.every(i => i.loaded) : null,
        imageAlt: page.images.length ? page.images.every(i => i.hasAlt) : null,
        fieldLabels: page.forms.some(f=>f.fields.length) ? page.forms.every(f => f.fields.every(i => i.hasLabel)) : null
      };
      if (values[rule.target] === null || !Object.hasOwn(values, rule.target)) {
        results.push(observation({ ...base, state:'inconclusive', reason:'target_not_observed' }));
        continue;
      }
      const evidence = ['ev-' + page.digest];
      results.push(observation({ ...base, actual:values[rule.target], evidence }));
    }
  }
  return freeze({ inspection, results, summary:summarize(results) });
}
