# First-client trace review

`node scripts/audit-first-client-trace.mjs --check` compares the checked-in
structural snapshot against current source. Regenerate with `--print` after
reviewing source changes. The snapshot retains original acceptance text and
records the hashes of candidate code, caller and test files.

The current inventory covers 200 requirements, 121 cases, 92 FIXs and 53
historical packages. It contains 109 static bindings across 106 requirements.
The other 94 requirements need direct scoped evidence. The 121 case reuse
decisions are planning references and do not establish case execution.

The default summary does not certify anything. With all four independently
obtained `PRODUCT_*` anchors configured, it validates the existing product
gate receipt and reports matching named executions. The receipt must be
reviewed independently. A passing named test alone cannot establish every
acceptance criterion. Changes to source invalidate prior product receipts.
No synthetic result establishes a live customer outcome.
