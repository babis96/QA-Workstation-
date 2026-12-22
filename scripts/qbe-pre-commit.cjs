'use strict';
const {execFileSync}=require('node:child_process');
const ci=process.argv[2]==='--ci';
const range=process.argv.slice(3);
if(ci&&range.length!==2)throw Error('QBE_CI_RANGE_REQUIRED');
const files=execFileSync('git',['diff',...(ci?range:['--cached']),'--name-only','--diff-filter=ACMR','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const blocked=files.filter(p=>/(^|\/)(clients|artifacts|test-results|playwright-report|discovery)(\/|$)|(^|\/)\.env(?:\.|$)|\.(?:sqlite(?:3)?(?:-wal|-shm)?|db|pem|key|p12)$/i.test(p)||(/^engagements\//i.test(p)&&!/^engagements\/demo-shop\//.test(p)));
if(blocked.length){console.error('QBE_PRIVATE_STAGED_ARTIFACT_BLOCKED');process.exitCode=1;}

for(const file of files){
 const blob=execFileSync('git',['show',(ci?range[1]+':':':')+file],{maxBuffer:32*1024*1024});
 const value=blob.toString('utf8');
 if(/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{36,}\b|\bAKIA[A-Z0-9]{16}\b/.test(value)){
  console.error('QBE_CREDENTIAL_SIGNATURE_BLOCKED');process.exitCode=1;
 }
}
