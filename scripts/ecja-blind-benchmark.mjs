#!/usr/bin/env node
import {runBlindBenchmark} from '../lib/ecja-blind-benchmark.mjs';
try{
 if(process.argv.length>3)throw Error('BENCHMARK_PLAN_INVALID');
 const report=await runBlindBenchmark({engine:process.argv[2]??'chromium'});
 console.log(JSON.stringify(report));process.exitCode=report.matches?0:2;
}catch{console.error('BLIND_BENCHMARK_INCOMPLETE');process.exitCode=2;}
