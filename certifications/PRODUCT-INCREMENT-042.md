# Product increment 042

This increment adds a local fixture billing ledger for FIX-003-11. A scoped
Ed25519 operator or sandbox-provider signature is required for confirmation,
cancellation and refunds. The amount and currency are bound to the accepted
intake and recomputed quote. Duplicate events are idempotent and conflicting
events are rejected. A refunded or unpaid account cannot start the
intake-bound fixture audit. The CLI rejects execution without an intake binding.

The local browser flow exercises form save, resume, signed acceptance,
payment admission and revocation during execution. The billing regression
exercises the actual CLI, cancellation, refunds, replay and forged events.
Migration 27 adds the transactional billing tables. The H-07 regression now
checks the frozen review against the renamed delivery directory.

Local targeted checks passed in Chromium and Node 24. Full three-browser
certification requires the product verification workflow on this exact build.
No real payment, merchant identity, external adapter or commercial approval
is certified.
