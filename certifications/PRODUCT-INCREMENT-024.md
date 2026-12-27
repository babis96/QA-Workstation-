# Product increment 024

The local engineering register contains 19/92 verified, 24 partial, 42 open
and 7 blocked checkpoints. No independent FIX verification has been completed.

Financial reports now preserve the expected, UI and API currency and precision
separately. Amounts without a known currency remain in minor units. Currency or
precision mismatches cannot pass, and unrecorded precision remains unverified.
The local PDF test checks both languages, A4 dimensions, printed amounts and
the linked image. A separate Chromium fixture run checks observed monetary
contexts. Full staged browser coverage and independent report review remain open.

The selected local run passed 92 named tests in 31 suites. The manifest contains
103 tests in 34 suites. Three browser suites containing 11 tests were not run.
The actual TAP and stderr, hashes and source digest are recorded in
PRODUCT-INCREMENT-024-selected.txt. This is a local observation, not an
independently signed receipt or a complete mandatory gate.

All 18 Python tests passed. A separate run passed 12 financial report tests.
The available Playwright was 1.57.0 with a local Chromium 106 wrapper. The
lockfile pins Playwright 1.66.1, and Firefox and WebKit were unavailable.
