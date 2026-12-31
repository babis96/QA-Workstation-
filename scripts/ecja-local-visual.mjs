#!/usr/bin/env node
import {prepareLocalVisualCandidate,runLocalVisualCoverage} from '../lib/ecja-local-visual-runner.mjs';
try{
 const args=process.argv.slice(2);
 if(args.length===2&&args[0]==='--prepare'){
  if(!process.env.ECJA_VISUAL_BASELINE_DIRECTORY)throw Error('DIRECTORY_REQUIRED');
  console.log(JSON.stringify(await prepareLocalVisualCandidate(args[1],process.env.ECJA_VISUAL_BASELINE_DIRECTORY)));
 }else if(args.length===0){
  const report=await runLocalVisualCoverage();console.log(JSON.stringify(report));process.exitCode=report.complete?0:2;
 }else throw Error('INVALID_ARGUMENTS');
}catch{console.error('ECJA_VISUAL_OPERATION_BLOCKED');process.exitCode=2;}
