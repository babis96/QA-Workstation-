import { digest, freeze, identifier, snapshot, verdicts } from './contracts.mjs';
import { isDeepStrictEqual } from 'node:util';

export function compare(kind, expected, actual) {
  const a = snapshot(expected), b = snapshot(actual);
  if (kind === 'equals') return isDeepStrictEqual(a, b);
  if (kind === 'atMost') {
    if (typeof a !== 'number' || typeof b !== 'number') throw Error('UQA_COMPARATOR_TYPE');
    return b <= a;
  }
  if (kind === 'contains') {
    if (typeof a === 'string' && typeof b === 'string') return b.includes(a);
    if (Array.isArray(b)) return b.some(v => isDeepStrictEqual(v, a));
    throw Error('UQA_COMPARATOR_TYPE');
  }
  if (kind === 'exists') {
    if (typeof a !== 'boolean') throw Error('UQA_COMPARATOR_TYPE');
    return (b !== null) === a;
  }
  throw Error('UQA_COMPARATOR');
}
// A failed driver or missing observation cannot be attributed to the application.
export function observation({ tenant, project, run, caseId, step, expected, actual,
  comparator = 'equals', state = 'observed', reason = '', evidence = [] }) {
  [tenant, project, run, caseId].forEach(identifier);
  if (!Number.isSafeInteger(step) || step < 0 || !Array.isArray(evidence)) throw Error('UQA_OBSERVATION');
  const other = { blocked: 'BLOCKED', error: 'ERROR', inconclusive: 'INCONCLUSIVE',
    notApplicable: 'NOT_APPLICABLE', outOfScope: 'OUT_OF_SCOPE' };
  let verdict;
  if (state === 'observed') {
    if (actual === undefined || expected === undefined || !evidence.length) throw Error('UQA_OBSERVATION_MISSING');
    verdict = compare(comparator, expected, actual) ? 'PASS' : 'FAIL';
  } else {
    if (!Object.hasOwn(other, state) || !reason) throw Error('UQA_OBSERVATION_STATE');
    verdict = other[state];
  }
  const record = { tenant, project, run, caseId, step, comparator, state, reason, verdict,
    expected: expected === undefined ? null : snapshot(expected),
    actual: actual === undefined ? null : snapshot(actual), evidence: evidence.map(identifier) };
  return freeze({ ...record, digest: digest(record) });
}
export function summarize(records) {
  if (!Array.isArray(records)) throw Error('UQA_RESULTS');
  const counts = Object.fromEntries(verdicts.map(v => [v, 0])), seen = new Set();
  for (const r of records) {
    const { digest: hash, ...body } = r;
    if (hash !== digest(body) || !Object.hasOwn(counts, r.verdict)) throw Error('UQA_RESULT_CHANGED');
    const key = JSON.stringify([r.tenant, r.project, r.run, r.caseId, r.step]);
    if (seen.has(key)) throw Error('UQA_DUPLICATE_RESULT');
    seen.add(key); counts[r.verdict]++;
  }
  const decided = counts.PASS + counts.FAIL;
  return freeze({ counts, total: records.length,
    decidedCoverage: records.length ? decided / records.length : null,
    passRate: decided ? counts.PASS / decided : null });
}
export function artifactReceipt({ tenant, project, run, caseId, kind, bytesDigest, redacted, expiresAt }) {
  [tenant, project, run, caseId, kind].forEach(identifier);
  if (!/^[a-f0-9]{64}$/.test(bytesDigest) || redacted !== true || !Number.isSafeInteger(expiresAt))
    throw Error('UQA_ARTIFACT');
  const body = { tenant, project, run, caseId, kind, bytesDigest, redacted, expiresAt };
  return freeze({ ...body, digest: digest(body) });
}
// Receipts are metadata bindings. The storage and access layer must authenticate the caller.
export function verifyArtifact(receipt, access, bytesDigest, now = Date.now()) {
  const { digest: hash, ...body } = receipt;
  if (hash !== digest(body) || body.bytesDigest !== bytesDigest || body.redacted !== true ||
      !Number.isSafeInteger(now) || now >= body.expiresAt ||
      !['tenant','project','run'].every(k => body[k] === access[k])) throw Error('UQA_ARTIFACT_DENIED');
  return true;
}
