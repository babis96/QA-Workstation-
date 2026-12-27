import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
test('legacy inventory enumerates tracked tests and maps local dependencies',()=>{
 const files=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
 const source=new Set(files.filter(p=>/\.(mjs|cjs|js|ts)$/.test(p)));
 const tests=files.filter(p=>(/^tests\//.test(p)&&/\.(test|spec)\.(mjs|cjs|js|ts)$/.test(p)&&!p.includes('/competitive-'))||/^scripts\/check-competitive-legacy-.*\.test\.mjs$/.test(p));
 const mapping={};
 for(const t of tests){
 const visited=new Set(),queue=[t];
 while(queue.length){const p=queue.pop();if(visited.has(p))continue;visited.add(p);
 for(const m of fs.readFileSync(p,'utf8').matchAll(/['"](\.{1,2}\/[^'"?]+)(?:\?[^'"]*)?['"]/g)){
 const base=path.posix.normalize(path.posix.join(path.posix.dirname(p),m[1]));
 for(const candidate of [base,...['.ts','.js','.mjs','.cjs'].map(e=>base+e)])if(source.has(candidate)&&!visited.has(candidate))queue.push(candidate);
 }}
 mapping[t]=[...visited].filter(p=>p!==t).sort();
 }
 const mapped=new Set(Object.values(mapping).flat());
 const unmapped=files.filter(p=>/^lib\//.test(p)&&source.has(p)&&!p.includes('/competitive-')&&!mapped.has(p));
 console.log('TB001_LEGACY '+JSON.stringify({tests:mapping,unmapped,scope:'static dependencies, not execution evidence'}));
 assert.ok(tests.length>=50);assert.equal(Object.keys(mapping).length,tests.length);
 assert.ok(Object.values(mapping).some(x=>x.length>0));
});
