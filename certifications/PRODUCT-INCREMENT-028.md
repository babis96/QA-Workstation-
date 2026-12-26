# Product increment 028

The local engineering register contains 19/92 verified, 30 partial, 36 open
and 7 blocked checkpoints. No imported FIX task has received independent
verification.

FIX-006-02 is partial. Fixture audit results, scope and capture bytes are
bound to the actual in-process audit. Staging rejects copied or altered
audits and renders from an isolated snapshot. Package inspection reconciles
the result rows, browser matrix and dashboard counts with the receipt.
Other result sources and independently extracted PDF and HTML reconciliation
remain unverified.

The new Chromium and SQLite test obtained a real partial audit with the
other two browser executables deliberately absent. It rejected altered
observations, capture bytes and copied audits. The bilingual PDF rendering
test uses constructed report data and rejects an unbound audit.

The selected local run passed 103 named tests in 36 suites. Three browser
suites containing 11 tests were not run. The actual TAP, stderr and hashes
are in PRODUCT-INCREMENT-028-selected.txt. All 25 Python tests passed.
The pinned browser matrix and independent CI certification remain unverified.
