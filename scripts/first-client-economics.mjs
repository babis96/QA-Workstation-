#!/usr/bin/env node
import economics from '../lib/first-client-unit-economics.cjs';
try{
 if(process.argv.length!==2)throw Error('INVALID_ARGUMENTS');
 let size=0;const chunks=[];
 for await(const chunk of process.stdin){
  size+=chunk.length;if(size>1048576)throw Error('INPUT_TOO_LARGE');chunks.push(chunk);
 }
 const result=economics.estimateFirstClientEconomics(JSON.parse(Buffer.concat(chunks).toString('utf8')));
 console.log(JSON.stringify(result));process.exitCode=result.state==='SCENARIO_ESTIMATE'?0:2;
}catch{console.error('FIRST_CLIENT_ECONOMICS_INVALID');process.exitCode=2;}
