# Product increment 111

Increment 110 passed all 28 scoped suites (102 tests), including the real
browser PNG checks. Its later source-revision audit failed because the
ECJA reuse inventory still pinned the old screenshot helper. The inventory
now records the actual prior commits and source hashes for both changed
helpers, and updates their source anchors.

Domain control now uses a signed, scoped DNS TXT challenge. An authorized
verifier can issue the challenge and resolve the exact name before signing
the observation. Intake admission and historical verification reject opaque,
altered, expired or cross-scope source evidence. A loopback DNS server tests
actual TXT resolution, missing tokens and scope and key failures.

The verifier key and representative key must be independently enrolled.
No real merchant domain or representative has been verified here. Browser
and full independent CI for this revision remain pending.
