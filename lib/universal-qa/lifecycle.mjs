import { digest, freeze, identifier } from './contracts.mjs';

// Transition validation for the existing scheduler. Persistence and leases remain with that scheduler.
const transitions = {
  queued: ['running','stopped'], running: ['paused','reconciled','stopped','quarantined'],
  paused: ['running','stopped','quarantined'], reconciled: ['reviewed','quarantined'],
  reviewed: ['approved','quarantined'], approved: ['delivered','quarantined'],
  delivered: [], stopped: ['quarantined'], quarantined: []
};
export function newRun({ id, planDigest, tenant, project }) {
  [id, tenant, project].forEach(identifier);
  if (!/^[a-f0-9]{64}$/.test(planDigest)) throw Error('UQA_RUN_PLAN');
  return freeze({ id, planDigest, tenant, project, state: 'queued', revision: 1, events: [] });
}
export function transition(run, { to, expectedRevision, planDigest, reason, cleanup = null, proof = null }, verifyDecision) {
  if (run.revision !== expectedRevision || run.planDigest !== planDigest) throw Error('UQA_RUN_CONFLICT');
  if (!transitions[run.state]?.includes(to) || !reason || typeof reason !== 'string') throw Error('UQA_RUN_STATE');
  if (to === 'reconciled' && cleanup !== 'clean') throw Error('UQA_RUN_CLEANUP');
  if (['approved', 'delivered'].includes(to) &&
      (!proof || typeof verifyDecision !== 'function' ||
       verifyDecision({ run, to, proof }) !== true)) throw Error('UQA_REVIEW_REQUIRED');
  const event = { from: run.state, to, reason, revision: run.revision + 1, cleanup };
  return freeze({ ...run, state: to, revision: event.revision, events: [...run.events, { ...event, digest: digest(event) }] });
}
