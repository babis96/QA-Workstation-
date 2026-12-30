import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import {streamPrivateCommandStatus} from '../lib/dashboard-command-stream.mjs';
import {projectClipboardText} from '../lib/dashboard-clipboard.mjs';

async function stream(command,args){
 const server=http.createServer((_,res)=>streamPrivateCommandStatus(res,command,args));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const response=await fetch('http://127.0.0.1:'+server.address().port);
  assert.match(response.headers.get('cache-control'),/no-store/);
  return await response.text();
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}
test('dashboard streams lifecycle only when output contains split secrets',async()=>{
 const output=await stream(process.execPath,['-e',
  "process.stdout.write('password=CANARY_');process.stderr.write('token=CANARY_SECRET');setTimeout(()=>process.stdout.write('PRIVATE'),10)"]);
 assert.match(output,/Status: started/);assert.match(output,/"exitCode":0/);
 assert.doesNotMatch(output,/CANARY|PRIVATE|password|token/);
});
test('dashboard reports failure without exposing command or spawn errors',async()=>{
 const output=await stream('/missing/CANARY_PRIVATE',[]);
 assert.match(output,/"exitCode":1/);assert.doesNotMatch(output,/CANARY|missing|ENOENT/);
 const failed=await stream(process.execPath,['-e',"console.error('CANARY_PRIVATE');process.exit(7)"]);
 assert.match(failed,/"exitCode":1/);assert.doesNotMatch(failed,/CANARY/);
});
test('clipboard accepts only projected statuses and bounded retest commands',()=>{
 assert.equal(projectClipboardText('password=CANARY\nStatus: started\nStatus: failed','output'),
  'Status: started\nStatus: failed');
 assert.throws(()=>projectClipboardText('password=CANARY','output'),/REVIEW_REQUIRED/);
 assert.equal(projectClipboardText('.\\qa.ps1 retest alpha -RunId 123e4567-e89b-42d3-a456-426614174000','retest'),
  '.\\qa.ps1 retest alpha -RunId 123e4567-e89b-42d3-a456-426614174000');
 for(const value of ['.\\qa.ps1 retest alpha -RunId x; secret','raw private output','.\\qa.ps1 retest alpha -RunId SECRET_TOKEN'])
  assert.throws(()=>projectClipboardText(value,'retest'),/REVIEW_REQUIRED/);
});
test('dashboard routes and clipboard use the reviewed boundaries',()=>{
 const server=fs.readFileSync(new URL('../dashboard/server.mjs',import.meta.url),'utf8');
 const html=fs.readFileSync(new URL('../dashboard/index.html',import.meta.url),'utf8');
 assert.equal((server.match(/USE_OPERATOR_JOB_ENDPOINT/g)||[]).length,3);
 assert.match(server,/createOperatorJobs/);
 assert.doesNotMatch(server,/runCommandStream|child\.stdout\.on\('data'/);
 assert.match(html,/projectClipboardText\(t,l\)/);
 assert.match(server,/\/modules\/dashboard-clipboard\.mjs/);
});
test('dashboard serves the clipboard boundary as a local JavaScript module',async()=>{
 const {server}=await import('../dashboard/server.mjs');
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const response=await fetch('http://127.0.0.1:'+server.address().port+'/modules/dashboard-clipboard.mjs');
  assert.equal(response.status,200);assert.match(response.headers.get('content-type'),/javascript/);
  assert.match(await response.text(),/export function projectClipboardText/);
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
});
