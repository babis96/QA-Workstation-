# Product increment 140

## Recorded execution

[Product verification run 52334975825](https://github.com/babis96/QA-Workstation-/actions/runs/52334975825) completed successfully on the public standard runners for commit `f3ff59b41def5b13e6446331802dbb51a00badca`, tree `8c76cecbf49621543f62adc3251045a3884bf54b`, parent `7deeda7001c2e026824ce7aadfc52c6874f67c94`.

The primary and independent Linux jobs each executed 42 mandatory suites with 126 named tests and 37 scoped suites with 144 named tests. The mandatory verifier covered 20 synthetic orders. The historical output check executed 60 reviewed routes and 22 additional routes in both jobs. These are local execution results.

The Windows job executed the native DACL and terminated-writer recovery test with one pass, zero failures and zero skips. Its retest lifecycle and fail-closed hub checks also succeeded. The WooCommerce job succeeded on the two independently installed test stores.

## Receipts

| Evidence | SHA-256 |
|---|---|
| Mandatory primary | `441afe01a87436cefa1341c6eae2f9650a9d13f828ad157fe7d5717f4ebfd33a` |
| Mandatory independent | `9819dca0fda0a1760aba91b9198c143c5db4c49a1f32f54055cf11d849273ce9` |
| Scoped primary | `6fc84e83a2b5ba1575e6d617d7de916330eaae14ac694296d94caf120ecde3a8` |
| Scoped independent | `63881af7df67b81367859c3ddee2d18594b324aae48e1451ba74ef19979c330b` |
| Historical output execution in both jobs | `44125cd3e8a06bf568be7c47656a878dad5cfa61fafe74d1bef5c0c84780b995` |

The [machine-readable archive](ci/PRODUCT-CI-f3ff59b.json) contains the primary mandatory receipt, both scoped receipts, and the independent job summary. The full independent mandatory receipt was not exported by the job. Its digest and execution summary are recorded from the job log. Run `python3 -m lib.ci_receipt_archive` to check archive integrity against the Git objects. Verify GitHub provenance using the linked run and its job logs.

## Scope

Ten previously scoped checkpoints were restored after both Linux jobs succeeded on the changed code. The resulting engineering register has 65 verified, 20 partial and 7 blocked checkpoints. Operational acceptance remains subject to independent review. The register does not certify 92 completed checkpoints or real customer activity.

Native Windows private hub and export locking remain fail-closed. The native comparison test does not establish power-loss durability. Real merchant authorization, enrolled WSL evidence, authorized human decisions and commercial pilot evidence remain separate.

The subsequent closeout helper and archive integrity tests were added after the recorded source commit. Their results belong to the subsequent commit and its own CI run.
