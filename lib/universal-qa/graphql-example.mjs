import { graphqlRequest } from './graphql-spec.mjs';
import { freeze } from './contracts.mjs';
export const graphqlExample=freeze({operation:'GetItem',variableTypes:{id:'ID!'},variables:{id:'item'},
  selection:[{field:'item',args:{id:'id'},select:[{field:'id'},{field:'title'}]}],
  dataSchema:{type:'object',required:['item'],additionalProperties:false,properties:{
    item:{type:'object',required:['id','title'],additionalProperties:false,
      properties:{id:{type:'string'},title:{type:'string'}}}}},
  expectedErrors:[],allowNullData:false});
export function graphqlPlanExample(name){
  if(!['graphql','graphql-error'].includes(name))throw Error('UQA_GRAPHQL_CONTRACT');
  const scenario=structuredClone(graphqlExample);
  if(name==='graphql-error'){
    scenario.variables.id='missing';scenario.expectedErrors=[{path:['item'],code:'NOT_FOUND'}];scenario.allowNullData=true;
  }
  return {profile:'api',actions:['read'],paths:['/graphql'],driver:'graphql',
    cases:[{id:'graphql',path:'/graphql',capability:'graphql',scenario,
      steps:[{action:'read',target:'graphqlMismatches',compare:'equals',expected:0}]}]};
}
export function graphqlExampleUrl(url){
  const u=new URL(url),expected=graphqlRequest(graphqlExample),keys=[...u.searchParams.keys()];
  if(keys.length!==3||new Set(keys).size!==3||keys.some(k=>!['query','operationName','variables'].includes(k))||
    u.searchParams.get('query')!==expected.query||u.searchParams.get('operationName')!==expected.operationName)return null;
  try{
    const vars=JSON.parse(u.searchParams.get('variables'));
    if(!vars||Object.keys(vars).join(',')!=='id'||typeof vars.id!=='string'||vars.id.length>64)return null;
    return vars.id==='item'?{data:{item:{id:'item',title:'Synthetic item'}}}:
      {data:null,errors:[{message:'Item not found',path:['item'],extensions:{code:'NOT_FOUND'}}]};
  }catch{return null;}
}
