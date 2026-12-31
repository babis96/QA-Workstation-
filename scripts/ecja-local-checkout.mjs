#!/usr/bin/env node
import {localCheckoutCaseIds,runLocalCheckoutCoverage} from '../lib/ecja-local-checkout-runner.mjs';
try{
 const args=process.argv.slice(2),options={};
 for(let i=0;i<args.length;i+=2){
  if(!['--ids','--engines'].includes(args[i])||!args[i+1])throw Error('INVALID_ARGUMENTS');
  const key=args[i].slice(2);if(options[key])throw Error('INVALID_ARGUMENTS');options[key]=args[i+1].split(',');
 }
 options.ids??=localCheckoutCaseIds();
 const result=await runLocalCheckoutCoverage(options);
 console.log(JSON.stringify(result));process.exitCode=result.complete?0:2;
}catch{console.error('CHECKOUT_PLAN_INVALID');process.exitCode=2;}
