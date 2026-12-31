#!/usr/bin/env node
import {planLocalEcjaCoverage,runLocalEcjaCoverage} from '../lib/ecja-local-coverage.mjs';
try{
 const args=process.argv.slice(2),options={};let planOnly=false;
 for(let i=0;i<args.length;){
  if(args[i]==='--plan'&&!planOnly){planOnly=true;i++;continue;}
  if(!['--ids','--engines'].includes(args[i])||!args[i+1])throw Error('INVALID_ARGUMENTS');
  const key=args[i].slice(2);if(options[key])throw Error('INVALID_ARGUMENTS');
  options[key]=args[i+1].split(',');i+=2;
 }
 const result=planOnly?planLocalEcjaCoverage(options):await runLocalEcjaCoverage(options);
 console.log(JSON.stringify(result));
 process.exitCode=planOnly||result.complete?0:2;
}catch{console.error('ECJA_LOCAL_COVERAGE_FAILED');process.exitCode=2;}
