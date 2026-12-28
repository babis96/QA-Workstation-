# Product increment 122

The local recurring fixture scheduler requires a separately trusted signed
subscription decision for the exact tenant, order, configuration, zero-cost
terms and expiry. The create, scheduler and execution commands check the
decision. The executor checks again before each shard and assigns a distinct
durable claim identity to each due occurrence. Cancellation before a claim is
supported. An active claim requires the execution stop and operator review.

Six named consent tests passed locally. The actual TAP output is
[retained here](evidence/QA-0383-0384-local.tap). The full browser-dependent
orchestrator test reached execution locally, but its browser-dependent shards
failed because the Playwright browser binaries are unavailable in this
environment. The full local QBE suite passed 143 of 166 tests and failed 23
browser-dependent tests. The mandatory CI jobs must verify those shards.

The previous increment added five passing local tests for review-only
proposals from recurring manual exceptions. The combined scoped mapping will
cover 94 bindings across 91 original IDs if primary and independent CI pass.
The FIX register remains 65 verified, 20 partial and 7 blocked. No live
subscription, billing, deployment or customer action was authorized.
