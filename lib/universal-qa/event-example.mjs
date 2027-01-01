function e(id,version,delta,attempt,failUntil,signature,atMs,status,applied,total){
  return {id,version,delta,attempt,failUntil,signature,atMs,expected:{status,applied,total}};
}
export function eventPlanExample(){
  return {profile:'api',actions:['validate'],paths:['/events'],driver:'events',
    cases:[{id:'events',path:'/events',capability:'events',scenario:{version:1,events:[
      e('one',1,5,1,1,'valid',0,'retry',false,0),
      e('one',1,5,2,1,'valid',1000,'ok',true,5),
      e('one',1,5,3,1,'valid',2000,'ok',false,5),
      e('one',1,7,4,0,'valid',3000,'conflict',false,5),
      e('bad',1,1,1,0,'invalid',4000,'unauthorized',false,5),
      e('v2',2,1,1,0,'valid',5000,'unsupported',false,5)
    ]},steps:[{action:'validate',target:'eventMismatches',compare:'equals',expected:0}]}]};
}
