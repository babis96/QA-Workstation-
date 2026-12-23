import {exploratoryPlan,recordExploratory} from './competitive-exploratory.mjs';

export function mountExploratoryForm(container,{save}){
 if(typeof save!=='function')throw Error('EXPLORATORY_SAVE_REQUIRED');
 const doc=container.ownerDocument;
 const form=doc.createElement('form');
 const field=(label,tag,name,max)=>{
  const wrapper=doc.createElement('label');
  wrapper.textContent=label;
  const el=doc.createElement(tag);el.name=name;el.required=true;
  if(max)el.maxLength=max;
  wrapper.append(el);form.append(wrapper);return el;
 };
 const option=(select,value,label)=>{const o=doc.createElement('option');o.value=value;o.textContent=label;select.append(o);};
 const charter=field('Exploratory charter','select','charterId');
 for(const c of exploratoryPlan())option(charter,c.id,c.task+' — '+c.focus);
 const status=field('Result','select','status');
 for(const s of ['passed','failed','blocked'])option(status,s,s);
 const steps=field('Steps (one per line)','textarea','steps',15030);
 const expected=field('Expected result','textarea','expected',2000);
 const actual=field('Actual result','textarea','actual',2000);
 const impact=field('Customer impact','textarea','impact',2000);
 const sync=()=>{impact.required=status.value==='failed';impact.parentElement.hidden=!impact.required;};
 status.addEventListener('change',sync);sync();
 const button=doc.createElement('button');button.type='submit';button.textContent='Save exploratory record';form.append(button);
 const message=doc.createElement('p');message.setAttribute('role','status');form.append(message);
 let pending=false;
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(pending)return;
  pending=true;button.disabled=true;
  try{
   const record=recordExploratory({charterId:charter.value,status:status.value,steps:steps.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean),expected:expected.value,actual:actual.value,impact:impact.value});
   await save(record);message.textContent='Record saved';form.reset();sync();
  }catch(error){message.textContent='Record not saved. Check fields or retry.';console.error('EXPLORATORY_SAVE_FAILED',error?.message);}
  finally{pending=false;button.disabled=false;}
 });
 container.append(form);return form;
}
