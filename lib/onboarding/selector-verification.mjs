// Only inspect the current guarded page. Never click, submit, or authorize.
export async function verifySelectorCandidate(page,field,selector){
 const base={field,selector,executionAuthorized:false};
 if(typeof selector!=='string'||!selector.trim()||selector.length>1000)return {...base,confidence:'invalid',matches:0,visible:0};
 try{
 const loc=page.locator(selector);
 const matches=await loc.count();
 const visible=await loc.filter({visible:true}).count();
 if(matches!==1||visible!==1)return {...base,matches,visible,confidence:matches===0?'missing':matches>1?'ambiguous':'hidden'};
 const observed=await loc.evaluate(el=>({tag:el.tagName.toLowerCase(),type:el.getAttribute('type'),role:el.getAttribute('role'),disabled:el.matches(':disabled')||el.getAttribute('aria-disabled')==='true'}));
 const compatible=field==='search'?observed.tag==='input'&&observed.type!=='hidden':['product','cart'].includes(field)?observed.tag==='a':['add','checkout'].includes(field)?['a','button','input'].includes(observed.tag):false;
 return {...base,matches,visible,observed,confidence:compatible&&!observed.disabled?'unique_visible_candidate':'review_required'};
 }catch{return {...base,confidence:'invalid',matches:0,visible:0};}
}
