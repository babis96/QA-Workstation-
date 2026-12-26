import fs from 'node:fs';
import {bindAdapterCases} from './competitive-adapters.mjs';
import {coverageLedger} from './competitive-coverage.mjs';
import {mergeEcjaSpecifications} from './ecja-specifications.mjs';
const catalogDocument=JSON.parse(fs.readFileSync(new URL('./ecja-catalog.json',import.meta.url),'utf8'));
const specificationDocument=JSON.parse(fs.readFileSync(new URL('./ecja-specifications.json',import.meta.url),'utf8'));
export const catalog=mergeEcjaSpecifications(catalogDocument,specificationDocument);
export function planEcja(observation,project){
 const requirements=catalog.map(c=>({id:c.id,project}));
 const capabilities={4:'search',5:'search',6:'search',7:'filters',8:'filters',9:'filters',10:'filters',13:'product',16:'product',24:'product',25:'cart',27:'cart',31:'cart',32:'cart',33:'cart',36:'checkout',37:'checkout',38:'account',39:'checkout',44:'checkout',45:'checkout'};
 const mapped=catalog.filter(c=>capabilities[Number(c.id.slice(-3))]).map(c=>({id:c.id,capability:capabilities[Number(c.id.slice(-3))]}));
 const bindings=new Map(bindAdapterCases(mapped,observation).map(x=>[x.id,x]));
 const cases=catalog.map(c=>({...c,binding:bindings.get(c.id)??null,runner:null,executionAuthorized:false,status:'blocked',reason:'CASE_RUNNER_CERTIFICATION_REQUIRED'}));
 return {cases,coverage:coverageLedger(requirements,requirements.map(r=>({...r,status:'blocked'})))};
}
