'use strict';
const {execFileSync}=require('node:child_process');
const files=execFileSync('git',['diff','--cached','--name-only','--diff-filter=ACMR','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const blocked=files.filter(p=>/(^|\/)(clients|artifacts|test-results|playwright-report|discovery)(\/|$)|(^|\/)\.env(?:\.|$)|\.(?:sqlite(?:3)?(?:-wal|-shm)?|db|pem|key|p12)$/i.test(p)||(/^engagements\//i.test(p)&&!/^engagements\/demo-shop\//.test(p)));
if(blocked.length){console.error('QBE_PRIVATE_STAGED_ARTIFACT_BLOCKED');process.exitCode=1;}
