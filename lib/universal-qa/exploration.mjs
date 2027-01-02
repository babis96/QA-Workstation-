import { digest,freeze,snapshot,identifier } from './contracts.mjs';
import { validateStudioScenario } from './studio-scenario.mjs';

export const accessibilityCharter=Object.freeze([
  'keyboard-navigation','focus-order','focus-trap','dialog-dismissal',
  'screen-reader-names','screen-reader-announcements','table-headers','zoom-reflow'
]);
const outcomes=['pass','fail','inconclusive','blocked','not_applicable'];
const text=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
const exact=(v,k)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k;
function seal(body){const b=snapshot(body);return freeze({...b,digest:digest(b)});}
export function createExploration(input,{author,now}){
  if(!exact(input,'build,charter,id,kind,minutes')||!['exploratory','accessibility'].includes(input.kind)||
    !text(input.charter,500)||!text(input.build,100)||!Number.isSafeInteger(input.minutes)||
    input.minutes<1||input.minutes>120||!Number.isSafeInteger(now))throw Error('UQA_EXPLORATION_INPUT');
  identifier(input.id);identifier(author);
  return seal({...input,author,revision:1,state:'running',started:now,activeSince:now,elapsed:0,notes:[]});
}
export function verifyExploration(session){
  if(!session||!session.digest)throw Error('UQA_EXPLORATION_CHANGED');
  const {digest:hash,...body}=session;
  if(hash!==digest(body))throw Error('UQA_EXPLORATION_CHANGED');
  return session;
}
export function explorationElapsed(session,now){
  verifyExploration(session);
  if(!Number.isSafeInteger(now)||now<session.started||
    session.activeSince!==null&&now<session.activeSince)throw Error('UQA_EXPLORATION_CLOCK');
  return session.elapsed+(session.state==='running'?now-session.activeSince:0);
}
export function changeExploration(session,{action,note,actor,now}){
  verifyExploration(session);identifier(actor);
  if(actor!==session.author)throw Error('UQA_EXPLORATION_OWNER');
  const elapsed=explorationElapsed(session,now);
  const {digest:_,...old}=session;
  const next={...old,revision:old.revision+1};
  if(action==='note'){
    if(old.state!=='running'||elapsed>=old.minutes*60000||!exact(note,'check,expected,observed,outcome,severity')||
      !text(note.check,100)||!text(note.expected,500)||!text(note.observed,1000)||!outcomes.includes(note.outcome)||
      !['none','low','medium','high','critical'].includes(note.severity)||
      (note.outcome!=='fail'&&note.severity!=='none')||old.notes.length>=200||
      old.kind==='accessibility'&&!accessibilityCharter.includes(note.check))
      throw Error('UQA_EXPLORATION_NOTE');
    next.notes=[...old.notes,{...note,at:now,actor}];
  }else if(action==='pause'&&old.state==='running'){
    next.state='paused';next.elapsed=elapsed;next.activeSince=null;
  }else if(action==='resume'&&old.state==='paused'&&elapsed<old.minutes*60000){
    next.state='running';next.activeSince=now;
  }else if(action==='finish'&&['running','paused'].includes(old.state)){
    next.state='finished';next.elapsed=elapsed;next.activeSince=null;next.finished=now;
  }else throw Error('UQA_EXPLORATION_STATE');
  return seal(next);
}
// Drafts require human review. They never create a finding or execute a case.
export function explorationDraft(session,index,kind,scenario=null){
  verifyExploration(session);
  if(session.state!=='finished'||!Number.isSafeInteger(index)||!session.notes[index]||
    !['defect','regression'].includes(kind))throw Error('UQA_EXPLORATION_DRAFT');
  const n=session.notes[index],source={session:session.id,revision:session.revision,digest:session.digest,note:index};
  if(kind==='defect'){
    if(n.outcome!=='fail')throw Error('UQA_EXPLORATION_DRAFT');
    return freeze({kind,source,build:session.build,title:n.check,expected:n.expected,observed:n.observed,
      severity:n.severity,state:'draft'});
  }
  if(!scenario||typeof scenario!=='object')throw Error('UQA_EXPLORATION_DRAFT');
  const paths=Array.isArray(scenario.steps)?scenario.steps.filter(s=>s?.op==='goto').map(s=>s.path):[];
  validateStudioScenario(scenario,paths);
  return freeze({kind,source,build:session.build,title:n.check,expected:n.expected,scenario:snapshot(scenario),state:'draft'});
}
export function accessibilityProgress(session){
  verifyExploration(session);
  if(session.kind!=='accessibility')throw Error('UQA_EXPLORATION_INPUT');
  return accessibilityCharter.map(check=>({check,outcome:session.notes.findLast(n=>n.check===check)?.outcome||'unverified'}));
}
