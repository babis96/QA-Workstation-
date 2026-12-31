#!/usr/bin/env node
import {runLocalJourneyCoverage} from '../lib/ecja-local-journey-runner.mjs';
try{
 if(process.argv.length!==2)throw Error('INVALID_ARGUMENTS');
 const report=await runLocalJourneyCoverage();
 console.log(JSON.stringify(report));process.exitCode=report.complete?0:2;
}catch{console.error('ECJA_JOURNEY_COVERAGE_FAILED');process.exitCode=2;}
