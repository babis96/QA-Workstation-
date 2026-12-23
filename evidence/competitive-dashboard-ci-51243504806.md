# Dashboard regression evidence

Run: https://github.com/babis96/QA-Workstation-/actions/runs/51243504806
Commit: 3b7caa598975023585948c5619669e00ae4c3178
Job: 158285381325 (success)

Actual TAP log excerpts:
```text
2026-12-23T04:04:55.9411813Z TAP version 13
2026-12-23T04:04:56.1170211Z # Subtest: missing approval never reports coverage
2026-12-23T04:04:56.1175975Z ok 1 - missing approval never reports coverage
2026-12-23T04:04:56.1179612Z # Subtest: approved scope retains missing requirements
2026-12-23T04:04:56.1181055Z ok 2 - approved scope retains missing requirements
2026-12-23T04:04:56.1184593Z # Subtest: wrong run fails closed
2026-12-23T04:04:56.1186143Z ok 3 - wrong run fails closed
2026-12-23T04:04:56.1194959Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:04:56.1195616Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:04:56.1197531Z # Subtest: out of scope fails closed
2026-12-23T04:04:56.1198781Z ok 5 - out of scope fails closed
2026-12-23T04:04:56.1264290Z # tests 5
2026-12-23T04:04:56.1265006Z # pass 5
2026-12-23T04:04:56.1265320Z # fail 0
2026-12-23T04:04:56.1266003Z # cancelled 0
2026-12-23T04:04:56.1266360Z # skipped 0
2026-12-23T04:04:56.1267014Z # duration_ms 195.668987
2026-12-23T04:05:22.0806165Z TAP version 13
2026-12-23T04:05:22.9533331Z # Subtest: Chromium renders approved coverage
2026-12-23T04:05:22.9537252Z ok 1 - Chromium renders approved coverage
2026-12-23T04:05:23.0895674Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:05:23.0896426Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:05:23.1013028Z # tests 2
2026-12-23T04:05:23.1013595Z # pass 2
2026-12-23T04:05:23.1013974Z # fail 0
2026-12-23T04:05:23.1014243Z # cancelled 0
2026-12-23T04:05:23.1014532Z # skipped 0
2026-12-23T04:05:23.1015432Z # duration_ms 1029.084993
```

Synthetic fixtures, real dashboard generator and Chromium. Discovery runner not certified by this run.
