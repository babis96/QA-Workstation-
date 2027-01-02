# QA Workstation — Full-scope Quality Engineering & Management
**Design baseline:** 2027-01-02. Scope v2027-01-02.1. Implemented on `implementation/qa-full-scope-20270102`; 179 full-scope work items are registered under the separate `QAFS-000` root. Existing sales and first-client task records remain unchanged.

## Decision
Develop the local managed QA workbench into a lifecycle quality platform with independently shippable service packages. Traditional deterministic QA is the core; native mobile/desktop applications, game engines, embedded/IoT, aerospace/automotive/safety-critical certification and AI-specific evaluation are outside this expansion. Web compatibility across operating systems and mobile browsers is included. ERP/CRM only when delivered through supported web/API/database surfaces. Cloud/third-party integration testing is included within authorized access. Specialist regulatory certification is not a product feature; evidence preparation is.

## Three independent tracks
- **A — existing offers:** keep existing first-client branches, original gates, commercial decisions, V4 and customer onboarding untouched. Market and prepare accurately scoped offers now; sell/execute only the specific service supported and authorized under its existing readiness process. No new master-plan task is a dependency of any existing requirement. Do not equate missing external pilot with broken engineering.
- **B — new offers:** incremental pilot-independent fixture qualification, exact supported claims, demo, report and private-delivery rehearsal. Commercial authorization is engagement-specific; no real customer needed for technical qualification. Each package can be sold independently once its own existing or newly defined service prerequisites are met.
- **C — full-scope engineering:** establish platform contracts, adapters, test methods, quality governance, reliability and operational assurance. Progress is independent of sales; no full-scope claim until all catalog items have satisfied qualification.

## Delivery sequence
| Stage | Objective | Exit criteria | Commercial use |
|---|---|---|---|
| 0 | Existing first-client track | Existing scoped engineering gates, authorization and delivery only | Current scoped e-shop/public site offers; no new dependencies |
| 1 | Expand and qualify Web/API/SaaS | Existing UQA scope, real local engines, API contract and controlled workflow fixtures, reviewed evidence and service-specific claims | Web diagnostics, accessibility screening, authorized API read checks, controlled SaaS flows |
| 2 | Shared engineering methods | Versioned requirements, cases, risk and reusable suite; negative and missing prerequisite tests; original IDs preserved | Managed regression, release assessments, structured test management |
| 3 | Deep technical quality | Isolated source/data/performance/security adapters with exact supported stacks and bounded budgets | Source review, API contract/data integrity, staging load and security assessments |
| 4 | Runtime reliability and infrastructure | Local failure/recovery, CI and telemetry adapters, measured SLO/RTO/RPO, rollback | Reliability, integration, deployment checks, opt-in continuous monitoring |
| 5 | Quality management | Process/evaluation controls, quality metrics and improvement workflow; all catalog rows qualified or explicit scope revision | Lifecycle quality management and evidence readiness, not accreditation |

These stages prioritize commercial utility but are not serial release locks. Individual capabilities can progress as soon as their own prerequisites are met. The native backlog caps direct prerequisites at 100, so SYS-010 depends on the SYS foundation chain while `QAFS-000` is the aggregate completion gate over all 179 required children. No existing or new commercial offer depends on SYS-010.

## Engineering execution
1. Freeze the exact repo/branch baseline. Use current UQA/QBE drivers and legacy evidence before writing new code. Search existing native backlog by semantic acceptance, not title alone. Link each new capability to existing native task if equivalent; extend through a scoped child only if substantive gap remains. Do not duplicate work.
2. Adopt the capability and grant contract, then adapter contract and evidence isolation. Qualify new adapters against owned synthetic clean/seeded-fault/negative/blocked fixtures.
3. Add application profiles with explicit operations, supported language/stack/versions and safe defaults. Unsupported systems are reported, not silently passed.
4. Implement work by ready dependency order. Full-scope tasks are registered under the independent `QAFS-000` root. For each task: read input, claim lease/revision, implement, run positive/negative/blocked/stop/legacy checks, submit evidence, independently verify as required. Original commercial task criteria and trust policy remain unchanged.
5. Produce current coverage metrics from source-bound evidence, not from number of tests or planned rows. Run scoped plus legacy regression. Compare exact build, report and evidence manifests. Roll back via isolated branch and versioned projection, never history rewrite.
6. Add service package only when scoped qualification and proof are recorded. Keep deployment/authorization/client-specific claims and external assessments separate. Do not publish, message customers or bill in this design phase.

## Definition of 100%
169 versioned, finite technical capability contracts in this scope. For each, the platform supports at least one defined representative supported stack, documents its operational envelope and limits and passes the positive, negative, missing-prerequisite, scope-stop and regression checks. Capability qualification requires reviewed exact source SHA, tool versions, fixture/oracle, result and evidence digests, and linkage to its acceptance. Custom integrations or new stack variants require additional qualification; not all stacks, all possible behaviors, all device models, universal bug freedom, legal conformance or actual client acceptance. No scope deletion to manufacture a score. A separately versioned change request can add/remove with rationale, old/new denominator and review.

Metrics: structural source candidates / 169; partial tested witness / 169; full qualified / 169 (strict); per-service applicable capabilities with exact environment and access; decisive case coverage (PASS+FAIL)/(planned applicable cases), pass rate PASS/(PASS+FAIL), independent baseline/outcome/evidence status. ERROR/BLOCKED/INCONCLUSIVE/NOT_RUN remain visible. Missing grant is separately customer-execution state, not a platform implementation defect. No zero denominator = 100. Counts equally weight atomic contracts as a transparent catalog metric; optionally add separate risk-weighted view without hiding unweighted. No duplicate retries or mirrored outputs.

## Deliverables and navigation
- CURRENT-STATE-AUDIT.md, branch-inventory.csv, branch-snapshot.tsv, existing UQA crosswalk and witness snapshots, unit observation.
- taxonomy.csv, capabilities.psv, coverage-matrix.csv, coverage-summary.json, GAP-ANALYSIS.md.
- ARCHITECTURE.md, VERIFICATION.md, RESOURCE-COST.md.
- master-backlog.csv, dependency-graph.csv, generate.py, validate.py.
- COMMERCIAL-ROADMAP.md, service-capability-matrix.csv, tool-inventory.csv, standards-traceability.csv, standards.psv.
- `reuse_audit.py`, `reuse-ledger.csv`, `existing-id-crosswalk.csv`, `baseline.json` and `reuse-audit.json` implement SYS-001's source-bound inventory. The current audit validates 169 capability rows, 475 existing native IDs, 93 UQA design IDs, pinned source hashes and protected commercial files. Candidate links remain unreviewed shortlists; no semantic reuse or owner has been confirmed.
- The 179 work items are native records under `QAFS-000`, separate from existing commercial gates. Registration and SYS-001 implementation do not certify any capability or claim full-scope completion.

## Standards
Use public official summaries and open frameworks, pinned source links in standards-traceability.csv. ISO/IEEE paid full-text clause audits not performed; no standards conformance assertion. Before each applicable compliance project independently verify the edition, legal/contract applicability, license and exact control text. ISO 25010:2023 supersedes 2011 model, with 25019:2023 quality-in-use separate; retain the historical taxonomy as a crosswalk, do not mislabel 2016 measures as automatically updated. Quality management and software lifecycle span requirements through retirement, not only running tests.
