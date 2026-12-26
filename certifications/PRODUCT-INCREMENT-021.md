# Product increment 021

The local engineering register contains 19/92 verified checkpoints, 21 partial,
45 open and 7 blocked. The independent backlog remains separate.

The fixture approval now binds the SQLite store path, target, scope, cases and
exact reservation policy. Policy changes stop transport. Versioned business
rules require explicit matching per-rule confirmation. Generic exception
resolution cannot confirm a rule. The scoped store retains the actor, time and
digests associated with each confirmation.

Fixture outcomes and receipts retain financial and business causes, their
sources and confidence. Capture, selector, invalid rule and incomplete-data
errors remain distinct.

A selected run passed 82 named tests in 28 suites. The mandatory manifest has
93 tests across 31 suites. The three browser suites containing 11 tests were
not run in that selected run. The available Playwright was 1.57.0 with Chromium
106.0.5249, not the pinned versions. Firefox and WebKit remain unavailable.
The complete mandatory gate is not certified.

Python passed 18 tests. Ten additional SQLite and delivery boundary tests
passed. A PDF timeout was traced to the older browser missing URL.parse. The
compatibility fix was tested with the HTTP and WebSocket denial regression and
the SQLite migration PDF gate. The initial failure remains part of the
execution history.

Real merchant identity, external adapters, independently trusted CI,
interrupted retest recovery and real delivery remain unverified.
