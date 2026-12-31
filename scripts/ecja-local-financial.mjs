#!/usr/bin/env node
import {financialCases} from '../fixtures/ecja-financial-cases.mjs';
import {runLocalFinancialCoverage} from '../lib/ecja-local-financial-runner.mjs';

// No URL, credentials, or live targets are accepted.
const args=process.argv.slice(2);
try{
 const options={};
 for(let i=0;i<args.length;i+=2){
  if(!['--ids','--engines'].includes(args[i])||!args[i+1])throw Error('INVALID_ARGUMENTS');
  const key=args[i].slice(2);
  if(options[key])throw Error('INVALID_ARGUMENTS');
  options[key]=args[i+1].split(',');
 }
 options.ids??=financialCases().map(c=>c.id);
 const result=await runLocalFinancialCoverage(options);
 console.log(JSON.stringify(result));
 process.exitCode=result.complete?0:2;
}catch{console.error('ECJA_LOCAL_FINANCIAL_PLAN_INVALID');process.exitCode=2;}
