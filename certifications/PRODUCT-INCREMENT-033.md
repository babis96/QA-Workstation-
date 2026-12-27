# Product increment 033

The engineering register records 22/92 locally verified, 29 partial,
34 open and 7 blocked checkpoints. No imported FIX task is marked done.
Independent or human verification remains separate.

FIX-006-02 reconciles case IDs, attempts, profiles, sources and statuses
across the dashboard, bilingual HTML/PDF and the receipt. The PDF tests
independently extract and compare every printed row. The fixture delivery
test compares the receipt model to the dashboard and printed rows. Legacy
retry and multi-source tests also exercise missing and duplicate results.

GitHub Actions run 51986488652 completed successfully for commit
5805e6924ca791e554659d837be64b7e72ccd26f. All 42 mandatory suites and
126 named tests passed with the pinned Playwright browsers. The run included
the 20 synthetic orders, receipt cause checks and bilingual printed rows.
The Python and backlog checks also passed. This evidence covers local
fixtures and does not establish a real customer delivery or independent
approval.

The stable local selection passed 39 of 42 mandatory suites and 115 named
tests. The exact TAP and hashes are in
[PRODUCT-INCREMENT-033-selected.txt](PRODUCT-INCREMENT-033-selected.txt).
The report SHA-256 is
`3dd6209187fffd0c30a3ce9a4d2635b386b943e142c8d255da3366217b8e7ab7`.
The source hash is
`b6f008f931f77732c11f572ff51a703fde9c27a3a2aeb37e6016bc5fdeeb97c4`
and the manifest hash is
`5a447511f3de0fb1a427eda8fc7d940769c6bd6e2c66ffd40674e50404538584`.
The source remained unchanged during the run. The local selection used
alternative Chromium 158. The full browser evidence is the pinned GitHub
run above. Python passed 25/25 and backlog lint passed for 314 tasks.
