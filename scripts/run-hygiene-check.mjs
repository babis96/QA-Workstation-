import {withReservedRunner} from '../lib/qbe-reserved-runner.mjs';
import {checkFixtureHygiene} from '../lib/fixture-hygiene.mjs';
const target=process.argv[2];
try{
 if(!target||process.argv.length!==3)throw Error('QBE_TARGET_REQUIRED');
 const report=await withReservedRunner(target,runner=>checkFixtureHygiene(runner,target),{requireTargetBinding:true});
 console.log(JSON.stringify(report));
}catch(error){
 console.error(JSON.stringify({ok:false,error:/^QBE_[A-Z_]+$/.test(error.message||'')?error.message:'HYGIENE_REVIEW_REQUIRED'}));
 process.exitCode=2;
}
