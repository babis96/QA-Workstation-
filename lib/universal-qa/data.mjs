import { digest, freeze, identifier } from './contracts.mjs';

// Deterministic fixtures contain synthetic data only. Prefixes separate tenants and runs.
export function makeDataset({ tenant, project, run, seed, count = 3 }) {
  [tenant, project, run, seed].forEach(identifier);
  if (!Number.isSafeInteger(count) || count < 1 || count > 100) throw Error('UQA_DATA_COUNT');
  const prefix = digest({ tenant, project, run, seed }).slice(0, 20);
  const records = Array.from({ length: count }, (_, i) => ({
    id: 'test-' + prefix + '-' + i, name: 'QA Contact ' + i,
    email: 'qa-' + prefix + '-' + i + '@example.test'
  }));
  const body = { tenant, project, run, seed, records };
  return freeze({ ...body, digest: digest(body) });
}
export function cleanupLedger(dataset, removedIds) {
  const { digest: hash, ...body } = dataset;
  if (hash !== digest(body) || !Array.isArray(removedIds) || new Set(removedIds).size !== removedIds.length)
    throw Error('UQA_CLEANUP_INVALID');
  const owned = new Set(body.records.map(r => r.id));
  if (removedIds.some(id => !owned.has(id))) throw Error('UQA_CLEANUP_FOREIGN');
  const pending = [...owned].filter(id => !removedIds.includes(id));
  return freeze({ datasetDigest: hash, pending, state: pending.length ? 'quarantined' : 'clean' });
}
