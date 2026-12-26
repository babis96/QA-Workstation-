# Product completion status

The roadmap contains 92 non-overlapping FIX checkpoints across eight groups. The 53 J–U packages, 200 requirements and 121 cases are separate views of the work, not additional completed checkpoints.

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-001-01 | VERIFIED | GitHub candidate c5e078d has tree 12241f2caac2fad61dc24a79bfa9c2628cd03fa6 and parent 266b295099d74d9e1a85c70d4a33310d607595ad. The GitHub-created tree matched the local candidate tree. See config/product-baseline.json and scripts/audit-product-trace.py. |
| FIX-001-02 | PARTIAL | Seven historical branch heads and trees pinned. Symbol, active call and direct test acceptance still need review per ID. |
| FIX-001-03 | PARTIAL | Source-specific legacy references retained. Semantic equivalence across namespaces remains unverified. |
| FIX-001-04 | PARTIAL | All 200 canonical rows and planning mappings enumerated. Acceptance evidence is still required per row. |
| FIX-001-05 | PARTIAL | Six specification tables reconciled against 121 IDs. Direct reusable runner and assertion evidence remains unverified. |

All other FIX checkpoints remain open. No release, live customer execution or commercial readiness is certified.

## Reproduce the inventory

Run `python3 scripts/audit-product-trace.py --check` and `python3 -m unittest discover -s tests/python -v`. The candidate commit must exist in the local Git object database. For historical source-tree checks, fetch the exact commits listed in the baseline from the repository, then add `--verify-sources`. The script never fetches or writes to GitHub. `--write` regenerates the planning index from the pinned candidate.

Text references and historical planning mappings do not prove execution. The index deliberately marks all cases UNVERIFIED. Changes to the candidate require a new pinned baseline and regenerated index.
