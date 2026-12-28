# Competitive advantage evidence

## Unit QA
Node v22.16.0; node --test scripts/check-competitive*.test.mjs: 8 passed, 0 failed, 0 skipped; 199.958635 ms. Local files matched Git blob hashes a9c0f90626b36c23f8ce67b68833ef5e45f6f411, 25294d5793c3815d9ec9014398f85c87a436a742, aaa8af4f5a3f68d21f13c3cb6cf055ba1fa786e8, d9c68475ece7ec9ec0d6d8a8d5948e6a9af8813d. Dashboard and browser integration remain unverified.

## Prior market research follow-up (not independently rechecked in this commit)
- Fiverr / Upwork: https://www.fiverr.com/ and https://www.upwork.com/ — guided exploratory testing, annotated evidence, prioritized remediation. Listing prices are variable; no pricing parity claim.
- Testlio: https://testlio.com/ — localization, payment testing and human/device coverage. Add currency precision and localized checkout fixtures.
- BrowserStack: https://www.browserstack.com/ — physical devices, session evidence and diagnostics. Emulation is not equivalent to physical device coverage.

## Next acceptance gates
Dashboard regression: missing scope, mismatched run, omitted requirement, conflicting attempts. Discovery integration must retain existing fixture gateway and atomic reservations; no new network runner. Playwright fixture tests pending. No main, CP-102, publishing, paid services or workflow dispatch.

## Browser execution attempt at 1ff9a347
Node v22.16.0, installed Playwright driver and /usr/bin/chromium: browser launch and setContent DOM smoke passed. Local discovery module blob verified aaa8af4f5a3f68d21f13c3cb6cf055ba1fa786e8. Routed localhost fixture navigation failed with net::ERR_BLOCKED_BY_ADMINISTRATOR before discovery assertions. This is a blocked test, not a product regression or integration pass. Dashboard regression not executed. No workflow dispatched or new features added.

## Offline Chromium DOM check after d0a563d
Actual local Node execution of browser-offline.mjs using installed Playwright and Chromium setContent, with a localhost base URI (no navigation). Exit 0: WooCommerce detection, graph edge count 1 (foreign and query links excluded), unobserved product node, all planned tests executionAuthorized=false. Discovery module blob aaa8af4f5a3f68d21f13c3cb6cf055ba1fa786e8 verified. Plan: search, product, cart; all missing-oracle. This is an isolated DOM snapshot test, not the reserved runner or dashboard regression. Dashboard regression remains pending.
