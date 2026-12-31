#!/usr/bin/env node
import {runLocalPerformanceCoverage} from '../lib/ecja-local-performance-runner.mjs';
try{
 if(process.argv.length!==2)throw Error('INVALID_ARGUMENTS');
 const report=await runLocalPerformanceCoverage();
 console.log(JSON.stringify(report));process.exitCode=report.complete?0:2;
}catch{console.error('ECJA_PERFORMANCE_COVERAGE_FAILED');process.exitCode=2;}
