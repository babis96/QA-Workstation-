# Product increment 105

[Increment 104 CI](https://github.com/babis96/QA-Workstation-/actions/runs/52174055523)
completed successfully in the primary, independent and WooCommerce jobs.
The tested source was `5f8f59d071707f8b0e7893573b22068faf8ac5f3` with tree
`7f7e3d3c27cf37764e29150831f73243ca0c59b8`.

The primary and independent historical-output reports had the same SHA-256
`e6b4ae6d1931546b1b738f38352d21a1e3080b8730287235aedcca8735eb87e7`.
They ran 72 named tests in 45 files for 60 routes and 18 additional paths.
They observed 16 symbols, 57 modules and 5 unobserved paths. This was
suite-level diagnostic coverage and did not certify all output behavior.

Increment 105 separates execution by exact named test, exercises direct
handoff, readiness, evidence and pruning entrypoints, and adds signed local
trace summaries with aggregate-only output. Strict package attestation is
required during review, publication, recovery and retest. Tests cover
downgrades, changed bytes, foreign scope, stale signatures, unsafe trust files
and output collisions.

The shared fixture service changed. The nine checkpoint proofs from 102
therefore await new independent verification against this revision. The
previous evidence remains in 102. Local tests have passed for the new
nonbrowser paths. The browser test requires CI because the local environment
does not contain a working Playwright browser.

No external staging, customer action, payment or production trust enrollment
was performed. Other evidence formats and real approvals remain unverified.
