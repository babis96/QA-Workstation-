import {assertFixtureTarget} from './qbe-execution-gateway.mjs';

// These records identify boundaries. They do not grant permission to execute.
const boundary=(runner,approval,enabled,denial)=>Object.freeze({version:1,runner,approval,enabled,denial});
const boundaries=Object.freeze({
 'local-fixture':boundary('fixture','fixture-execution-grant',true,null),
 staging:boundary('staging','separate-staging-approval',false,'STAGING_ENVIRONMENT_REQUIRES_SEPARATE_ADAPTER'),
 production:boundary('production','separate-production-approval',false,'PRODUCTION_ENVIRONMENT_REQUIRES_SEPARATE_POLICY')
});
export function environmentBoundary(environment){
 return typeof environment==='string'&&Object.hasOwn(boundaries,environment)?boundaries[environment]:null;
}
export function evaluateEnvironmentBoundary({environment,runner,target}={}){
 const rule=environmentBoundary(environment);
 const deny=reason=>({allowed:false,reason});
 if(!rule)return deny('FIXTURE_ENVIRONMENT_REQUIRED');
 // A named external runner still requires its own authorized adapter.
 if(!rule.enabled)return deny(rule.denial);
 if(runner!==rule.runner)return deny('ENVIRONMENT_RUNNER_MISMATCH');
 try{assertFixtureTarget(target);}catch{return deny('QBE_EXTERNAL_EXECUTION_BLOCKED');}
 return {allowed:true,reason:'FIXTURE_BOUNDARY_OK'};
}
