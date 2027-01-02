# Architecture — additive, migration-safe design
## Components
```mermaid
flowchart TD
  A[Existing onboarding and dashboard] --> B[Engagement and scoped capability registry]
  B --> C[Requirement risk and versioned case graph]
  C --> D[Planner and access/budget admission]
  D --> E[Existing QBE reserved runner and UQA workspace]
  E --> F[Local isolated adapter workers]
  F --> G[Normalized observation store]
  G --> H[Evidence vault and immutable manifests]
  G --> I[Findings coverage and metrics]
  H --> I
  I --> J[Review and scoped release gates]
  J --> K[Existing V4 and private delivery]
  J --> L[Approved monitoring and improvement]
  L --> C
```
- Node 24 UQA/QBE existing ports and local SQLite remain starting point. Python support for analysis/backlog. No forced rewrite or public hosting.
- Adapter registry: supported profiles/operations, exact tool/version/license, input/output schema, sandbox class, expected resource caps, known restrictions; default deny. Existing REST GET, browser guard, scenario fixtures, results/review/requirements remain reusable, not assume all external capabilities.
- Runner: separate process per engagement, restricted cwd/temp, least privilege, approved network origins/methods, DNS/IP revalidation, no redirects by default, hard deadlines/bytes/requests/concurrency, kill process tree, cleanup and quarantine; no plugin escape to unapproved targets. Secrets resolved from protected private file references in runner, never in plan or evidence. No arbitrary customer code execution on host; source test execution needs isolated sandbox and explicit permission. No scanning/load/credential tests on random third-party sites.
- Lab: deterministic owned HTTP/TLS services, roles, relational datasets, seeded browser faults, queues, network proxy, Docker/Podman optional with no privileged mount, mocks only clearly labeled. Test database separate from customer data. Use local-only default; mock real external provider only for simulation.
- Store: append revision events + normalized SQLite projections, tenant/project key on every row; migration dry-run backup, round trip, rollback and old-reader compatibility. Large artifacts stored outside Git with restricted ACL, digest, encryption as applicable and expiry. No raw secrets/PAN or sensitive payload in reports. Production hosting is separate explicit deployment.
- UI: capability and scope selector, requirement/risk graph, Test Studio, run queue with live status, artifact review, findings/retest workflow, matrix, standards mappings, service readiness, trend dashboards. Keep commercial claims separate from internal roadmap. Existing V4 reporting independent. Internationalization EN/EL/IT where appropriate.

## Canonical logical model
| Entity | Key columns and links |
|---|---|
| Tenant/Project | id, tenant_id, profile_version, owner, retention_policy |
| Engagement/Grant | project_id, scope_version, approved origin/path/action, role, environment, approval reference, start/expiry, budget/limits, revocation |
| Capability/Adapter | catalog_revision, capability_id, supported profile/stack, adapter/version, input/output contracts, qualification refs |
| Requirement/Risk | immutable revision, project, risk likelihood/impact, owner, quality attribute, measurable acceptance, applicability |
| Case/Scenario | immutable revision, requirements/risk refs, steps, fixtures, expected oracle, access and matrix, cleanup |
| Plan/Run/Attempt | immutable plan_digest, grant_digest, build_sha, environment fingerprint, case rev, timestamps, adapter version, reservation, status; attempt_id distinct |
| Observation | run_id, case_rev, verdict, expected/actual typed values, unit, conditions, uncertainty, evidence IDs |
| Evidence | immutable digest, tenant/project/run, mime type, byte size, origin source, redaction, expiry, reviewer receipt, external/internal label |
| Finding | stable ID, linked observations, severity, priority, confidence, reproduction, status, owner, retest |
| Release/Gate | exact build, requirement/case set, criteria rev, approved exceptions, evaluated outcomes, proof digest |
| Metric/Control | definition/version, numerator/denominator, period/window, source, applicable standard edition, control evidence |
| Improvement | RCA, corrective/preventive action, owner, verification and outcome |
| ServiceClaim | package version, exact capability list, delivery envelope, qualification evidence, limits, commercial authorization separately |

Keys and revisions immutable; append correction and preserve predecessor, no overwrite of historical evidence. Composite tenant/project foreign keys. Untrusted adapter output schema-validated before normalization. Run state queued → reserved → running → completed/failed/stopped/quarantined → reviewed → deliverable. Observation verdict PASS/FAIL/BLOCKED/ERROR/INCONCLUSIVE/NOT_RUN (NA only justified applicable scope exclusion). A run completion is not a verdict, a reviewed local run is not customer approval.

## Adapter interface contract
Input: invocation_id, project/tenant, plan/grant/build/case digests, exact environment, tool profile, expected oracle, allowed paths and actions, secrets references, data refs, deadline, quotas, cancellation token. Output: observation list, typed measurements and unit, limitations, exit/timeout/cancel state, artifact digests, runtime/version, cleanup receipt. A missing oracle or unexpected exit cannot PASS. Adapter fixture qualifies clean, defect, prerequisite denied, timeout/cancel and output redaction, deterministic replay; validate no budget overruns and no egress. Existing drivers bridged with normalized envelope; adapters cannot change grants.

## Extensibility
Per-language/source, DB and cloud providers added as independent versioned adapters. Select smallest supported free stack first (JS/Python, PostgreSQL/SQLite, HTTP/JSON, GraphQL), then Java/.NET, other databases and cloud/IaC as demand justifies; no blanket claim across unspecified stacks. Require new capability-to-existing acceptance review before native backlog registration.
