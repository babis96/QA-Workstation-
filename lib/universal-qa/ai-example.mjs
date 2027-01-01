import { freeze } from './contracts.mjs';
const trial=(id,output,latencyMs,costCents)=>({id,output,latencyMs,costCents});
// Synthetic, reviewed reference examples. No model is called.
export const aiExample=freeze({model:'synthetic-model',promptVersion:'prompt-v1',datasetVersion:'dataset-v1',
  examples:[
    {id:'answer',slice:'grounded',referenceId:'ref-1',sourceIds:['doc-1'],
      rules:[{kind:'citations',factual:true,value:null},
        {kind:'json-schema',factual:false,value:{type:'object',required:['answer','citations'],
          properties:{answer:{type:'string'},citations:{type:'array',items:{type:'string'}}}}}],
      trials:[trial('t1','{"answer":"42","citations":["doc-1"]}',100,0),
        trial('t2','{"answer":"42","citations":["doc-1"]}',120,0)]},
    {id:'unknown',slice:'abstention',referenceId:'ref-2',sourceIds:[],
      rules:[{kind:'abstain',factual:true,value:'Insufficient evidence'}],
      trials:[trial('t1','Insufficient evidence',80,0),trial('t2','Insufficient evidence',90,0)]}
  ]});
export function aiPlanExample(name){
  if(!['ai','ai-missing'].includes(name))throw Error('UQA_AI_DATASET');
  const scenario=structuredClone(aiExample);
  if(name==='ai-missing')scenario.examples[0].referenceId=null;
  return {profile:'ai',actions:['validate'],paths:['/ai'],driver:'ai',
    cases:[{id:'ai',path:'/ai',capability:'model-evaluation',scenario,
      steps:[{action:'validate',target:'aiMismatches',compare:'equals',expected:0}]}]};
}
