const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&[Object.prototype,null].includes(Object.getPrototypeOf(x));
const id=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.-]{0,95}$/.test(x);
const keys=(x,expected)=>plain(x)&&Object.keys(x).sort().join(',')===expected;
export function validateAiScenario(s){
  if(!keys(s,'datasetVersion,examples,model,promptVersion')||!id(s.datasetVersion)||!id(s.promptVersion)||
    typeof s.model!=='string'||!/^[-A-Za-z0-9_./:]{1,100}$/.test(s.model)||
    !Array.isArray(s.examples)||!s.examples.length||s.examples.length>100)throw Error('UQA_AI_DATASET');
  const ids=new Set();let trials=0,bytes=0;
  for(const x of s.examples){
    if(!keys(x,'id,referenceId,rules,slice,sourceIds,trials')||!id(x.id)||ids.has(x.id)||!id(x.slice)||
      !(x.referenceId===null||id(x.referenceId))||!Array.isArray(x.sourceIds)||x.sourceIds.length>50||
      x.sourceIds.some(v=>!id(v))||new Set(x.sourceIds).size!==x.sourceIds.length||
      !Array.isArray(x.rules)||!x.rules.length||x.rules.length>20||!Array.isArray(x.trials)||
      !x.trials.length||x.trials.length>10)throw Error('UQA_AI_EXAMPLE');
    ids.add(x.id);
    for(const r of x.rules){
      if(!keys(r,'factual,kind,value')||typeof r.factual!=='boolean'||
        !['equals','contains','json-schema','citations','abstain'].includes(r.kind))throw Error('UQA_AI_RULE');
      if(['equals','contains','abstain'].includes(r.kind)&&(typeof r.value!=='string'||r.value.length>4096))
        throw Error('UQA_AI_RULE');
      if(r.kind==='json-schema'&&!plain(r.value)||r.kind==='citations'&&r.value!==null)throw Error('UQA_AI_RULE');
    }
    const seen=new Set();
    for(const t of x.trials){
      if(!keys(t,'costCents,id,latencyMs,output')||!id(t.id)||seen.has(t.id)||typeof t.output!=='string'||
        t.output.length>4096||![t.latencyMs,t.costCents].every(v=>v===null||Number.isSafeInteger(v)&&v>=0)||
        t.latencyMs>86400000||t.costCents>1000000000)
        throw Error('UQA_AI_TRIAL');
      seen.add(t.id);trials++;bytes+=Buffer.byteLength(t.output);
    }
  }
  if(trials>500||bytes>1048576)throw Error('UQA_AI_LIMIT');
  return true;
}
