import test from 'node:test';
import assert from 'node:assert/strict';
import legacy from '../../lib/qbe-product-contract.cjs';
import onboarding from '../../lib/qbe-onboarding.cjs';
import { assertFixtureTarget, fixtureRequestAllowed } from '../../lib/qbe-execution-gateway.mjs';
import { profileFor, compilePlan } from '../../lib/universal-qa/contracts.mjs';

test('commerce contract and original authorization remain unchanged', () => {
  const scope={domains:1,languages:1,currencies:1,environments:1,urls:3,skus:1,journeys:1,retests:1};
  const quote=legacy.draftQuote({sku:'ECJA-099',version:1,scope});
  assert.equal(quote.priceCents,9900); assert.equal(quote.saleEnabled,false);
  assert.throws(()=>legacy.assertSaleAllowed(),/SALE_BLOCKED/);
  assert.equal(onboarding.prepareOnboarding({scope}).executionAuthorized,false);
  assert.throws(()=>assertFixtureTarget('https://example.com/'),/EXTERNAL/);
  assert.equal(fixtureRequestAllowed('http://127.0.0.1:1','http://127.0.0.1:1/','POST'),false);
});
test('new profile does not inherit commerce fields or silently execute checkout', () => {
  assert.equal(profileFor('website').capabilities.includes('checkout'),false);
  assert.equal(profileFor('commerce').capabilities.includes('checkout'),true);
  const grant={id:'g',tenant:'t',project:'p',build:'b',origin:'http://127.0.0.1:1',
    environment:'fixture',revision:1,expiresAt:1000,revoked:false,costCents:0,paths:['/'],actions:['read']};
  const p=compilePlan({profile:profileFor('commerce'),grant,cases:[{id:'checkout',
    capability:'checkout',path:'/',steps:[{action:'read',target:'cart',compare:'equals',expected:1}]}]});
  assert.equal(p.cases[0].executable,false);
});
