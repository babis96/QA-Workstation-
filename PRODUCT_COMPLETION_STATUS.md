# Product completion status

Current engineering register: **65/92 locally verified (70.7%)**, 20 partial and 7 blocked. The counts come from [the checkpoint register](config/product-checkpoints.json). Imported FIX tasks still require separate independent or human verification.

See [the complete checkpoint register](PRODUCT_CHECKPOINTS.md) for all 92 decisions and 53 phase packages. The pinned roadmap is in [docs](docs/QA-Product-Roadmap.md).

The roadmap contains 92 non-overlapping FIX checkpoints across eight groups. The 53 I–U packages, 200 requirements and 121 cases are separate views of the work, not additional completed checkpoints.

Primary and independent CI restored ten scoped fixture decisions at the tested
commit; see [increment 133](certifications/PRODUCT-INCREMENT-133.md). This
does not authorize live customer execution or replace operational sign-off.
At that tested commit, 94 local test bindings covered 91 of the 200 original
IDs; 109 had no verified binding. See [increment 134](certifications/PRODUCT-INCREMENT-134.md).

## Historical snapshots

The tables and sections below retain the status at earlier increments. Use the
current checkpoint register above for the latest status of each decision.

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-001-01 | VERIFIED | GitHub candidate c5e078d has tree 12241f2caac2fad61dc24a79bfa9c2628cd03fa6 and parent 266b295099d74d9e1a85c70d4a33310d607595ad. The GitHub-created tree matched the local candidate tree. See config/product-baseline.json and scripts/audit-product-trace.py. |
| FIX-001-02 | PARTIAL | Seven historical branch heads and trees pinned. Symbol, active call and direct test acceptance still need review per ID. |
| FIX-001-03 | PARTIAL | Source-specific legacy references retained. Semantic equivalence across namespaces remains unverified. |
| FIX-001-04 | PARTIAL | All 200 canonical rows and planning mappings enumerated. Acceptance evidence is still required per row. |
| FIX-001-05 | PARTIAL | Six specification tables reconciled against 121 IDs. Direct reusable runner and assertion evidence remains unverified. |
| FIX-004-01 | VERIFIED | Runtime planner joins six specification tables by unique ID, enforces source and title consistency, rejects malformed or missing rows. Positive and adversarial tests in tests/ecja-specifications.test.mjs. |
| FIX-004-02 | VERIFIED | Registered T013 is the sole locally tested runner. Unregistered IDs return no runner and execution is denied. Other cases remain blocked. |
| FIX-004-03 | VERIFIED | Runtime execution plan classifies all 121 cases using the specification scope. All 21 prior mappings have explicit review dispositions and reasons; the other 100 retain explicit execution types and blockers. See tests/ecja-execution-plan.test.mjs. |
| FIX-004-07 | VERIFIED | Plans of 10, 11 and 121 IDs retain every case. Registered executions share a scoped request, byte and time budget across batches and browsers. Unregistered cases remain blocked. See tests/ecja-batches.test.mjs and tests/ecja-t013.test.mjs. |
| FIX-004-06 | VERIFIED | All 121 cases distinguish automated, sandbox and local execution. Seven require additional human review. Review signatures bind the reviewer role, tenant, scope, revision, browser and exact observation digest. Missing or rejected review cannot pass. Operator trust must be provisioned separately. |
| FIX-004-05 | VERIFIED | Registered execution feeds the planner through process-local authenticated receipts bound to scope, revision and browser. Missing cases remain blocked; tampered, duplicate and cross-scope receipts are rejected. See tests/ecja-t013.test.mjs. |
| FIX-004-04 | VERIFIED | T013 local fixture tests verify T42 at EUR24 and missing price across three browsers, reject revoked permission before traffic, and inspect screenshot-bearing HTML and PDF reports. See tests/ecja-t013.test.mjs. |

Additional work recorded in an earlier snapshot

| Checkpoint | Implemented scope | Remaining |
|---|---|---|
| FIX-002-04/05 | Structured header, encoded key, URL and contact-data scrubbing; targeted tests. | Every legacy output, unknown fields, traces, PDFs and real screenshots still require independent review. |
| FIX-002-06/07 | Fixture screenshot bytes authenticated in-process and bound to tenant, order, run, scope revision, case, browser, viewport and finding. Staging rejects tampering and missing captures. | Other evidence types, durable trust across restart and every legacy exporter remain open. |
| FIX-002-08 | Fixture browser requests check stop/revocation. | Cross-process restart and cancellation of all execution paths remain open. |
| FIX-002-09 | Pinned mandatory local suite manifest and separate verifier process reject missing, skipped, duplicate and failed results. | Protected CI execution and complete historical coverage remain open. |
| FIX-003-08/09 | Fixture preflight and explicit stored approval, scoped digest, atomic grant and revocation. Direct fixture audit requires the grant. | Real representative authentication, domain control and production activation remain open. |

No release, live customer execution or commercial readiness is certified. The sections below retain historical increment results.

## Live progress and recovery

`FIX-007-29` is partial. A local, token-protected view displays persisted
successful, failed and unavailable fixture steps. Stop revokes the exact
execution approval. Monitoring can restart without sending new traffic.
Safe execution resumption and the full operator application remain open.

## Financial reports

`FIX-007-30` is partial. Local EL/EN PDFs were checked for printed text,
page size and the matching evidence image. Expected, UI and API amounts
retain their own currency and precision. Missing currency or precision is
explicitly unverified. Full staged browser coverage remains open.

## Finding evidence

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-006-04 | VERIFIED | Fixture reports include route and browser reproduction steps, expected and actual values, potential impact and the corresponding finding capture. T013 checks HTML and PDF. |
| FIX-006-05 | VERIFIED | Each finding has a distinct authenticated capture identity. Explicit private fields are masked and checked against screenshot pixels. Missing, duplicate or invalid captures prevent staging. Tests cover two findings per browser. |

Capture verification covers explicitly marked private fields and editable controls in local fixtures. It does not certify arbitrary unmarked personal data on live sites.

## Shared execution limits

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-005-04 | VERIFIED | Fixture navigation, request, byte and elapsed-time limits are shared across the three browser contexts and batches. Tests exercise mid-run exhaustion. T013 records actual usage across three browsers. |

Limits apply to guarded local fixture execution.

## Business rules and outcomes

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-005-06 | VERIFIED | Fixture business rules resolve to separately pinned contracts. Approval binds the contract digest. Empty, unknown or mismatched expectations and incomplete UI/API observations cannot pass. |
| FIX-005-08 | VERIFIED | Product failure, runner error, access blockage and incomplete data have distinct outcomes. Non-applicability requires signed scoped review of actual source bytes and is counted separately from passes. |

At this earlier increment, 19/92 were locally verified. Oracle contracts cover only the controlled fixture cases.

## Browser and viewport matrix

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-005-07 | VERIFIED | The four agreed viewport sizes run on Chromium, Firefox and WebKit. Scope approval binds the dimensions. Missing engines remain visible as blocked combinations and prevent staging. Reports retain browser and viewport. |

These are emulated viewports, not physical-device certifications.

## Resource permissions

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-005-02 | PARTIAL | The fixture path explicitly rejects staging and production. Separate authorized staging and production execution remain unimplemented. |
| FIX-005-03 | VERIFIED | Fixture preflight and execution require separate exact resource grants by origin, path, method, kind and attempt count. Usage is persisted atomically per scope and survives restart. Third-party resources and ungranted retries are blocked. |

Resource grants apply to the local fixture path.

## SQLite recovery

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-002-10 | VERIFIED | An instance backup and restore to a new installation verify SHA-256, SQLite integrity and the exact tenant set. A v19 snapshot migrates to v22 without changing the source. Tests verify tenant-scoped reads and reject overwrite and mismatched hashes. |

Backups contain the entire acknowledged instance and must remain private.

## Shared gate decisions

| Checkpoint | Status | Evidence |
|---|---|---|
| FIX-002-09 | PARTIAL | CLI, dashboard and the CI job use the mandatory suite manifest. The dashboard rejects missing or altered independently pinned evidence and never authorizes release. CI configuration requires protected source and manifest hashes. The CI job has not run on the protected branch. |

The CI job needs repository variables `PRODUCT_MANIFEST_SHA` and `PRODUCT_SOURCE_SHA` from independent review. Dashboard verification also requires `PRODUCT_GATE_DIRECTORY` and a separately trusted `PRODUCT_RECEIPT_SHA`. Local fixture success does not authorize release.

## Reproduce the inventory

Run `python3 scripts/audit-product-trace.py --check` and `python3 -m unittest discover -s tests/python -v`. The candidate commit must exist in the local Git object database. For historical source-tree checks, fetch the exact commits listed in the baseline from the repository, then add `--verify-sources`. The script never fetches or writes to GitHub. `--write` regenerates the planning index from the pinned candidate.

Text references and historical planning mappings do not prove execution. The index deliberately marks all cases UNVERIFIED. Changes to the candidate require a new pinned baseline and regenerated index.


## Local fixture gate verification

Run `node scripts/product-gate-inputs.mjs` to display the manifest and source hashes. Retain independently reviewed hashes, then run `node scripts/verify-product-gates.mjs MANIFEST_SHA SOURCE_SHA /absolute/new/output`. The verifier runs each listed suite itself and rejects missing, duplicate, skipped, cancelled or failed results. Browser suites require the Playwright engines and PDF tools. For an alternate Chromium executable set `QA_EH_CHROMIUM`. The output directory must be new.

This gate covers the named local fixture suites only. The supplied hashes need independent review to serve as trust anchors. It does not certify external infrastructure or customer authorization.

## Fixture approval workflow

The fixture CLI supports `prepare`, `resolve-run`, `approve-run`, `revoke-run`, `stage`, `approve`, `publish` and `retest`. Prepare returns a digest and open exceptions. Resolve each exception with its index and the reviewed digest, then explicitly approve the same digest. Stage refuses unapproved or revoked scopes. Retests need a separately prepared and approved run with its own reservation policy. Actor labels are local fixture labels, not authenticated identities. Live execution remains disabled.

## Versioned customer intake

FIX-003-04 stores scoped consent, its expiry and the delivery target, supports revocation, and requires fresh approval after a scope revision. Tests reopen the database and reject expired, altered and cross-scope proofs.

The draft command is `node scripts/qbe-intake-draft.mjs ABS_DATABASE ABS_PRIVATE_INPUT_JSON`. The JSON contains `scope`, `details` and an optional `expectedRevision`. Both files must be outside the Git worktree. Drafts derive scope counts from explicit URL, SKU and journey lists. They do not start traffic or enable a sale.

Consent verification requires an independently provisioned private `QBE_INTAKE_TRUST_PATH` file with domain-verifier and authorized-representative Ed25519 public keys. Tests use synthetic keys and evidence. A loopback capability-scoped bilingual form now supports draft resume and signed acceptance and revocation. Independently verified domain control, external identity provisioning and binding to authorized execution remain open.

## Local intake form and accepted order plan

Run `node scripts/qbe-intake-serve.cjs ABS_DATABASE ABS_PRIVATE_SCOPE_JSON ABS_NEW_LINK_FILE` for a loopback-only session. The private link expires after one hour and is removed on clean shutdown. The scope JSON contains a `scope` object with tenantId, orderId and runId. Treat the link as a credential. The form supports Greek and English, resumes drafts and previews the exact quote before signed acceptance. It never starts an audit.

`node scripts/qbe-intake-plan.cjs ABS_DATABASE ABS_PRIVATE_REQUEST_JSON` returns the accepted order scope and deadline for a request containing `scope` and `digest`. Revoked, expired and changed scopes are rejected. The plan does not authorize execution. The session token grants access to the local form only. It does not establish a representative's identity or domain control. External trusted signing and independent verification are still required.

## Interrupted publication recovery

FIX-006-09 is verified on local fixture packages. The publication intent is recorded before rename. Recovery validates the approved package, scope and intent before completing an interrupted receipt. Ambiguous or altered directories are rejected. The regression uses actual SIGKILL before and after rename and three concurrent child processes. This does not certify external recipient delivery or power-loss durability.

## Operational backlog verification

The FIX register records local engineering evidence. The operational source of truth is `.backlog/tasks/*.json`. Its independent and human verification requirements remain separate. All six phase reviews (QA-0101–QA-0106) and eight checkpoint reviews (QA-0201–QA-0208) have been submitted and await independent verification. No imported FIX task has been marked done. The pinned source provenance is checked against its original Git blob.

## Fixture activation and retest comparison

FIX-003-09 now has a multi-process local CLI regression. Eight concurrent approvals produce one activation after a synthetic preflight and exception resolution. The full customer-order path remains open.

FIX-006-11 has a fixture-only finding comparison. It binds the approved, operator-declared store-version digest and oracle digest to each run. Missing versions, changed baselines and uncertain or missing observations are unverified. Incomparable input returns before consuming the single retest claim. A real Chromium fixture was exercised with Chromium 106, while Firefox, WebKit and the pinned browser build remain to be tested. Merchant version provenance and interrupted retest recovery remain open.

The selector preflight was also exercised in Chromium against a local shop with ambiguous and unique selectors. The local engineering register now contains 19 verified, 18 partial, 48 open and 7 blocked checkpoints. The selected run passed 73/88 named tests and 18/18 Python tests. Four suites and the pinned browser matrix remain unverified. See `certifications/PRODUCT-INCREMENT-020.md` for the environment and limits.

## Fixture policy and failure causes

FIX-003-07 binds the database used for approval and reservations to the exact policy snapshot, scope, target and cases. A changed policy stops transport. Accepted customer orders still require a separately authorized adapter.

FIX-006-03 preserves financial and business observation causes, their sources and confidence in fixture results and receipts. Runner, selector, capture and incomplete-data errors remain distinct. Other report sources remain unverified.

Each pinned fixture business rule now requires an explicit `confirm-rule` action with the reviewed authorization digest, exception index and rule digest. Generic exception resolution cannot approve a rule. The confirmation records the actor and time in the scoped store. Fixture actor labels do not establish a real merchant's identity.

## Fixture retest recovery

A SQLite claim and recovery record are committed together. After a crash before
execution, the same approved job can resume once. Completed comparisons can be
replayed without traffic. A crash after execution starts leaves the job
uncertain and blocks automatic repetition. Real recipient delivery and the
full browser matrix remain unverified.

## Runtime preflight

`FIX-002-01/02` are partial. A shell resolver selects the newest existing
Node 24 under `~/.local/opt`, and isolated clean-shell tests run twice.
The full gate now rejects missing or mismatched runtime dependencies.
The local audit correctly reported the Playwright mismatch and missing pinned
browsers. The user's actual WSL installation remains unverified.

## Integration objects and capture provenance

The local register is 19/92 verified, 28 partial, 38 open and 7 blocked.
FIX-007-01 checks the actual Git objects and changed blob hashes against a
separately supplied manifest digest. FIX-007-03 checks the staged fixture
capture scope, finding identity, browser, viewport and bytes during package
inspection. Other evidence routes still require review.

The selected run passed 100/111 named tests, 25/25 Python tests and 9/9 additional
SQLite and delivery tests. Three browser suites were not run. Independent
manifest approval, CI configuration and full browser verification remain
outstanding. See certifications/PRODUCT-INCREMENT-026.md.

## Distinct synthetic orders

FIX-008-02 is partial. Twenty scenarios across ten themes and four routes
now specify independent UI/API total and stock faults. Chromium reproduced
the expected findings in all 20 scenarios. H-07 uses the same scenarios
for the full order and private delivery flow, which still needs the actual
three-browser environment. See certifications/PRODUCT-INCREMENT-027.md.
The selected run passed 102/113 named tests and 25/25 Python tests.

## Audit integrity and report counts

The register is 19/92 verified locally, 30 partial, 36 open and 7 blocked.
FIX-006-02 now checks fixture audit integrity and reconciles the result
matrix and dashboard counts with the delivery receipt. Altered or copied
audits cannot be staged. The selected run passed 103/114 named tests and
25/25 Python tests. The full browser matrix and independent verification
remain outstanding. See certifications/PRODUCT-INCREMENT-028.md.

## Common result model

The local register is 19/92 verified, 31 partial, 35 open and 7 blocked.
FIX-006-01 and FIX-006-02 remain partial. Discovery plans, scoped operator
records, legacy attempts and browser/API observations share a result model.
Local Chromium checks the bilingual PDF digest and the dashboard validates
legacy retry summaries. The full browser matrix and independent verification
remain pending. See certifications/PRODUCT-INCREMENT-029.md.

The selected stable-source run passed 39/42 mandatory suites and 113 named
tests. The three browser suites remain unverified locally. The alternative
Chromium executable verified bilingual PDF counts and digests. A public
standard-runner workflow is configured for the complete pinned browser
matrix. Its result and the independent review must be checked before
advancing the register.

## Browser gate follow-up

GitHub run 51983638607 failed in the fixture delivery sequence. The H-05
binding assertions were updated and bilingual synthetic report variants
were checked in Chromium. The stable local selection passed 114 named tests
across 39/42 suites. The full browser gate must be rerun and independently
reviewed. See certifications/PRODUCT-INCREMENT-030.md.

## Case-level report reconciliation

FIX-006-01 and FIX-006-07 are locally verified. FIX-006-02 now prints case, attempt, profile, source and status in both languages and remains partial pending the full browser gate. The stable local selection passed 115 named tests across 39/42 suites. See certifications/PRODUCT-INCREMENT-031.md.

GitHub Actions run 51985512693 passed 42/42 mandatory suites and 126 named
tests for b6f26fc. Subsequent changes independently check receipt cause
classifications and compare printed case rows with the model. The next
full browser run and independent review remain pending. See
certifications/PRODUCT-INCREMENT-032.md.

## Full browser reconciliation

FIX-006-02 is locally verified after GitHub run 51986488652 passed 42/42 suites and 126 named tests. The imported FIX task still requires independent verification. See certifications/PRODUCT-INCREMENT-033.md.
