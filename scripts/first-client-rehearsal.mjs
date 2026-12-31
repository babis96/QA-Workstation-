#!/usr/bin/env node
import {parseArgs} from 'node:util';
import {runFirstClientRehearsal} from '../lib/first-client-rehearsal.mjs';
try{
 const {values}=parseArgs({options:{directory:{type:'string'},resume:{type:'boolean',default:false}}});
 if(!values.directory)throw Error('REHEARSAL_PRIVATE_DIRECTORY_REQUIRED');
 const result=runFirstClientRehearsal({directory:values.directory,resume:values.resume});
 console.log(JSON.stringify(result));process.exitCode=result.state==='LAB_REHEARSAL_PASSED'?0:2;
}catch(error){
 console.error(/^[A-Z_]+$/.test(error.message)?error.message:'REHEARSAL_BLOCKED');
 process.exitCode=2;
}
