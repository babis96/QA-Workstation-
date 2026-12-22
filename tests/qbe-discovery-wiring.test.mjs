import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('discovery installs fixture guard before navigation',()=>{
 const source=readFileSync(new URL('../scripts/discover-site.mjs',import.meta.url),'utf8');
 const admission=source.indexOf('assertFixtureTarget(start.href)');
 const launch=source.indexOf('await chromium.launch()');
 const context=source.indexOf("browser.newContext({ serviceWorkers: 'block' })");
 const guard=source.indexOf('await installFixtureBrowserGuard(context, start.href, policy.request,()=>store.isExecutionStopped())');
 const page=source.indexOf('await context.newPage()');
 assert.ok(admission>=0 && admission<launch && launch<context && context<guard && guard<page);
});
