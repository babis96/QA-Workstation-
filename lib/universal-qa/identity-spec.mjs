const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===k;
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9_-]{0,47}$/.test(x);
const token=x=>id(x)&&x.startsWith('tok-');
const cred=x=>id(x)&&x.startsWith('cred-');
const roles=['owner','admin','manager','employee','viewer','guest'];
const statuses=['created','verified','authenticated','updated','logged_out','reset_requested','reset',
  'denied','expired','conflict','advanced','handoff_required','removed'];
const fields={
  register:{user:id,credential:cred,token},verify:{user:id,token},
  login:{user:id,credential:cred,token,remember:v=>typeof v==='boolean'},
  profile:{user:id,token,displayName:v=>typeof v==='string'&&v.length>0&&v.length<=80},
  logout:{user:id,token},remove:{user:id,token},requestReset:{user:id,token},reset:{user:id,token,credential:cred},
  changePassword:{user:id,token,previous:cred,credential:cred},
  sso:{user:id},mfa:{user:id},advance:{ms:v=>Number.isSafeInteger(v)&&v>0&&v<=86400000}
};
export function validateIdentityScenario(s){
  if(!s||s.version!==1)throw Error('UQA_IDENTITY_SCENARIO');
  if(s.mode==='account'){
    if(!keys(s,'events,mode,version')||!Array.isArray(s.events)||!s.events.length||s.events.length>100)
      throw Error('UQA_IDENTITY_SCENARIO');
    for(const e of s.events){
      const shape=Object.hasOwn(fields,e?.op)?fields[e.op]:null;
      if(!shape||!keys(e,['op','expect',...Object.keys(shape)].sort().join(','))||
        Object.entries(shape).some(([k,check])=>!check(e[k]))||!e.expect||typeof e.expect!=='object'||
        Array.isArray(e.expect)||!Object.hasOwn(e.expect,'status')||
        Object.keys(e.expect).some(k=>!['status','verified','sessionActive','revision'].includes(k))||
        !statuses.includes(e.expect.status)||['verified','sessionActive'].some(k=>Object.hasOwn(e.expect,k)&&typeof e.expect[k]!=='boolean')||
        Object.hasOwn(e.expect,'revision')&&(!Number.isSafeInteger(e.expect.revision)||e.expect.revision<0))
        throw Error('UQA_IDENTITY_EVENT');
    }
  }else if(s.mode==='roles'){
    if(!keys(s,'checks,mode,policy,version')||!Array.isArray(s.policy)||!s.policy.length||s.policy.length>6||
      !Array.isArray(s.checks)||!s.checks.length||s.checks.length>200)throw Error('UQA_IDENTITY_ROLES');
    const seen=new Set();
    for(const p of s.policy){
      if(!keys(p,'actions,role')||!roles.includes(p.role)||seen.has(p.role)||!Array.isArray(p.actions)||
        p.actions.length>50||p.actions.some(a=>!id(a))||new Set(p.actions).size!==p.actions.length)
        throw Error('UQA_IDENTITY_ROLES');
      seen.add(p.role);
    }
    for(const c of s.checks)if(!keys(c,'action,allowed,role')||!seen.has(c.role)||!id(c.action)||
      typeof c.allowed!=='boolean')throw Error('UQA_IDENTITY_ROLES');
  }else throw Error('UQA_IDENTITY_SCENARIO');
  return true;
}
