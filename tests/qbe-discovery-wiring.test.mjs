import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const script=fileURLToPath(new URL('../scripts/discover-site.mjs',import.meta.url));
test('discovery installs fixture guard before navigation',()=>{
 const source=readFileSync(new URL('../scripts/discover-site.mjs',import.meta.url),'utf8');
 const admission=source.indexOf('assertFixtureTarget(start.href)');
 const launch=source.indexOf('await chromium.launch()');
 const context=source.indexOf("browser.newContext({ serviceWorkers: 'block' })");
 const guard=source.indexOf('await installFixtureBrowserGuard(context,start.href,policy.request,monitor.isStopped)');
 const page=source.indexOf('await context.newPage()');
 assert.ok(admission>=0 && admission<launch && launch<context && context<guard && guard<page);
});
test('legacy engagement writes are rejected before browser or policy access',()=>{
 const r=spawnSync(process.execPath,[script,'http://127.0.0.1:1/','--engagement','CANARY_PRIVATE_PATH'],
  {encoding:'utf8',env:{PATH:process.env.PATH}});
 assert.equal(r.status,2);
 assert.match(r.stderr,/QBE_LEGACY_ENGAGEMENT_WRITE_BLOCKED/);
 assert.doesNotMatch(r.stdout+r.stderr,/CANARY_PRIVATE_PATH|QBE_LOCAL_POLICY/);
});
