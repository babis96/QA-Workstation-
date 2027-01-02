// Versioned, data-only business rules. Definitions and events are pinned in the plan.
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9_-]{0,63}$/.test(x);
const keys=(x,expected)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join(',')===expected;
const scalar=x=>x===null||typeof x==='boolean'||typeof x==='string'&&x.length<=128||
  typeof x==='number'&&Number.isFinite(x);
const states=['ok','denied','conflict','invalid','expired'];
export function validateBusinessScenario(s){
  if(!keys(s,'definition,events,version')||s.version!==1||
    !keys(s.definition,'initial,roles,states,transitions,version')||
    !Number.isSafeInteger(s.definition.version)||s.definition.version<1)
    throw Error('UQA_BUSINESS_SPEC');
  const d=s.definition;
  for(const list of [d.states,d.roles]){
    if(!Array.isArray(list)||!list.length||list.length>50||!list.every(id)||new Set(list).size!==list.length)
      throw Error('UQA_BUSINESS_SPEC');
  }
  if(!d.states.includes(d.initial)||!Array.isArray(d.transitions)||!d.transitions.length||
    d.transitions.length>100)throw Error('UQA_BUSINESS_SPEC');
  const edges=new Set();
  for(const t of d.transitions){
    if(!keys(t,'action,bindOwner,from,guard,ownerOnly,role,to')||!id(t.action)||
      !d.states.includes(t.from)||!d.states.includes(t.to)||!d.roles.includes(t.role)||
      typeof t.bindOwner!=='boolean'||typeof t.ownerOnly!=='boolean'||
      t.guard!==null&&(!keys(t.guard,'equals,field')||!id(t.guard.field)||!scalar(t.guard.equals)))
      throw Error('UQA_BUSINESS_EDGE');
    const key=[t.from,t.action,t.role].join('/');
    if(edges.has(key))throw Error('UQA_BUSINESS_AMBIGUOUS');edges.add(key);
  }
  if(!Array.isArray(s.events)||!s.events.length||s.events.length>100)throw Error('UQA_BUSINESS_EVENTS');
  for(const e of s.events){
    if(!keys(e,'action,actor,data,entity,expected,operation,revision,role')||
      ![e.action,e.actor,e.entity,e.operation,e.role].every(id)||!d.roles.includes(e.role)||
      !Number.isSafeInteger(e.revision)||e.revision<0||
      !e.data||typeof e.data!=='object'||Array.isArray(e.data)||Object.keys(e.data).length>20||
      Object.entries(e.data).some(([k,v])=>!id(k)||!scalar(v))||
      !keys(e.expected,'owner,replayed,revision,state,status')||!states.includes(e.expected.status)||
      !d.states.includes(e.expected.state)||typeof e.expected.replayed!=='boolean'||
      !Number.isSafeInteger(e.expected.revision)||e.expected.revision<0||
      e.expected.owner!==null&&!id(e.expected.owner))throw Error('UQA_BUSINESS_EVENT');
  }
  return true;
}
