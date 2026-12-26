# Product increment 030

The engineering register remains at 19/92 locally verified, 31 partial,
35 open and 7 blocked. No imported FIX task has been independently completed.

GitHub Actions run 51983638607 for commit 4195a5d failed in
`tests/phase-eh-browser.test.mjs`. Its five failures cascaded through the
fixture delivery sequence. The H-05 test still expected a capture-specific
error for a copied audit, which the new integrity binding rejects earlier.
The test now checks the binding failure for copied and mutated audits. The
workflow prints the failing TAP diagnostics for the next run.

The FIX-006-07 report test now prints and checks English and Greek PDFs for
empty, large, mixed and incomplete synthetic reports. It verifies A4 size,
recorded monetary states, retained evidence images and final case presence.
The test covers Chromium rendering. Full fixture browser coverage and
independent verification remain pending.

The stable selected local run passed 39 of 42 mandatory suites and 114 named
tests. Exact TAP, stderr and hashes are in
[PRODUCT-INCREMENT-030-selected.txt](PRODUCT-INCREMENT-030-selected.txt).
The report SHA-256 is
`1254d6b959bea76951542304c0174b0bf0b41f7d4da412b5b2075eef1123f213`.
The source hash is
`9c624604417a3923094c472eef99edb83372a17cde85d9153e3c38974b4c4fec`
and the manifest hash is
`f4935c34342d647513eb349f68be3b73f892774ea063ebe004c82d0b8586bffc`.
The source remained unchanged during the run.

Firefox and WebKit were unavailable locally. The following suites were not
run locally and must pass on the pinned browser matrix.

- tests/phase-eh-browser.test.mjs
- tests/ecja-t013.test.mjs
- tests/fixture-viewports.test.mjs

The local run used Node 24 and alternative Chromium 158. The new GitHub run
must be inspected separately. Independent approval, real customer delivery
and commercial evidence remain outstanding.
