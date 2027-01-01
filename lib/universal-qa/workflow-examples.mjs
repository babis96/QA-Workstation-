import { freeze } from './contracts.mjs';
function e(id,actor,role,action,atMs,status,state,extra={}){
  const {data={},replayed=false,...checks}=extra;
  return {id,actor,role,action,atMs,data,expected:{status,state,replayed,...checks}};
}
// Expected results are authored independently of the transition implementation.
const examples={
  ticket:{profile:'helpdesk',events:[
    e('a','m','manager','assign',0,'ok','assigned'),
    e('b','r','requester','resolve',1,'denied','assigned'),
    e('c','a','agent','resolve',2,'ok','resolved'),
    e('d','r','requester','reopen',3,'ok','assigned'),
    e('e','a','agent','resolve',4,'ok','resolved'),
    e('f','m','manager','close',5,'ok','closed')]},
  booking:{profile:'booking',events:[
    e('r1','alice','customer','reserve',0,'ok','reserved',{owner:'alice'}),
    e('r2','bob','customer','reserve',1,'conflict','reserved',{owner:'alice'}),
    e('r1','alice','customer','reserve',2,'ok','reserved',{replayed:true,currentState:'reserved'}),
    e('c1','bob','customer','cancel',3,'denied','reserved'),
    e('c2','alice','customer','cancel',4,'ok','available',{owner:null}),
    e('r3','bob','customer','reserve',5,'ok','reserved',{owner:'bob'}),
    e('t1','clock','system','tick',300006,'ok','available',{owner:null})]},
  cms:{profile:'cms',events:[
    e('p0','pub','publisher','publish',0,'conflict','draft'),
    e('s','writer','author','submit',1,'ok','review'),
    e('a','ed','editor','approve',2,'ok','approved'),
    e('p','pub','publisher','publish',3,'ok','published'),
    e('p','pub','publisher','publish',4,'ok','published',{replayed:true})]},
  lms:{profile:'lms',events:[
    e('e','learner','learner','enroll',0,'ok','enrolled'),
    e('s','learner','learner','submit',1,'ok','submitted'),
    e('g','teacher','instructor','grade',2,'ok','passed',{data:{score:85},score:85}),
    e('c','teacher','instructor','certify',3,'ok','certified')]},
  'lms-failed':{profile:'lms',events:[
    e('e','learner','learner','enroll',0,'ok','enrolled'),
    e('s','learner','learner','submit',1,'ok','submitted'),
    e('g','teacher','instructor','grade',2,'ok','failed',{data:{score:50},score:50}),
    e('c','teacher','instructor','certify',3,'conflict','failed')]},
  subscription:{profile:'saas',events:[
    e('i','admin','admin','invite',0,'ok','trial',{members:2}),
    e('i','admin','admin','invite',1,'ok','trial',{replayed:true,members:2}),
    e('t','clock','system','tick',604800000,'ok','expired'),
    e('u','owner','owner','upgrade',604800001,'expired','expired'),
    e('j','admin','admin','invite',604800002,'expired','expired')]}
};
export const workflowExamples=freeze(examples);
export function workflowExample(name){
  if(!Object.hasOwn(examples,name))throw Error('UQA_WORKFLOW_KIND');
  const {profile,events}=examples[name],kind=name==='lms-failed'?'lms':name;
  return {profile,actions:['validate'],paths:['/workflow'],driver:'workflow',
    cases:[{id:'workflow',path:'/workflow',capability:'workflow',scenario:{kind,events},
      steps:[{action:'validate',target:'workflowMismatches',compare:'equals',expected:0}]}]};
}
