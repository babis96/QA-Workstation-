const keys=(o,k)=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===k;
const id=x=>typeof x==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,95}$/.test(x);
const fields=['id','owner','amountCents','status'];
const value=(key,v)=>v===null||(key==='id'||key==='owner'?id(v):
  key==='amountCents'?Number.isSafeInteger(v):typeof v==='string'&&v.length<=80);
const row=r=>keys(r,'amountCents,id,owner,status')&&fields.every(k=>value(k,r[k]));
export function validateDataScenario(s){
  if(!keys(s,'api,changes,mode,owners,seed,simulateRollback,ui,version')||s.version!==1||
    !['integrity','migration','layers'].includes(s.mode)||typeof s.simulateRollback!=='boolean'||
    !Array.isArray(s.owners)||s.owners.length>200||s.owners.some(x=>!id(x))||
    new Set(s.owners).size!==s.owners.length||
    [s.seed,s.ui,s.api].some(a=>!Array.isArray(a)||a.length>500||a.some(r=>!row(r)))||
    !Array.isArray(s.changes)||s.changes.length>500)throw Error('UQA_DATA_SCENARIO');
  if(s.mode!=='layers'&&(s.ui.length||s.api.length)||s.mode==='layers'&&
    (s.changes.length||s.simulateRollback)||s.mode!=='migration'&&s.simulateRollback)
    throw Error('UQA_DATA_SCENARIO');
  for(const c of s.changes){
    if(c?.op==='insert'&&keys(c,'op,row')&&row(c.row))continue;
    if(c?.op==='delete'&&keys(c,'id,op')&&id(c.id))continue;
    if(c?.op==='update'&&keys(c,'field,id,op,value')&&id(c.id)&&
      fields.slice(1).includes(c.field)&&value(c.field,c.value))continue;
    throw Error('UQA_DATA_CHANGE');
  }
  return true;
}
