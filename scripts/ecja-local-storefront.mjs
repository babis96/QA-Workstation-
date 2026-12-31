#!/usr/bin/env node
import {localStorefrontCaseIds,runLocalStorefrontCoverage} from '../lib/ecja-local-storefront-runner.mjs';
try{
 const args=process.argv.slice(2);
 if(args.length)throw Error('INVALID_ARGUMENTS');
 const r=await runLocalStorefrontCoverage({ids:localStorefrontCaseIds()});
 console.log(JSON.stringify(r));process.exitCode=r.complete?0:2;
}catch{console.error('ECJA_STOREFRONT_COVERAGE_FAILED');process.exitCode=2;}
