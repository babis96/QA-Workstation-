# Product increment 094

[CI run 52137121394](https://github.com/babis96/QA-Workstation-/actions/runs/52137121394)
at 44047e3 passed the WooCommerce, scoped gates, historical output, QBE and
synthetic report steps. The mandatory gate stopped at runtime preflight with
PDF_TOOL_MISSING_PDFDETACH. The independent job did not run.

On the local Poppler installation, `pdfdetach -v` prints a valid version banner
and exits 99. The preflight now accepts that specific response only for the
pdfdetach version probe. Other exit codes and missing banners still fail.
A subprocess test exercises all three responses. The real local
`pdfdetach -list docs/report.pdf` returned zero embedded files with exit 0.

The five existing runtime and new probe tests passed locally. The supplemental
gate ran 15 tests across six suites with a dirty development worktree.
[Local supplemental log](evidence/QA-0366-scoped-local.log) records the result.
QA-0366 awaits independent verification. The previous CI failure does not
certify any pending FIX checkpoint. A new complete CI run is required.
