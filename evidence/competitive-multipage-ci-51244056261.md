# TB-003 CI evidence

Commit 564d5b6221777fa2e60b418f928aa107cb522014; run 51244056261; job 158287191476.

Actual TAP excerpts:
```text
2026-12-23T04:08:16.2240462Z # Subtest: missing approval never reports coverage
2026-12-23T04:08:16.2246775Z ok 1 - missing approval never reports coverage
2026-12-23T04:08:16.2250261Z # Subtest: approved scope retains missing requirements
2026-12-23T04:08:16.2257912Z ok 2 - approved scope retains missing requirements
2026-12-23T04:08:16.2261005Z # Subtest: wrong run fails closed
2026-12-23T04:08:16.2261672Z ok 3 - wrong run fails closed
2026-12-23T04:08:16.2265079Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:08:16.2265950Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:08:16.2269147Z # Subtest: out of scope fails closed
2026-12-23T04:08:16.2269837Z ok 5 - out of scope fails closed
2026-12-23T04:08:16.2337493Z # tests 5
2026-12-23T04:08:16.2338524Z # pass 5
2026-12-23T04:08:16.2338970Z # fail 0
2026-12-23T04:08:37.9096891Z # Subtest: Chromium renders approved coverage
2026-12-23T04:08:37.9105768Z ok 1 - Chromium renders approved coverage
2026-12-23T04:08:38.0901846Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:08:38.0912486Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:08:38.1063342Z # tests 2
2026-12-23T04:08:38.1081579Z # pass 2
2026-12-23T04:08:38.1081945Z # fail 0
2026-12-23T04:08:39.9106276Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:08:39.9113399Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:08:41.6757522Z # Subtest: bounded multi-page discovery follows catalog links only
2026-12-23T04:08:41.6758498Z ok 2 - bounded multi-page discovery follows catalog links only
2026-12-23T04:08:41.6863059Z # tests 2
2026-12-23T04:08:41.6882046Z # pass 2
2026-12-23T04:08:41.6882265Z # fail 0
```

Synthetic loopback only.
