#!/usr/bin/env node
import {runLocalTransportCoverage} from '../lib/ecja-local-transport-runner.mjs';
try{
 if(process.argv.length!==2)throw Error('INVALID_ARGUMENTS');
 const report=await runLocalTransportCoverage();
 console.log(JSON.stringify(report));process.exitCode=report.complete?0:2;
}catch{console.error('ECJA_TRANSPORT_COVERAGE_FAILED');process.exitCode=2;}
