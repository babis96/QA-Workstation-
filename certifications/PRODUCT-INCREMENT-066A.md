# Product increment 066A

[CI 52037107686](https://github.com/babis96/QA-Workstation-/actions/runs/52037107686)
failed in the primary job. Two existing privacy tests expected the old
unrestricted report and CI-summary outputs. Their fixtures now select a private
directory and verify that the console contains only a status and that the
CI summary is absent. Credential canaries are still checked in the actual files.

The corrected commit requires a new successful run of both CI jobs. The
verified checkpoint count remains 51/92.
