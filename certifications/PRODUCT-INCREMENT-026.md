# Product increment 026

The local engineering register contains 19/92 verified, 28 partial, 38 open
and 7 blocked checkpoints. No imported FIX task has received independent
verification.

FIX-007-01 now compares the actual pinned Git commit, parent, tree and every
changed blob with a manifest. The verifier hashes Git objects and rejects a
different valid commit, altered files, duplicate manifest keys and a mismatched
manifest digest. The locally generated manifest has SHA-256
12c43963139f0e8567cc93185e3002ef9dd6c2ccfd6ede018a00436566aec41d.
This digest has not been independently approved. The product CI gate requires
a separately controlled PRODUCT_INTEGRATED_MANIFEST_SHA repository variable.

FIX-007-03 now binds staged fixture screenshots to the finding, browser,
viewport, scope and exact exported bytes. The package inspector checks the
capture records and the full result matrix. Publication still requires approval
of the exact receipt digest. This covers the fixture exporter, with other
evidence routes and independent review remaining.

The selected local run passed 100 named tests in 34 suites. Three browser
suites containing 11 tests were not run. The actual TAP, stderr and hashes
are in PRODUCT-INCREMENT-026-selected.txt. All 25 Python tests and 9 additional
SQLite and delivery tests passed. The Python and additional test logs are
included alongside this report.

The local Chromium executable was used for a real screenshot and PDF rendering
test with constructed observations. It does not certify Firefox or WebKit
execution. The pinned Playwright/browser environment and independently
controlled CI pins remain unverified. No real customer, charge or publication
was used.
