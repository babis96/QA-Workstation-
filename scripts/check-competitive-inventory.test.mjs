import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
test('competitive inventory maps every tracked module to reachable tests',()=>{
 const files=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
 const modules=files.filter(p=>/^lib\/competitive-.*\.mjs$/.test(p));
 const tests=files.filter(p=>/^(scripts\/check-competitive-.*\.test\.mjs|tests\/competitive-.*\.spec\.mjs)$/.test(p));
 const sources=new Set(files.filter(p=>/\.(mjs|cjs|js|ts)$/.test(p)));
 const mapping=Object.fromEntries(modules.map(p=>[p,[]]));
 for(const t of tests){
 const visited=new Set(),queue=[t];
 while(queue.length){const p=queue.pop();if(visited.has(p))continue;visited.add(p);
 const content=fs.readFileSync(p,'utf8');
 for(const match of content.matchAll(/['"](\.{1,2}\/[^'"?]+)(?:\?[^'"]*)?['"]/g)){
 const target=path.posix.normalize(path.posix.join(path.posix.dirname(p),match[1]));
 if(sources.has(target)&&!visited.has(target))queue.push(target);
 }
 }
 for(const m of modules)if(visited.has(m))mapping[m].push(t);
 }
 console.log('TB001_INVENTORY '+JSON.stringify({modules:mapping,tests}));
 assert.ok(modules.length>=22);assert.ok(tests.length>=29);
 assert.deepEqual(Object.keys(mapping).filter(m=>!mapping[m].length),[],'Unmapped competitive modules');
});
