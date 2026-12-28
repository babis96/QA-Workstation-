# Competitive dashboard regression — verified CI

Commit: 6a2fcf9ca70ee5442e7fc024aa1b79a332b982c2
Run: https://github.com/babis96/QA-Workstation-/actions/runs/51243289112
Job: 158284667855; completed successfully.

Actual log excerpts (timestamps retained):

```text
2026-12-23T04:03:22.5253838Z node: v22.24.0
2026-12-23T04:03:22.5852653Z TAP version 13
2026-12-23T04:03:22.7397086Z # Subtest: missing approval never reports coverage
2026-12-23T04:03:22.7405436Z ok 1 - missing approval never reports coverage
2026-12-23T04:03:22.7410684Z # Subtest: approved scope retains missing requirements
2026-12-23T04:03:22.7412140Z ok 2 - approved scope retains missing requirements
2026-12-23T04:03:22.7416850Z # Subtest: wrong run fails closed
2026-12-23T04:03:22.7417881Z ok 3 - wrong run fails closed
2026-12-23T04:03:22.7422320Z # Subtest: unexpected result dominates duplicate pass
2026-12-23T04:03:22.7423805Z ok 4 - unexpected result dominates duplicate pass
2026-12-23T04:03:22.7427950Z # Subtest: out of scope fails closed
2026-12-23T04:03:22.7428697Z ok 5 - out of scope fails closed
2026-12-23T04:03:22.7467525Z 1..5
2026-12-23T04:03:22.7468307Z # tests 5
2026-12-23T04:03:22.7469046Z # suites 0
2026-12-23T04:03:22.7469815Z # pass 5
2026-12-23T04:03:22.7470525Z # fail 0
2026-12-23T04:03:22.7471603Z # cancelled 0
2026-12-23T04:03:22.7472394Z # skipped 0
2026-12-23T04:03:22.7473113Z # todo 0
2026-12-23T04:03:22.7473882Z # duration_ms 169.277188
```

Scope: Node subprocess regression using real dashboard generator and template; synthetic fixtures. No browser rendering or full discovery runner certification. Standard public repository Ubuntu runner; read-only contents permission. No production changes required for these five tests.
