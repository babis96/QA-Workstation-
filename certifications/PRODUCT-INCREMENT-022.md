# Product increment 022

The engineering register contains 19/92 verified, 22 partial, 44 open and 7
blocked checkpoints. No independent FIX verification has been completed.

Fixture retest claims and recovery records are committed atomically in SQLite
schema 23. A worker killed after the claim can resume once. A completed
comparison can be replayed without traffic. A worker killed after execution
starts leaves an uncertain job that cannot automatically repeat. Legacy claims
without recovery records cannot be resumed.

The selected run passed 85 named tests in 29 suites, and 18 Python tests passed.
The mandatory manifest has 96 tests in 32 suites. Three browser suites containing
11 tests were excluded from the selected run. The available Playwright was
1.57.0 with Chromium 106.0.5249. Firefox and WebKit remain unavailable. The
complete mandatory gate is not certified.

A separate run passed 24 SQLite, delivery, migration and retest tests. The
recovery tests used actual SIGKILL and checked result tampering. Real customer
delivery, independent store-version provenance and recovery of uncertain running
jobs remain unverified.
