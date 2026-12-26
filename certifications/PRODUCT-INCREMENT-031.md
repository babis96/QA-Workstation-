# Product increment 031

The engineering register now records 21/92 locally verified, 30 partial,
34 open and 7 blocked checkpoints. Imported FIX tasks still require separate
independent or human verification. No imported FIX task is marked done.

FIX-006-01 has a common result model for planner, scoped operator records,
browser and API observations, and legacy attempts. Missing observations remain
untested. The source-specific outcomes and findings are separately preserved.
The local model, manual/planner and legacy rendering tests passed. GitHub run
51984368176 at commit 1319e5a passed all eight tests in
`tests/phase-eh-browser.test.mjs`, including the three-browser fixture and
20 synthetic orders, and passed the T013 browser test. The complete run
subsequently failed on a stale assertion in `tests/fixture-viewports.test.mjs`.
That assertion now expects the earlier rejection of an unbound audit, and the
test also checks a bound audit with missing engines.

FIX-006-07 has physical EL/EN HTML and PDF checks for empty, large, mixed and
incomplete reports. They check A4 dimensions, page content, expected/UI/API
amounts, missing values and evidence images. These are local synthetic
rendering checks.

FIX-006-02 remains partial. The report now lists each case ID, attempt,
profile, source and status. Tests compare HTML rows with the model and inspect
the printed IDs. The fixture delivery test also compares the receipt model
and bilingual HTML/PDF. The full browser gate for these changes and
independent verification remain pending.

The stable local selection passed 39 of 42 mandatory suites and 115 named
tests. The exact TAP and hashes are in
[PRODUCT-INCREMENT-031-selected.txt](PRODUCT-INCREMENT-031-selected.txt).
The report SHA-256 is
`fc055ea63f1ac656cc452ea6675a901a17e7aa2231d42c2be99ae4551e29ac5f`.
The source hash is
`bbdb303462c75e87f4070a651756632cd65f45afad96f4beead45b3605fe6c28`
and the manifest hash is
`5a447511f3de0fb1a427eda8fc7d940769c6bd6e2c66ffd40674e50404538584`.
The source remained unchanged during the run.

Node 24 and alternative Chromium 158 were used locally. The three suites
`tests/phase-eh-browser.test.mjs`, `tests/ecja-t013.test.mjs` and
`tests/fixture-viewports.test.mjs` were excluded from that local selection
because Firefox and WebKit were unavailable. The public standard-runner
workflow must rerun the complete pinned matrix for this increment.

The Python suite passed 25/25, the premium suite passed 9/9, and backlog lint
passed for 314 tasks. Planning checks found 200 requirements and 121 cases.

GitHub Actions run 51985512693 completed successfully for commit
b6f26fc49e17b2bdd5d1be3a07a0857f9821bd04. All 42 mandatory suites and
126 named tests passed with the pinned Playwright browsers. The workflow
also passed the Python and backlog checks. This is a local-fixture gate,
without independent release approval or live customer evidence.
