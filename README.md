# Repository branch archive

This branch preserves the original tips of the 112 branches present before the 2027-01-02 housekeeping. `branches.json` maps names to original commit IDs. The archive commits retain the original tips as ancestors so the work remains reachable after branch deletion.

## Branch guide

- `main` remains the default branch. Its contents were left unchanged.
- `implementation/v4-reference-alignment-20270102` carries the current first-client V4 work. The hardening branch is retained for its scoped CI workflows.
- `implementation/qa-workstation-2-0-20270101` and `design/qa-workstation-2-0-20270101` retain the separate QA 2.0 work.
- Other retained branches support named CI workflows, scoped verification or earlier product baselines. Review workflow branch filters before retiring them.
- `verification/v4-python-diagnostics-20270102` appeared during housekeeping and was left in place for the ongoing verification.

The archive is historical and should not be merged into a product branch. To restore a removed branch, create a branch at its commit ID in `branches.json`. Git history preserves the commits, while CI runs and other external records have their own retention policies.

Before removing another branch, check open work and workflow references, record its tip, and verify that the tip is reachable from a retained ref.
