# Product increment 049

This increment introduces a fixed, labeled discovery corpus of 30 synthetic
families and 60 distinct pages. Families are split into 15 training, 5 validation
and 10 test groups. Validation rejects duplicate IDs, pages and structures.
The browser test runs the real read-only discovery path against the loopback
corpus and compares both platform and ambiguity labels.

A separate policy matrix checks the 20 synthetic order scenarios against nine
forbidden actions each. H-07 remains responsible for complete order execution.
The new tests run in the mandatory verification workflow.

FIX-005-05 remains partial pending independent per-source-row acceptance.
Synthetic families do not certify independent merchant installations or
external labeling. The checkpoint register records 48/92 locally verified
decisions. Verify the CI for this exact commit before relying on these tests.
