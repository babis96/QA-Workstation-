// Synthetic reviewer for local fixture tests only.
export function confirmTestFixtureReview(store,scope,review,actor='fixture_reviewer'){
 for(const e of store.pendingOnboardingExceptions(scope)){
  if(e.code==='business_rule_confirmation_required')
   store.confirmFixtureRule(scope,e.index,actor,review.authorizationDigest,e.ruleDigest);
  else store.resolveOnboardingException(scope,e.index,actor);
 }
}
