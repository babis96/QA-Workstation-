import {loadOnboarding,loadExceptionDesk} from './competitive-onboarding-store.mjs';
import improvement from './qbe-improvement.cjs';
import {privateArtifactDirectory} from './private-artifact-files.mjs';

// Rebuild proposals from the validated private records for exactly one order.
export function loadRecurringImprovements(root,scope){
 privateArtifactDirectory(root);
 const drafts=loadOnboarding(root,scope);
 if(drafts.length>100)throw Error('IMPROVEMENT_LIMIT');
 const desks=drafts.map(draft=>loadExceptionDesk(root,scope,draft.id));
 return improvement.proposeRecurringImprovements(desks,scope);
}
