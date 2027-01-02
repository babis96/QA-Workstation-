import test from 'node:test';
import assert from 'node:assert/strict';
import { localizationExample } from '../../lib/universal-qa/localization-example.mjs';
import { checkLocalization,executeLocalLocalization } from '../../lib/universal-qa/localization.mjs';
import { compilePlan,profileFor } from '../../lib/universal-qa/contracts.mjs';
test('locale snapshots cover RTL, DST, currency, plural and Unicode',async()=>{
  const scenario=localizationExample(),check=checkLocalization(scenario);
  assert.equal(check.mismatches,0);
  assert.ok(check.checks.some(c=>c.locale==='ar-SA'&&c.field==='dir'&&c.match));
  scenario.locales[0].observed.time='02:30';
  scenario.locales[3].observed.dir='ltr';
  scenario.locales[1].observed.storedText='Hello';
  assert.equal(checkLocalization(scenario).mismatches,3);
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:12345',
    paths:['/'],actions:['validate'],environment:'fixture',revision:1,expiresAt:Date.now()+60000,revoked:false,costCents:0};
  const plan=compilePlan({profile:profileFor('website'),grant,cases:[{id:'locale',path:'/',capability:'localization',
    steps:[{action:'validate',target:'localeMismatches',compare:'equals',expected:0}],scenario}]});
  const result=await executeLocalLocalization({plan,grant,run:'run'});
  assert.equal(result.results[0].verdict,'FAIL');assert.equal(result.results[0].actual,3);
});
