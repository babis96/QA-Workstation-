import test from 'node:test';
import {runLegacyFixture} from './helpers/run-legacy-fixture.mjs';

test("engagement checks reject unsafe scope",{timeout:570000},()=>runLegacyFixture("scripts/check-engagement.mjs",/PASS · ανάθεση πελάτη/));
test("history checks preserve identities and isolation",{timeout:570000},()=>runLegacyFixture("scripts/check-history.mjs",/PASS · stable finding identity/));
test("hub checks private commands",{timeout:570000},()=>runLegacyFixture("scripts/check-hub.mjs",/(?:# pass |ℹ pass )[1-9]/));
test("launch onboarding rejects incomplete consent",{timeout:570000},()=>runLegacyFixture("scripts/check-launch-onboarding.mjs",/PASS synthetic intake/));
test("operations checks validate local gates",{timeout:570000},()=>runLegacyFixture("scripts/check-ops.mjs",/PASS · εργαλεία λειτουργίας/));
test("pilot checks isolate generated artifacts",{timeout:570000},()=>runLegacyFixture("scripts/check-pilot-run.mjs",/PASS · δύο λίστες checkout/));
test("public policy rejects private configuration",{timeout:570000},()=>runLegacyFixture("scripts/check-public-policy.mjs",/PASS · public demo denied/));
test("client report checks coverage and escaped evidence",{timeout:570000},()=>runLegacyFixture("scripts/verify-client-report.mjs",/PASS · dashboard summary/));
test("P0 checks isolate client reports",{timeout:570000},()=>runLegacyFixture("scripts/verify-p0.mjs",/P0 HTTP, CLI, export, isolation and pixel checks passed/));
