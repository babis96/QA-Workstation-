import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'qa-public-policy-'));
const demo=JSON.parse(fs.readFileSync(path.join(root,'sites.json'),'utf8'));
const env={...process.env};for(const k of ['SITE_URL','QA_USER','QA_PASS','QA_SITES'])delete env[k];
const check=(cfg,extra={})=>{
  fs.writeFileSync(path.join(dir,'sites.json'),JSON.stringify(cfg));
  return spawnSync(process.execPath,[path.join(root,'scripts/guard-public-demo.mjs')],{cwd:dir,env:{...env,...extra},encoding:'utf8'});
};
try{
  assert.equal(check(demo).status,0);
  const external=structuredClone(demo);external.sites[0].baseURL='https://customer.invalid';
  const client=structuredClone(demo);client.sites[0].client='PRIVATE_CLIENT_MARKER';
  const mixed=structuredClone(demo);mixed.sites.push({...demo.sites[0],name:'PRIVATE_CLIENT_MARKER'});
  const redirect=structuredClone(demo);redirect.sites[0].pages=[{path:'https://customer.invalid/private'}];
  const attempts=[check(external),check(client),check(mixed),check(redirect),check(demo,{SITE_URL:'https://customer.invalid'}),check(demo,{QA_USER:'PRIVATE_CLIENT_MARKER'}),check(demo,{QA_PASS:'PRIVATE_CLIENT_MARKER'}),check(demo,{QA_SITES:'PRIVATE_CLIENT_MARKER'})];
  for(const a of attempts){assert.equal(a.status,1);assert.ok(!a.stdout.includes('Public demo scope verified'));assert.ok(!a.stderr.includes('PRIVATE_CLIENT_MARKER'));}
  console.log('PASS · public demo denied 8 private configuration/credential/redirect attempts without leaking marker');
}finally{fs.rmSync(dir,{recursive:true,force:true});}
