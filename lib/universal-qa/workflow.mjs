import { digest, freeze, identifier, snapshot } from './contracts.mjs';
import { compare } from './results.mjs';

// Pure workflow rehearsal. The existing runner remains responsible for authorization and I/O.
export function defineWorkflow({ id, version, initial, terminal, transitions }) {
  identifier(id); identifier(initial);
  if (!Number.isSafeInteger(version) || version < 1 || !Array.isArray(terminal) || !terminal.length ||
      !Array.isArray(transitions) || !transitions.length || transitions.length > 200) throw Error('UQA_WORKFLOW');
  terminal.forEach(identifier);
  const keys=new Set();
  const edges=transitions.map(t=>{
    [t.from,t.to,t.action,t.role].forEach(identifier);
    if (terminal.includes(t.from) || !['equals','contains','exists'].includes(t.comparator) ||
        typeof t.field!=='string' || !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(t.field)) throw Error('UQA_WORKFLOW_EDGE');
    const key=t.from+'/'+t.action+'/'+t.role;
    if(keys.has(key))throw Error('UQA_WORKFLOW_AMBIGUOUS');
    keys.add(key);
    return {from:t.from,to:t.to,action:t.action,role:t.role,field:t.field,
      comparator:t.comparator,expected:snapshot(t.expected)};
  });
  const body={id,version,initial,terminal:[...terminal],transitions:edges};
  return freeze({...body,digest:digest(body)});
}
export function startWorkflow(definition, seed) {
  const {digest:hash,...body}=definition;
  if(hash!==digest(body))throw Error('UQA_WORKFLOW_CHANGED');
  return freeze({definitionDigest:hash,state:definition.initial,data:snapshot(seed),events:[]});
}
export function advanceWorkflow(definition, session, {action,role,observed}) {
  const {digest:hash,...body}=definition;
  if(hash!==digest(body)||session.definitionDigest!==hash)throw Error('UQA_WORKFLOW_CHANGED');
  const edge=definition.transitions.find(t=>t.from===session.state&&t.action===action&&t.role===role);
  if(!edge)throw Error('UQA_WORKFLOW_TRANSITION_DENIED');
  if(!observed || !Object.hasOwn(observed,edge.field))throw Error('UQA_WORKFLOW_OBSERVATION');
  if(!compare(edge.comparator,edge.expected,observed[edge.field]))throw Error('UQA_WORKFLOW_GUARD');
  const event={from:session.state,to:edge.to,action,role,observed:snapshot(observed)};
  return freeze({...session,state:edge.to,events:[...session.events,{...event,digest:digest(event)}]});
}
