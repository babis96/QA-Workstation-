# Restrictive umask regression verification

[Product verification run 52410495209](https://github.com/babis96/QA-Workstation-/actions/runs/52410495209) passed its primary, independent, Windows and WooCommerce jobs for commit `fdf149cffe7b604c5c8d3530f8fd7a9c77f802cc`. Each Linux product job ran 42 mandatory suites with 126 named tests, 37 scoped suites with 144 named tests and 20 synthetic orders. The output execution receipt covers the reviewed historical paths. The separate unit workflow passed 591 tests without skips.

The [archived receipt](ci/PRODUCT-CI-fdf149c.json) is integrity checked against the Git tree. Its independent mandatory receipt is represented by its digest and summary from the job log. GitHub provenance must be checked against the linked run. The later certification commit has its own source tree and requires its own CI.

The supplied WSL run at `2c5f75f` passed the mandatory and scoped suites but failed two output execution tests under umask 077. The corrected fixtures passed locally with umask 077 and 022. A full rerun on the user's WSL after the fix remains unverified. Local tests do not authorize a release or replace independent human verification and merchant evidence.
