# Discovery and dashboard integration evidence

Run 51243753940; job 158286197865; commit bc9f4149924a4868e51baf7908389498da8bf90d.

Actual log excerpts:
```text
2026-12-23T04:06:23.9096669Z # Subtest: missing approval never reports coverage
2026-12-23T04:06:23.9102353Z ok 1 - missing approval never reports coverage
2026-12-23T04:06:23.9110879Z # Subtest: approved scope retains missing requirements
2026-12-23T04:06:23.9112477Z ok 2 - approved scope retains missing requirements
2026-12-23T04:06:23.9116030Z # Subtest: wrong run fails closed
2026-12-23T04:06:23.9118346Z ok 3 - wrong run fails closed
2026-12-23T04:06:23.9134472Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:06:23.9136287Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:06:23.9141005Z # Subtest: out of scope fails closed
2026-12-23T04:06:23.9141787Z ok 5 - out of scope fails closed
2026-12-23T04:06:23.9218215Z # tests 5
2026-12-23T04:06:23.9219383Z # pass 5
2026-12-23T04:06:23.9220010Z # fail 0
2026-12-23T04:06:44.0504115Z # Subtest: Chromium renders approved coverage
2026-12-23T04:06:44.0514134Z ok 1 - Chromium renders approved coverage
2026-12-23T04:06:44.2870720Z # Subtest: Chromium renders unavailable coverage
2026-12-23T04:06:44.2871291Z ok 2 - Chromium renders unavailable coverage
2026-12-23T04:06:44.3089678Z # tests 2
2026-12-23T04:06:44.3091326Z # pass 2
2026-12-23T04:06:44.3091936Z # fail 0
2026-12-23T04:06:46.4609769Z # Subtest: competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:06:46.4629739Z ok 1 - competitive discovery uses real guarded Chromium and consumes reservation
2026-12-23T04:06:46.4766496Z # tests 1
2026-12-23T04:06:46.4768816Z # pass 1
2026-12-23T04:06:46.4769974Z # fail 0
```

Synthetic loopback fixture only; no external customer execution.
