Run 51247038649; job 158297027807. Fix candidate 5074fc4, not yet certified.
```
2026-12-23T04:27:22.0932570Z # Subtest: missing approval never reports coverage
2026-12-23T04:27:22.0938943Z ok 1 - missing approval never reports coverage
2026-12-23T04:27:22.0941977Z # Subtest: approved scope retains missing requirements
2026-12-23T04:27:22.0942725Z ok 2 - approved scope retains missing requirements
2026-12-23T04:27:22.0944328Z # Subtest: wrong run fails closed
2026-12-23T04:27:22.0945301Z ok 3 - wrong run fails closed
2026-12-23T04:27:22.0946762Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:27:22.0947331Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:27:22.0948745Z # Subtest: out of scope fails closed
2026-12-23T04:27:22.0949141Z ok 5 - out of scope fails closed
2026-12-23T04:27:22.0992063Z # tests 5
2026-12-23T04:27:22.0999980Z # pass 5
2026-12-23T04:27:22.1002520Z # fail 0
2026-12-23T04:27:37.1418392Z # Subtest: Chromium renders approved coverage
2026-12-23T04:27:37.1421699Z ok 1 - Chromium renders approved coverage
2026-12-23T04:27:37.8386938Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:27:37.8387999Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:27:37.8393699Z # Subtest: financial report rejects foreign site
2026-12-23T04:27:37.8394054Z ok 3 - financial report rejects foreign site
2026-12-23T04:27:38.3986276Z # Subtest: financial evidence renders in dashboard and actual PDF
2026-12-23T04:27:38.3986806Z not ok 4 - financial evidence renders in dashboard and actual PDF
2026-12-23T04:27:38.4006973Z     Error: spawnSync pdftotext ENOENT
2026-12-23T04:27:38.4007899Z   name: 'AssertionError'
2026-12-23T04:27:38.4010479Z     async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
2026-12-23T04:27:38.4140064Z # tests 4
2026-12-23T04:27:38.4140647Z # pass 3
2026-12-23T04:27:38.4140849Z # fail 1
```