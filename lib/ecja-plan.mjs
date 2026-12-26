import fs from 'node:fs';
import {bindAdapterCases} from './competitive-adapters.mjs';
import {coverageLedger} from './competitive-coverage.mjs';
import {mergeEcjaSpecifications} from './ecja-specifications.mjs';
import {findEcjaRunner} from './ecja-runner-registry.mjs';
import {reviewEcjaExecution} from './ecja-execution-plan.mjs';
const catalogDocument=JSON.parse(fs.readFileSync(new URL('./ecja-catalog.json',import.meta.url),'utf8'));
const specificationDocument=JSON.parse(fs.readFileSync(new URL('./ecja-specifications.json',import.meta.url),'utf8'));
export const catalog=mergeEcjaSpecifications(catalogDocument,specificationDocument);
export function planEcja(observation,project){
 const requirements=catalog.map(c=>({id:c.id,project}));
 const reviews=new Map(reviewEcjaExecution(catalog).map(r=>[r.id,r]));
 const mapped=[...reviews.values()].filter(r=>r.mapping?.candidateCapability)
  .map(r=>({id:r.id,capability:r.mapping.candidateCapability}));
 const bindings=new Map(bindAdapterCases(mapped,observation).map(x=>[x.id,x]));
 const cases=catalog.map(c=>({...c,executionPlan:reviews.get(c.id),binding:bindings.get(c.id)??null,runner:findEcjaRunner(c.id),executionAuthorized:false,status:'blocked',reason:findEcjaRunner(c.id)?'FIXTURE_APPROVAL_REQUIRED':'CASE_RUNNER_CERTIFICATION_REQUIRED'}));
 return {cases,coverage:coverageLedger(requirements,requirements.map(r=>({...r,status:'blocked'})))};
}
