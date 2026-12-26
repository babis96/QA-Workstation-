# Product increment 025

The local engineering register contains 19/92 verified, 26 partial, 40 open
and 7 blocked checkpoints. No independent FIX verification has been completed.

A shell resolver selects the newest existing Node 24 installation under
`~/.local/opt`. Isolated clean-shell tests exercise repeated resolution and
execution. A runtime audit records npm, lockfile, Playwright, browser executable
presence, Poppler versions and Noto Sans. The full product gate refuses to
start when required components are missing or mismatched.

The actual local audit is recorded in PRODUCT-INCREMENT-025-runtime.json.
This environment is not WSL. Its Playwright 1.57.0 differs from the lockfile's
1.66.1, the pinned browser executables are absent, and Poppler versions are
mixed. The full gate stopped before creating an output directory. No software
was installed. The user's actual WSL installation remains unverified.

The selected local run passed 96 named tests in 32 suites. The manifest contains
107 tests in 35 suites. Three browser suites containing 11 tests were not run.
The actual TAP and stderr, hashes and source digest are in
PRODUCT-INCREMENT-025-selected.txt. This is a local observation, not an
independently signed receipt or a complete mandatory gate.

All 18 Python tests and 25 additional SQLite, delivery, migration and retest
tests passed.
