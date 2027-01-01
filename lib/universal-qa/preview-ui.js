const rows=document.querySelector('#rows'), profile=document.querySelector('#profile');
const message=document.querySelector('#message'), results=document.querySelector('#results');
let session;
function element(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;}
function select(options,value){const s=element('select');for(const v of options){const o=element('option',v);o.value=v;s.append(o);}s.value=value;return s;}
function addRow(initial={}) {
  const row=element('div');row.className='row';
  const api=profile.value==='api';
  const path=select(api?['/api/items']:['/','/about','/missing'],initial.path|| (api?'/api/items':'/'));
  const capability=select(api?['rest']:['navigation','content','forms'],initial.capability||(api?'rest':'navigation'));
  const target=select(api?['status','body']:['page','scopedLinks','imagesLoaded','imageAlt','formCount','fieldLabels'],initial.target||(api?'status':'page'));
  const expected=element('input');expected.value=JSON.stringify(initial.expected??200);
  for(const [control,label] of [[path,'Διαδρομή'],[capability,'Δυνατότητα'],[target,'Στόχος'],[expected,'Αναμενόμενο JSON']])
    control.setAttribute('aria-label',label);
  capability.onchange=()=>{
    const choices={navigation:['page','scopedLinks'],content:['imagesLoaded','imageAlt'],forms:['formCount','fieldLabels'],rest:['status','body']};
    target.replaceChildren(...choices[capability.value].map(v=>{const o=element('option',v);o.value=v;return o;}));
  };
  const remove=element('button','×');remove.type='button';remove.setAttribute('aria-label','Αφαίρεση');remove.onclick=()=>row.remove();
  row.append(path,capability,target,expected,remove);rows.append(row);
}
function defaults(){rows.replaceChildren();if(profile.value==='api')addRow();else for(const path of ['/','/about','/missing'])addRow({path});}
profile.onchange=defaults;document.querySelector('#add').onclick=()=>{if(rows.children.length<20)addRow();};
document.querySelector('#run').onclick=async()=>{
  const button=document.querySelector('#run');button.disabled=true;message.textContent='Εκτέλεση…';
  try{
    const cases=Array.from(rows.children,(row,i)=>{
      const [path,capability,target,expected]=row.children;
      return {id:'case'+i,path:path.value,capability:capability.value,
        steps:[{action:'read',target:target.value,compare:'equals',expected:JSON.parse(expected.value)}]};
    });
    const r=await fetch('/api/run',{method:'POST',headers:{'content-type':'application/json','x-uqa-token':session.token},
      body:JSON.stringify({profile:profile.value,cases})});
    const data=await r.json();if(!r.ok)throw Error(data.error||'request failed');
    results.replaceChildren();
    for(const result of data.results){
      const tr=element('tr');for(const v of [result.caseId,result.verdict,JSON.stringify(result.expected),JSON.stringify(result.actual)]){
        const td=element('td',v);tr.append(td);
      }tr.children[1].className=result.verdict;results.append(tr);
    }
    document.querySelector('#summary').textContent=Object.entries(data.summary.counts).filter(([,n])=>n).map(([v,n])=>v+' '+n).join(' · ');
    document.querySelector('#evidence').textContent=JSON.stringify(data,null,2);message.textContent='Η εκτέλεση ολοκληρώθηκε.';
  }catch(e){message.textContent='Αποτυχία ελέγχου σχεδίου · '+e.message;}finally{button.disabled=false;}
};
fetch('/api/session').then(r=>r.json()).then(s=>{session=s;defaults();}).catch(()=>{message.textContent='Η σύνδεση απέτυχε.';});
