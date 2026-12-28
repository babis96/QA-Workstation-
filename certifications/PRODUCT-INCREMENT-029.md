# Product increment 029

The engineering register remains at 19/92 locally verified, 31 partial,
35 open and 7 blocked. Imported FIX tasks still require their independent or
human verification. No imported FIX task is marked done.

FIX-006-01 and FIX-006-02 remain partial. Discovery plans, scoped manual
records, browser and API observations, and legacy attempts share a result
model. Missing observations stay untested. The dashboard, bilingual HTML and
PDF, and receipt preserve the model, per-source counts and digest. A failed
API observation does not overwrite a successful browser observation.
Inconsistent receipts and altered results are rejected.

The selected local run passed 39 of 42 mandatory suites and 113 named tests
with no skipped or failed results in those 39 suites. The exact TAP, stderr,
names, source and manifest hashes are in
[PRODUCT-INCREMENT-029-selected.txt](PRODUCT-INCREMENT-029-selected.txt).
The source remained unchanged during the run. The report SHA-256 is
`e59707bc5c3fbcd19b01fda163dd6c22c38840e16f63d94de7b78e1370e87468`.
The source hash is
`c2b6c996a8096606715993d91db21de73e5327f7d3c2d3179a9c03feca5c21a0`
and the manifest hash is
`63755a1ac489810edc81c9dd38eb66a9cbf48a7182e70596f7d1accd76bf1b1b`.

The local run used Node 24 and an alternative Chromium 158 executable.
The three suites below were not run because Firefox and WebKit were
unavailable.

- tests/phase-eh-browser.test.mjs
- tests/ecja-t013.test.mjs
- tests/fixture-viewports.test.mjs

The targeted Chromium rendering test checked physical bilingual PDFs and
source counts. Separately, 25/25 Python tests and 9/9 premium tests passed.
Backlog lint passed for 314 tasks. Planning checks found 200 requirements and
121 cases. These checks do not certify customer delivery or independent
approval.

The public standard-runner workflow runs the complete mandatory suite with
the pinned Playwright browsers on this implementation branch. Its results
must be inspected separately. Independent verification remains required.
