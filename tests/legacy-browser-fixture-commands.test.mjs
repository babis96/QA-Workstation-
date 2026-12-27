import test from 'node:test';
import {runLegacyFixture} from './helpers/run-legacy-fixture.mjs';

test("checkout fixture checks isolated reports",{timeout:570000},()=>runLegacyFixture("scripts/check-checkout.mjs",/Checkout regression verified/));
test("delivery fixture checks recovery and private PDF output",{timeout:570000},()=>runLegacyFixture("scripts/check-delivery.mjs",/PASS · multipage Greek PDF/));
test("extra fixture checks detect defects without false findings",{timeout:570000},()=>runLegacyFixture("scripts/check-extra.mjs",/PASS · επιπλέον έλεγχοι/));
test("journey fixture checks accessibility and performance",{timeout:570000},()=>runLegacyFixture("scripts/check-journey-a11y.mjs",/check-journey-a11y: OK/));
test("P0 browser fixture checks visual changes",{timeout:570000},()=>runLegacyFixture("scripts/check-p0-browser.mjs",/P0_BROWSER_OK/));
test("pages fixture checks clean and faulty reports",{timeout:570000},()=>runLegacyFixture("scripts/check-pages-fixture.mjs",/D12.*blocked as required/));
test("pricing fixture checks exact financial rows",{timeout:570000},()=>runLegacyFixture("scripts/check-pricing.mjs",/TB-010 verified:/));
test("report excellence checks reject reopened findings",{timeout:570000},()=>runLegacyFixture("scripts/check-report-excellence.mjs",/D12.*blocked as required/));
test("retest fixture checks pending and reopened findings",{timeout:570000},()=>runLegacyFixture("scripts/check-retests.mjs",/PASS lifecycle, scope/));
test("sandbox fixture checks payment and API failures",{timeout:570000},()=>runLegacyFixture("scripts/check-sandbox.mjs",/PASS · API catalog continuity/));
test("WebKit lifecycle checks browser-specific findings",{timeout:570000},()=>runLegacyFixture("scripts/check-webkit-lifecycle.mjs",/healthy .*fixed/));
test("shop proof checks browser reports and totals",{timeout:570000},()=>runLegacyFixture("scripts/shop-proof.mjs",/SHOP_OK/));
test("premium fixture checks complete and escaped evidence",{timeout:570000},()=>runLegacyFixture("scripts/test-premium-v4.mjs",/(?:# pass |ℹ pass )[1-9]/));
