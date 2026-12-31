# First-client planning validation — 2026-12-31

Baseline: 50355ba15c0a59529e06818193b29df539ecc75c. The full baseline set of 432 native task records was retrieved from GitHub by exact commit. No original task record was edited. Added one group plus 24 unstarted native packages using the repository's `backlog.py add` command, not manual task state edits.

- Native lint before: 432 valid records; after: 457 valid records.
- Routing validator (`--baseline-only`): 432 baseline records, 200 requirements, 92 checkpoints, 24 packages; PASS (planning structure only).
- Negative mutations: missing routing, duplicate routing, unknown package, premature live pilot dependency, self-verification substitution: all rejected.
- Protocol tests: 8/10 initially passed; import-preservation test rerun after restoring the complete traceability fixture passed. The history-dependent checkpoint-import test could not run to completion because this scratch checkout has no Git history. Separately fetched the exact pinned GitHub source e73bef3d66efe177ed2cc25514913d9be5e87c09, blob 27383f6a055478db581b962a5d8550d85c760265: 92/92 checkpoint source records matched their original status, description, remaining, evidence and pinned blob. This alternative check is not a PASS of the original Git-history test. Run full protocol suite on a real clone before implementation.
- Product/runtime, dashboard, real pilot and release verification were not executed as part of this design commit; no new product PASS, no main write or paid operation.
