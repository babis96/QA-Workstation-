#!/usr/bin/env node
import {runLocalPaymentCoverage} from '../lib/ecja-local-payment-runner.mjs';
try{
 if(process.argv.length!==2)throw Error('INVALID_ARGUMENTS');
 const report=await runLocalPaymentCoverage();
 console.log(JSON.stringify(report));process.exitCode=report.complete?0:2;
}catch{console.error('ECJA_PAYMENT_COVERAGE_FAILED');process.exitCode=2;}
