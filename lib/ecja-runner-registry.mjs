import {t013Registration,prepareT013,runT013} from './ecja-t013-runner.mjs';
const runners=new Map([[t013Registration.caseId,Object.freeze({
 registration:t013Registration,prepare:prepareT013,execute:runT013
})]]);
export function findEcjaRunner(caseId){return runners.get(caseId)?.registration??null;}
export function prepareEcjaCase(caseId,args){
 const runner=runners.get(caseId);
 if(!runner)throw Error('ECJA_RUNNER_UNAVAILABLE');
 return runner.prepare(args);
}
export function runEcjaCase(caseId,args){
 const runner=runners.get(caseId);
 if(!runner)throw Error('ECJA_RUNNER_UNAVAILABLE');
 return runner.execute(args);
}
