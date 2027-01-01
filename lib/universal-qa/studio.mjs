import { digest, freeze, identifier, snapshot } from './contracts.mjs';

// Drafts are versioned values. Publishing requires the caller's independent review verifier.
export function draftCase({ id, revision, requirement, capability, path, steps }) {
  [id,requirement,capability].forEach(identifier);
  if (!Number.isSafeInteger(revision) || revision<1 || !Array.isArray(steps) ||
      !steps.length || steps.length>100) throw Error('UQA_DRAFT');
  const body=snapshot({id,revision,requirement,capability,path,steps});
  return freeze({...body,digest:digest(body)});
}
export function reviseCase(previous, changes) {
  const {digest:hash,...body}=previous;
  if (hash!==digest(body)) throw Error('UQA_DRAFT_CHANGED');
  if (Object.keys(changes).some(k=>!['requirement','capability','path','steps'].includes(k)))
    throw Error('UQA_DRAFT_FIELD');
  return draftCase({...body,...changes,revision:body.revision+1});
}
export function publishCase(draft, review, verifyReview) {
  const {digest:hash,...body}=draft;
  if (hash!==digest(body) || !review || review.draftDigest!==hash ||
      typeof verifyReview!=='function' || verifyReview({draft,review})!==true)
    throw Error('UQA_DRAFT_REVIEW');
  return freeze({...snapshot(body),digest:hash,review:snapshot(review)});
}
export function traceRequirements(requirements, cases) {
  const index=new Map(requirements.map(r=>[identifier(r),[]]));
  if (index.size!==requirements.length) throw Error('UQA_REQUIREMENT_DUPLICATE');
  for (const c of cases) {
    if (!index.has(c.requirement)) throw Error('UQA_REQUIREMENT_UNKNOWN');
    index.get(c.requirement).push({id:c.id,revision:c.revision,digest:c.digest});
  }
  return freeze([...index].map(([requirement,refs])=>({requirement,refs,covered:refs.length>0})));
}
