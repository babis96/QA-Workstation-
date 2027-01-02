export function identityExample(mode){
  if(mode==='roles')return {version:1,mode,policy:[
    {role:'owner',actions:['read','edit','delete']},{role:'viewer',actions:['read']},
    {role:'guest',actions:[]}],checks:[{role:'owner',action:'delete',allowed:true},
      {role:'viewer',action:'edit',allowed:false},{role:'guest',action:'read',allowed:false}]};
  return {version:1,mode:'account',events:[
    {op:'register',user:'alice',credential:'cred-one',token:'tok-verify',expect:{status:'created',verified:false}},
    {op:'login',user:'alice',credential:'cred-one',token:'tok-before',remember:false,expect:{status:'denied'}},
    {op:'verify',user:'alice',token:'tok-verify',expect:{status:'verified',verified:true}},
    {op:'login',user:'alice',credential:'cred-one',token:'tok-session',remember:true,
      expect:{status:'authenticated',sessionActive:true}},
    {op:'profile',user:'alice',token:'tok-session',displayName:'Synthetic',expect:{status:'updated'}},
    {op:'requestReset',user:'alice',token:'tok-reset',expect:{status:'reset_requested'}},
    {op:'reset',user:'alice',token:'tok-reset',credential:'cred-two',expect:{status:'reset'}},
    {op:'logout',user:'alice',token:'tok-session',expect:{status:'denied',sessionActive:false}},
    {op:'mfa',user:'alice',expect:{status:'handoff_required'}}]};
}
