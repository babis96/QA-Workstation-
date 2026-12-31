# First-client baseline review

The integration source is the V4 staging commit `50355ba`. The plan and task
routing are pinned at `85b252a`. The machine inventory in
`first-client-baseline-audit.json` records 432 source task hashes and 98
remote refs observed in the full clone. A ref's existence or ancestry does not
certify its behavior. Historical refs remain unmerged.

## Integration decisions

- Retain the V4 report, design lock and signed staging controls from the
  staging baseline. Run physical PDF and design-lock tests on every change.
- The operator branch `62da01e` has four divergent commits. Its tree removes
  newer baseline functionality. Review and port additive operator components
  individually. Preserve private access boundaries.
- The Aster branch `63c229c` is an ancestor of the V4 baseline. Keep its
  isolated fixtures and benchmark limitations. Do not convert skips to passes.
- The onboarding branch `e3c8fa9` has three divergent commits. Reuse its
  private portal and scoped invitation implementation selectively. Keep V4
  report and staging authorization files from the integration baseline.
- The pilot branch `f16d287` has 41 divergent commits. Review its original
  contracts without wholesale merging. Main `9dc9f10` is read-only.
- The product branch `6f1bf0a` is an ancestor. Its CI is historical evidence
  for that SHA only. Re-run checks on the integration tree.

## Observed GitHub push runs

The following observations were obtained from the GitHub connector on
2026-12-31. They do not certify the new implementation.

| Source commit | Run | Jobs |
| --- | --- | --- |
| `6f1bf0a` | 52829518463 | verify, windows-private, woocommerce, independent: success |
| `9dc9f10` | 52419260382 | test: failure |
| `9dc9f10` | 52419260339 | qa-gates, product-local-gates: failure |

No push runs were returned for `85b252a`, `50355ba`, `62da01e`,
`63c229c`, or `f16d287`. Pull-request or other event runs were not
checked. Source task hashes are structural observations. Each original
acceptance criterion still requires its own scoped verification.
