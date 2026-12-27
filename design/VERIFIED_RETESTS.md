# Verified retests and local hub

Use Node 22 and PowerShell 7 from the repository. No clipboard writes or automatic publishing.

1. Run `./qa.ps1 verify` for isolated technical checks. Skipped browser capabilities do not certify customer coverage.
2. Run `./qa.ps1 new alpha https://staging.example.invalid/` to create a draft without network requests. Edit engagements/alpha/client-config.json locally. Keep the approved baseUrl in approvedTargets, add apiChecks such as `[{"name":"ITEM","path":"/item","expectedStatus":200}]`, set requiredIds to `["ITEM"]`, plannedTotal to 1 and hasApprovedPlan to true only after scope approval. Use expiresAt for time-limited permission.
3. Run `./qa.ps1 run alpha` for the approved read-only GET checks. Use `./qa.ps1 preview alpha` to generate local reports/preview.html. Run `./qa.ps1 retest alpha -RunId <uuid>` to compare with a saved report for that customer. Test browser suites separately with Playwright.
4. `./qa.ps1 sync` shows local changes and the difference from the locally known upstream. Fetch separately to refresh it. Only `sync -Apply` attempts a fast-forward of a clean non-main branch. No push.
5. Exit codes 0 success, 1 blocker, 2 incomplete, 3 conditions, 124 timeout, 130 cancellation. Use -TimeoutSeconds to bound a run. After an abrupt termination check artifacts/qa-hub.lock/pid and all child processes before removing a stale lock.

For Playwright use `node scripts/compare-runs.mjs previous.json current.json --required checkout.spec.ts --state clients/alpha/stage.json --write-state --json --gate`. Keep separate state per client and environment. Supply clientId, environment and scopeRevision through config.metadata. Old entries without project evidence remain pending for manual reconciliation. Never use a skipped project as proof of a fix.

## Branch review

- #18 already superseded by main's epoch handling.
- #48 retains no conflict markers. Keep main's current intake, hash binding and report archival. Ignore private engagement directories.
- #51 retain the runner and baseline override, replace destructive sync, clipboard writes and unapproved calls.
- #53 retain design documents and preview as historical requirements. They are not a certificate of completion.
