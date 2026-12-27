// Never executes actions or changes assertions.
export async function inspectSelector(page, fingerprint){
 const {tag,type,name,selector}=fingerprint??{};
 if(!['input','button','select','a'].includes(tag)||typeof name!=='string'||!name.trim()||typeof selector!=='string'||selector.length>300)throw Error('INVALID_FINGERPRINT');
 return page.evaluate(({tag,type,name,selector})=>{
  const normalize=s=>String(s??'').trim().replace(/\s+/g,' ');
  const matches=e=>e.localName===tag&&(!type||e.getAttribute('type')===type)&&normalize(e.getAttribute('aria-label')||Array.from(e.labels||[]).map(l=>l.textContent).join(' ')||e.textContent)===normalize(name)&&!e.disabled&&e.getClientRects().length>0;
  let original=[];try{original=[...document.querySelectorAll(selector)]}catch{}
  const candidates=[...document.querySelectorAll(tag)].filter(matches);
  if(original.length===1&&candidates.length===1&&original[0]===candidates[0])return {status:'unchanged',confidence:'exact',executionAuthorized:false};
  if(original.length||candidates.length!==1)return {status:'blocked',confidence:'none',executionAuthorized:false,count:candidates.length};
  const e=candidates[0];const id=e.id;
  if(!id||document.querySelectorAll('#'+CSS.escape(id)).length!==1)return {status:'blocked',confidence:'none',executionAuthorized:false};
  return {status:'review-required',candidate:'#'+CSS.escape(id),confidence:'semantic-match',executionAuthorized:false};
 },{tag,type,name,selector});
}
