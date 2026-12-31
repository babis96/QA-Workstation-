# PRODUCT MASTER BACKLOG

> First-client execution order: [First Client Completion Master Plan](design/FIRST_CLIENT_COMPLETION_MASTER_PLAN.md) (QA-0014). This supersedes older schedules only; all original acceptance criteria, provenance and evidence requirements remain in force.


> **Operational backlog** — The current task records are in [`.backlog/tasks/`](.backlog/tasks/).
> Follow [the backlog protocol](.backlog/README.md) and [agent instructions](AGENTS.md).
> The source tables and certification notes below are the preserved historical
> planning snapshot. Their statuses do not certify current execution. The
> 200 source requirements and 92 FIX checkpoints retain their IDs and pinned
> provenance in the task records. The ECJA catalog keeps its existing meaning.
> [The checkpoint register](PRODUCT_CHECKPOINTS.md) remains the evidence index.


2026-12-24 — reconciliation baseline; **PARTIAL AUDIT, NOT RELEASE CERTIFICATION**. No main writes, paid services, publication or live customer actions. Original designs remain normative for detailed acceptance. This index does not claim semantic deduplication is complete.

## Source register

- [design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md](https://github.com/babis96/QA-Workstation-/blob/design/qa-business-engine/design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md) — blob `bcabef4f7f3f3fae4fee36df46ec9d2bd69d5fb7`
- [design/QA_WORKSTATION_MASTER_TB.md](https://github.com/babis96/QA-Workstation-/blob/design/qa-workstation-master-tb/design/QA_WORKSTATION_MASTER_TB.md) — blob `def73f6d212fbc103ea9f9cc78260c4f2790aa20`
- [QA-COMPETITIVE-ADVANTAGE-TB.md](https://github.com/babis96/QA-Workstation-/blob/design/qa-competitive-advantage/QA-COMPETITIVE-ADVANTAGE-TB.md) — blob `a5962af009eebe520562965d9e7b47679593e8ea`
- [design/QA_REPORT_EXCELLENCE_TB.md](https://github.com/babis96/QA-Workstation-/blob/design/report-excellence-tb/design/QA_REPORT_EXCELLENCE_TB.md) — blob `a1f1790b3c816cc6b06304138947badad0893f58`
- [design/QA_WORKSTATION_TB_059_068.md](https://github.com/babis96/QA-Workstation-/blob/design/qa-tb059-068-report-redesign/design/QA_WORKSTATION_TB_059_068.md) — blob `196ea4abf37ef2c2bb3ad8f760f4f8566df119ca`
- [design/QA_COMMERCIAL_LAUNCH.md](https://github.com/babis96/QA-Workstation-/blob/launch/first-paid-pilot/design/QA_COMMERCIAL_LAUNCH.md) — blob `b25369949c58d35a12cefe7513ba714861271295`
- [development/backlog.json](https://github.com/babis96/QA-Workstation-/blob/development/continuous-product/development/backlog.json) — blob `ce5731ca295b6f0d61ea4ca0bd92ef7d592d6114`
- [development/ai/backlog.json](https://github.com/babis96/QA-Workstation-/blob/development/continuous-product/development/ai/backlog.json) — blob `c229175bdf7b2e9eaa4e70433accf80201897cb2`
- [development/ai/checkpoint.json](https://github.com/babis96/QA-Workstation-/blob/development/continuous-product/development/ai/checkpoint.json) — blob `9bdf2c6457da279688519d83beb99b1ea5e64771`

## Execution policy and next steps

1. Reconcile all branch HEADs and CI, including TB-024; compare integration branch with competitive and continuous branches. Do not mark PASS from filenames or historical claims.
2. Restore integrated regression and guarded checkout gates; verify 20 synthetic orders, tenant isolation, budget and authority.
3. Complete onboarding, universal adapters, 121-case binding, API and sandbox, financial and cross-browser evidence.
4. Complete report QC, private delivery, localization, retest and human approval.
5. Actual consenting TB-015 pilot; no synthetic substitution. Measure ten paid orders before claiming median operator time under 30 minutes. Commercial publication requires approval.
6. Growth, recurring revenue and worker improvements after release gates; zero paid services.

## Canonical business requirements in existing dependency order

Each ID occurs once in this table; source disposition is historical, not integrated PASS. Secondary dependencies and original acceptance remain in the source.

Integrated status `PARTIAL_FIXTURE` means the listed behavior passed the isolated offline/synthetic checks named in the increment record; it does not certify the full task acceptance.

| Order | ID | Phase | Primary prerequisite | Deliverable | Reuse anchor | Source disposition | Integrated status |
|---|---|---|---|---|---|---|---|
| 1 | QBE-001 | A | none | Inventory existing master design, branches and interfaces; map overlaps, never duplicate QA execution | TB059–061 / package.json / gate-runner | extend | UNVERIFIED |
| 2 | QBE-003 | A | QBE-001 | Build local-first architecture and threat model | TB059–061 / package.json / gate-runner | extend | UNVERIFIED |
| 3 | APQA-001 | A | QBE-003 | Policy separation | prod-guard; permission-guard | extend | UNVERIFIED |
| 4 | QBE-004 | A | QBE-003 | Define tenant data model and migration strategy | TB059–061 / package.json / gate-runner | extend | UNVERIFIED |
| 5 | QBE-005 | A | QBE-003 | Implement zero-spend budget guard and capacity limits | TB059–061 / package.json / gate-runner | extend | UNVERIFIED |
| 6 | QBE-070 | A | QBE-004 | Crash recovery and backup/restore drills | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend | UNVERIFIED |
| 7 | RIE-001 | A | QBE-001 | Source baseline | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend | UNVERIFIED |
| 8 | UEA-001 | A | QBE-001 | Baseline inventory | permission-guard; prod-guard; TB059 | extend | UNVERIFIED |
| 9 | UEA-002 | A | APQA-001 | Policy model | permission-guard; prod-guard; TB059 | extend | UNVERIFIED |
| 10 | UEA-003 | A | UEA-002 | Network boundary | permission-guard; prod-guard; TB059 | extend | UNVERIFIED |
| 11 | APQA-005 | A | UEA-003 | Read-only egress | prod-guard; permission-guard | extend | UNVERIFIED |
| 12 | APQA-007 | A | APQA-005 | Browser isolation | prod-guard; permission-guard | extend | UNVERIFIED |
| 13 | APQA-014 | A | APQA-005 | Traffic governor | permission-guard; onboarding models; pricing-rules | extend | UNVERIFIED |
| 14 | APQA-015 | A | APQA-007 | Privacy and telemetry | permission-guard; onboarding models; pricing-rules | extend | UNVERIFIED |
| 15 | APQA-021 | A | APQA-014 | Incident response | gate-runner; pilot protocol; service-kpi | extend/real gate | UNVERIFIED |
| 16 | APQA-022 | A | APQA-021 | Synthetic benchmark | gate-runner; pilot protocol; service-kpi | extend/real gate | UNVERIFIED |
| 17 | QBE-069 | A | UEA-003 | Adversarial privacy, cross-tenant and SSRF tests | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend | UNVERIFIED |
| 18 | UEA-037 | A | UEA-003 | Resource budget | existing fixture and gate scripts; new benchmark | extend | UNVERIFIED |
| 19 | APQA-002 | B | UEA-002 | Authority verification | prod-guard; permission-guard | extend | UNVERIFIED |
| 20 | APQA-003 | B | APQA-002 | Scope manifest | prod-guard; permission-guard | extend | PARTIAL_FIXTURE |
| 21 | APQA-006 | A | APQA-003 | Action classification | prod-guard; permission-guard | extend | UNVERIFIED |
| 22 | APQA-004 | B | APQA-003 | Prepayment eligibility | prod-guard; permission-guard | extend | UNVERIFIED |
| 23 | APQA-018 | B | APQA-003 | Consent revision | permission-guard; onboarding models; pricing-rules | extend | UNVERIFIED |
| 24 | ECJA-001 | B | QBE-001 | SKU contract | QBE order/onboarding + permission-guard | shared | UNVERIFIED |
| 25 | ECJA-003 | B | ECJA-001 | Landing page | QBE order/onboarding + permission-guard | shared | UNVERIFIED |
| 26 | ECJA-004 | B | APQA-002 | Authority and consent | QBE order/onboarding + permission-guard | shared | UNVERIFIED |
| 27 | ECJA-005 | B | APQA-004 | Preflight | QBE order/onboarding + permission-guard | shared | UNVERIFIED |
| 28 | QBE-002 | B | ECJA-001 | Define SKU scope, exclusions, delivery promise and refund terms | TB059–061 / package.json / gate-runner | extend | UNVERIFIED |
| 29 | QBE-035 | B | QBE-002 | Quote generation with scope and price version | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | PARTIAL_FIXTURE |
| 30 | QBE-036 | B | QBE-035 | Order state machine and cancellation/refund policy | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 31 | ECJA-006 | B | QBE-036 | Order and payment | QBE order/onboarding + permission-guard | shared | PARTIAL_FIXTURE |
| 32 | QBE-037 | B | QBE-036 | Hosted payment link adapter with manual bank-transfer fallback | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 33 | QBE-038 | B | QBE-037 | Signed webhook verification, replay protection and idempotency | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | PARTIAL_FIXTURE |
| 34 | QBE-039 | B | QBE-036 | Invoice and tax metadata export; accountant approval gate | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 35 | QBE-040 | B | APQA-002 | Customer identity and domain authority verification | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 36 | QBE-041 | B | APQA-003 | Scope questionnaire and staging/production permissions | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 37 | QBE-042 | B | QBE-041 | Reuse existing new-engagement and preflight scripts | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 38 | QBE-045 | B | QBE-004 | Secret references, least privilege and expiry | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 39 | UEA-004 | B | UEA-003 | Snapshot collector | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 40 | UEA-005 | B | UEA-004 | Fingerprint classifier | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 41 | UEA-006 | B | UEA-004 | Locale engine | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 42 | UEA-007 | B | UEA-006 | Semantic vocabulary | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 43 | UEA-008 | B | UEA-007 | Page classifier | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 44 | UEA-009 | B | UEA-008 | Product identity | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 45 | UEA-010 | B | UEA-009 | Knowledge graph | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 46 | UEA-011 | B | UEA-007 | Locator generator | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 47 | QBE-043 | B | UEA-011 | Platform adapter selector discovery and confidence gate | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 48 | UEA-012 | B | UEA-011 | Locator verifier | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 49 | UEA-013 | B | UEA-012 | Confidence calibration | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 50 | UEA-018 | B | UEA-002 | Rule registry | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 51 | APQA-016 | B | UEA-018 | Rule extraction | permission-guard; onboarding models; pricing-rules | extend | UNVERIFIED |
| 52 | APQA-017 | B | APQA-016 | Adaptive questionnaire | permission-guard; onboarding models; pricing-rules | extend | UNVERIFIED |
| 53 | QBE-044 | B | APQA-017 | Business rule questionnaire for tax, shipping, coupons and rounding | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 54 | UEA-031 | B | UEA-012 | Adapter Shopify | assisted-triage; evidence; adapter implementation unverified | extend | UNVERIFIED |
| 55 | ECJA-008 | B | UEA-031 | Adapter architecture | UEA/APQA + existing Playwright | shared | UNVERIFIED |
| 56 | UEA-032 | B | UEA-012 | Adapter WooCommerce | assisted-triage; evidence; adapter implementation unverified | extend | UNVERIFIED |
| 57 | APQA-008 | C | APQA-003 | Cart eligibility | prod-guard currently forbids cart/checkout writes/routes | new gated profile | UNVERIFIED |
| 58 | APQA-009 | C | APQA-008 | Cart execution | prod-guard currently forbids cart/checkout writes/routes | new gated profile | UNVERIFIED |
| 59 | APQA-010 | C | APQA-009 | Cart cleanup | prod-guard currently forbids cart/checkout writes/routes | new gated profile | UNVERIFIED |
| 60 | APQA-011 | C | APQA-003 | Checkout eligibility | prod-guard currently forbids cart/checkout writes/routes | new gated profile | UNVERIFIED |
| 61 | APQA-012 | C | APQA-011 | Checkout boundary | prod-guard currently forbids cart/checkout writes/routes | new gated profile | UNVERIFIED |
| 62 | APQA-013 | C | APQA-005 | API read policy | prod-guard currently forbids cart/checkout writes/routes | new gated profile | UNVERIFIED |
| 63 | APQA-019 | C | APQA-006 | Coverage compiler | report-contract; RIE canonical ledger | shared | UNVERIFIED |
| 64 | QBE-048 | C | QBE-003 | Queue with per-tenant limits, retries and kill switch | Playwright; api-contract; prod-guard; money-check; evidence | extend | UNVERIFIED |
| 65 | QBE-053 | C | APQA-003 | Sandbox-only payment and CRM tests unless separately authorized | Playwright; api-contract; prod-guard; money-check; evidence | extend | PARTIAL_FIXTURE |
| 66 | UEA-014 | C | UEA-003 | Read-only discovery | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 67 | UEA-015 | C | UEA-010 | Journey planner | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 68 | ECJA-009 | C | UEA-015 | Journey planner | UEA/APQA + existing Playwright | shared | UNVERIFIED |
| 69 | UEA-016 | C | UEA-012 | Action executor | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 70 | ECJA-010 | C | UEA-016 | Execution | UEA/APQA + existing Playwright | shared | UNVERIFIED |
| 71 | UEA-017 | C | UEA-016 | State oracle | discover-site (legacy); semantic engine not verified | new/extend | UNVERIFIED |
| 72 | UEA-019 | C | UEA-018 | Money oracle | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 73 | ECJA-011 | C | UEA-019 | Financial oracle | UEA/APQA + existing Playwright | shared | UNVERIFIED |
| 74 | QBE-051 | C | UEA-019 | Financial oracle using integer cents and approved rules | Playwright; api-contract; prod-guard; money-check; evidence | extend | UNVERIFIED |
| 75 | UEA-020 | C | APQA-013 | API contract mapper | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 76 | UEA-021 | C | UEA-017 | Test compiler | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 77 | UEA-023 | B | UEA-021 | Config projection | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 78 | QBE-046 | B | UEA-023 | Generate versioned checkoutScope and pricing profiles | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 79 | UEA-024 | B | UEA-023 | Preflight integration | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 80 | UEA-025 | B | UEA-024 | Atomic activation | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 81 | ECJA-007 | B | UEA-025 | Onboarding | QBE order/onboarding + permission-guard | shared | UNVERIFIED |
| 82 | UEA-030 | B | UEA-021 | Exception desk | assisted-triage; evidence; adapter implementation unverified | extend | UNVERIFIED |
| 83 | QBE-047 | B | UEA-030 | Exception desk for unresolved selectors or missing permissions | lib/onboarding/*; new-engagement; preflight; client-secrets | extend | UNVERIFIED |
| 84 | QBE-049 | C | UEA-021 | Reuse existing Playwright suites and API GET/HEAD contracts | Playwright; api-contract; prod-guard; money-check; evidence | extend | UNVERIFIED |
| 85 | UEA-022 | C | UEA-021 | Coverage planner | onboarding/pricing-rules; money-check; api-contract; preflight | extend | UNVERIFIED |
| 86 | ECJA-012 | C | UEA-022 | Cross-browser | UEA/APQA + existing Playwright | shared | UNVERIFIED |
| 87 | QBE-050 | C | UEA-022 | Risk-based test selection and coverage manifest | Playwright; api-contract; prod-guard; money-check; evidence | extend | UNVERIFIED |
| 88 | QBE-052 | C | ECJA-012 | Cross-browser matrix and reproducibility checks | Playwright; api-contract; prod-guard; money-check; evidence | extend | UNVERIFIED |
| 89 | UEA-035 | C | UEA-031 | Benchmark corpus | existing fixture and gate scripts; new benchmark | extend | UNVERIFIED |
| 90 | ECJA-002 | B | UEA-035 | Platform qualification | QBE order/onboarding + permission-guard | shared | UNVERIFIED |
| 91 | UEA-036 | C | UEA-035 | Fault injection | existing fixture and gate scripts; new benchmark | extend | UNVERIFIED |
| 92 | APQA-020 | D | APQA-019 | Report integration | report-contract; RIE canonical ledger | shared | UNVERIFIED |
| 93 | ECJA-014 | D | UEA-030 | Review desk | RIE + report-contract/report-evidence | shared | UNVERIFIED |
| 94 | RIE-002 | D | RIE-001 | Canonical report model | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend | UNVERIFIED |
| 95 | RIE-003 | D | RIE-002 | Legacy ingestion | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend | UNVERIFIED |
| 96 | RIE-004 | D | RIE-002 | Case ledger | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend | UNVERIFIED |
| 97 | RIE-005 | D | RIE-002 | Evidence registry | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend | UNVERIFIED |
| 98 | ECJA-013 | C | RIE-005 | Evidence | UEA/APQA + existing Playwright | shared | UNVERIFIED |
| 99 | UEA-034 | C | RIE-005 | Evidence integration | assisted-triage; evidence; adapter implementation unverified | extend | UNVERIFIED |
| 100 | RIE-006 | D | RIE-005 | Redaction | TB059–068; REPORT-TB001–030; report-contract; privacy-guard | extend | UNVERIFIED |
| 101 | RIE-029 | A | RIE-006 | Security QA | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 102 | QBE-054 | C | RIE-006 | Evidence sanitization and finding confidence | Playwright; api-contract; prod-guard; money-check; evidence | extend | UNVERIFIED |
| 103 | RIE-007 | D | RIE-002 | Finding normalization | assisted-triage; findings; REPORT-TB007–016 | extend | UNVERIFIED |
| 104 | RIE-008 | D | RIE-007 | Reproduction | assisted-triage; findings; REPORT-TB007–016 | extend | UNVERIFIED |
| 105 | RIE-009 | D | RIE-007 | Deduplication | assisted-triage; findings; REPORT-TB007–016 | extend | UNVERIFIED |
| 106 | RIE-010 | D | RIE-007 | Severity rubric | assisted-triage; findings; REPORT-TB007–016 | extend | UNVERIFIED |
| 107 | RIE-011 | D | RIE-008 | Confidence rubric | assisted-triage; findings; REPORT-TB007–016 | extend | UNVERIFIED |
| 108 | RIE-012 | D | RIE-010 | Business impact | assisted-triage; findings; REPORT-TB007–016 | extend | UNVERIFIED |
| 109 | RIE-013 | D | RIE-012 | Developer advice | assisted-triage; findings; REPORT-TB007–016 | extend | UNVERIFIED |
| 110 | RIE-014 | D | UEA-019 | Financial details | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend | UNVERIFIED |
| 111 | RIE-015 | D | RIE-004 | Journey visualization | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend | UNVERIFIED |
| 112 | RIE-016 | D | ECJA-012 | Browser matrix | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend | UNVERIFIED |
| 113 | RIE-017 | D | RIE-003 | Performance | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend | UNVERIFIED |
| 114 | RIE-018 | D | RIE-003 | Accessibility | report-evidence; money-check; browser-matrix; REPORT-TB010–016 | extend | UNVERIFIED |
| 115 | RIE-019 | D | RIE-004 | Executive summary | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 116 | RIE-020 | D | RIE-013 | Action plan | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 117 | RIE-021 | D | RIE-002 | Report template | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 118 | ECJA-015 | D | RIE-021 | Report | RIE + report-contract/report-evidence | shared | UNVERIFIED |
| 119 | RIE-022 | D | RIE-005 | Screenshot layout | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 120 | RIE-023 | D | RIE-021 | Localization | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 121 | RIE-024 | D | RIE-023 | Text generation | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 122 | RIE-025 | D | RIE-021 | HTML delivery | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 123 | RIE-026 | D | RIE-021 | PDF rendering | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 124 | RIE-027 | D | RIE-026 | Visual QA | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 125 | RIE-028 | D | RIE-004 | Semantic QA | report-view; report.html; report-pdf; REPORT-TB017–023 | extend | UNVERIFIED |
| 126 | RIE-031 | D | RIE-004 | Approval gate | assisted-triage; client-report; report-contract | extend | UNVERIFIED |
| 127 | QBE-056 | D | RIE-031 | Human approval of findings and screenshot publication | client-report; report-contract; report-evidence; compare-runs | extend | UNVERIFIED |
| 128 | RIE-030 | D | RIE-031 | Review desk | assisted-triage; client-report; report-contract | extend | UNVERIFIED |
| 129 | RIE-032 | D | RIE-031 | Atomic export | assisted-triage; client-report; report-contract | extend | PARTIAL_FIXTURE |
| 130 | QBE-055 | D | RIE-032 | Reuse atomic client-report exporter and SHA-256 receipt | client-report; report-contract; report-evidence; compare-runs | extend | PARTIAL_FIXTURE |
| 131 | RIE-033 | D | RIE-032 | Receipt v2 | assisted-triage; client-report; report-contract | extend | UNVERIFIED |
| 132 | QBE-057 | D | RIE-033 | Private delivery and receipt acknowledgement | client-report; report-contract; report-evidence; compare-runs | extend | PARTIAL_FIXTURE |
| 133 | RIE-034 | D | RIE-005 | Persistent history | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend | UNVERIFIED |
| 134 | RIE-035 | D | RIE-034 | Retest request | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend | UNVERIFIED |
| 135 | RIE-036 | D | RIE-034 | Retest comparison | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend | UNVERIFIED |
| 136 | ECJA-017 | D | RIE-036 | Retest | RIE + report-contract/report-evidence | shared | UNVERIFIED |
| 137 | QBE-058 | D | RIE-036 | Retest workflow with baseline comparison | client-report; report-contract; report-evidence; compare-runs | extend | UNVERIFIED |
| 138 | RIE-037 | D | RIE-036 | Retest report | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend | UNVERIFIED |
| 139 | RIE-038 | D | RIE-033 | Delivery idempotency | report-evidence archiveRun; compare-runs; VERIFIED_RETESTS | extend | PARTIAL_FIXTURE |
| 140 | ECJA-016 | D | RIE-038 | Delivery | RIE + report-contract/report-evidence | shared | UNVERIFIED |
| 141 | RIE-040 | D | RIE-028 | Benchmark | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate | UNVERIFIED |
| 142 | APQA-023 | E | APQA-022 | Real pilot | gate-runner; pilot protocol; service-kpi | extend/real gate | UNVERIFIED |
| 143 | APQA-024 | E | APQA-023 | Economics | gate-runner; pilot protocol; service-kpi | extend/real gate | UNVERIFIED |
| 144 | APQA-025 | E | APQA-024 | Release | gate-runner; pilot protocol; service-kpi | extend/real gate | UNVERIFIED |
| 145 | QBE-059 | E | ECJA-016 | TB-015 actual consenting customer pilot; never fixture-certified | QA_PILOT_PROTOCOL; check-pilot | real gate | UNVERIFIED |
| 146 | ECJA-019 | E | QBE-059 | Pilot | QBE release/pilot gates | shared | UNVERIFIED |
| 147 | ECJA-020 | E | ECJA-019 | Commercial validation | QBE release/pilot gates | shared | UNVERIFIED |
| 148 | ECJA-021 | A | ECJA-020 | Release | QBE release/pilot gates | shared | UNVERIFIED |
| 149 | QBE-066 | E | QBE-005 | Capacity planning, time tracking and unit economics | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend | UNVERIFIED |
| 150 | ECJA-018 | E | QBE-066 | Time accounting | QBE release/pilot gates | shared | UNVERIFIED |
| 151 | QBE-068 | E | ECJA-006 | End-to-end local fake merchant, fake payment and fake inbox scenario | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend | UNVERIFIED |
| 152 | QBE-071 | E | QBE-059 | Measure pilot acquisition, delivery time and paid conversion | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend | UNVERIFIED |
| 153 | QBE-072 | E | QBE-059 | Release gate and operator runbook | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend | UNVERIFIED |
| 154 | RIE-041 | E | RIE-040 | Pilot validation | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate | UNVERIFIED |
| 155 | RIE-042 | E | ECJA-018 | Time economics | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate | UNVERIFIED |
| 156 | RIE-043 | E | RIE-041 | Release | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate | UNVERIFIED |
| 157 | UEA-038 | E | UEA-035 | Operator time study | existing fixture and gate scripts; new benchmark | extend | UNVERIFIED |
| 158 | UEA-039 | E | UEA-038 | Release | existing fixture and gate scripts; new benchmark | extend | UNVERIFIED |
| 159 | QBE-007 | F | QBE-005 | HTTP Archive technology dataset adapter with free-query budget guard | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 160 | QBE-010 | F | UEA-005 | Shopify/WooCommerce/PrestaShop detection with confidence | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 161 | QBE-011 | F | QBE-010 | Country and language inference with unknown state | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 162 | QBE-014 | F | QBE-003 | Separate archive-only analysis from authorized live QA | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 163 | QBE-006 | F | QBE-014 | Common Crawl index import with provenance and terms review | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 164 | QBE-009 | F | QBE-006 | Canonical domain deduplication and redirect normalization | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 165 | QBE-012 | F | QBE-009 | Domain freshness, closed-store and duplicate rejection | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 166 | QBE-013 | F | QBE-006 | Offline benchmark of 1000 domains with 100 manually labelled examples | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 167 | QBE-015 | F | APQA-003 | Permission and robots policy gate for any live automated access | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 168 | QBE-016 | F | APQA-005 | Bounded public-page GET/HEAD adapter with stop on 401/403/429 | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 169 | QBE-017 | F | QBE-016 | Detect broken same-origin links and image failures from permitted pages | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 170 | QBE-018 | F | QBE-016 | Detect layout overflow and public-page accessibility signals | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 171 | QBE-019 | F | RIE-005 | Capture reproducible evidence, redact identifiers and expire stale evidence | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 172 | QBE-020 | F | QBE-019 | False-positive verification and duplicate finding clustering | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 173 | QBE-021 | F | QBE-020 | Lead score based on verified issue, fit, freshness and delivery effort | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 174 | QBE-025 | F | QBE-003 | GDPR data inventory, lawful basis, notices and retention | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 175 | RIE-039 | A | QBE-025 | Retention | REPORT-TB024–030; TB066–068; pilot protocol | extend/real gate | UNVERIFIED |
| 176 | QBE-008 | F | QBE-025 | Opt-in merchant and agency directory import with license checks | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 177 | QBE-022 | F | QBE-025 | Country policy registry with official legal source, date and reviewer | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 178 | QBE-023 | F | QBE-025 | Consent ledger with purpose, channel, recipient and proof | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 179 | QBE-024 | F | QBE-023 | Suppression list and withdrawal propagation | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 180 | QBE-026 | F | QBE-022 | Country/channel eligibility decision with default deny | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 181 | QBE-027 | F | QBE-026 | Manual phone call workflow with national opt-out register checks | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 182 | QBE-028 | F | QBE-026 | No tracking pixels, guessed addresses, scraped personal emails or unsolicited bulk messaging | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 183 | QBE-029 | F | QBE-022 | Legal policy expiry and regression tests | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 184 | QBE-030 | F | QBE-009 | Lead lifecycle and source provenance | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 185 | QBE-031 | F | QBE-002 | Offer templates localized to Greek, English and Italian | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 186 | QBE-032 | F | QBE-026 | Evidence-linked draft only; no automatic sending until eligibility and approval | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 187 | QBE-033 | F | ECJA-003 | Inbound free audit request form and consent capture | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 188 | QBE-034 | F | QBE-023 | Agency referral workflow and permission-based newsletter | No discovery/outreach implementation verified | unverified/new | UNVERIFIED |
| 189 | QBE-060 | F | QBE-036 | Subscription consent, renewal terms and cancellation | client-scheduler; client-portal; notify (paths only) | candidate | UNVERIFIED |
| 190 | QBE-061 | F | QBE-060 | Scheduled regression with approved scope and expiry | client-scheduler; client-portal; notify (paths only) | candidate | UNVERIFIED |
| 191 | QBE-062 | F | RIE-034 | Change detection and baseline versioning | client-scheduler; client-portal; notify (paths only) | candidate | UNVERIFIED |
| 192 | QBE-063 | F | QBE-061 | Alert deduplication and monthly summary | client-scheduler; client-portal; notify (paths only) | candidate | UNVERIFIED |
| 193 | QBE-064 | F | QBE-060 | Payment failure and pause workflow | client-scheduler; client-portal; notify (paths only) | candidate | UNVERIFIED |
| 194 | QBE-065 | F | QBE-026 | Client retention and referral requests only when permitted | client-scheduler; client-portal; notify (paths only) | candidate | UNVERIFIED |
| 195 | QBE-067 | F | UEA-030 | Self-improvement backlog based on recurring manual exceptions | service-kpi; gate-runner; QA_WORKSTATION_TB_059_068 | extend | UNVERIFIED |
| 196 | UEA-026 | F | UEA-012 | Healing detector | No healing implementation verified | unverified/new | UNVERIFIED |
| 197 | UEA-027 | F | UEA-026 | Healing candidate ranking | No healing implementation verified | unverified/new | UNVERIFIED |
| 198 | UEA-028 | F | UEA-027 | Healing validation | No healing implementation verified | unverified/new | UNVERIFIED |
| 199 | UEA-029 | F | UEA-028 | Healing promotion | No healing implementation verified | unverified/new | UNVERIFIED |
| 200 | UEA-033 | F | UEA-031 | Adapter extension SDK | assisted-triage; evidence; adapter implementation unverified | extend | UNVERIFIED |

## Additional source requirements (preserved, alias reconciliation pending)

### design/QA_WORKSTATION_MASTER_TB.md

## 1. Επαληθευμένη αφετηρία
## 2. Σειρά υλοποίησης
### Βήμα 1 — Κανένα εύρημα δεν κλείνει επειδή εξαφανίστηκε από τη λίστα
### Βήμα 2 — Από χειροκίνητα scripts σε αξιόπιστη ιδιωτική εκτέλεση
### Βήμα 3 — Αυτοτελές πακέτο API QA
### Βήμα 4 — Πιλότος με πραγματικό πελάτη, ΤΒ-015
### Βήμα 5 — Προγραμματισμένη λειτουργία πολλών πελατών
### Βήμα 6 — Κάλυψη ανά πακέτο
### Βήμα 7 — Παράδοση, διόρθωση και διαχείριση της υπηρεσίας
### Βήμα 8 — Τελική αποδοχή του Workstation, προτεινόμενο ΤΒ-041
## 3. Τι μπορείς να αφήσεις να τρέχει και πότε χρειάζεται άνθρωπος
## 4. Μετρήσεις που θα εμφανίζει το ολοκληρωμένο προϊόν

### QA-COMPETITIVE-ADVANTAGE-TB.md

## Evidence and gaps
## Market references
## Work packages
## Release gates
## Certification record

### design/QA_REPORT_EXCELLENCE_TB.md

## Αφετηρία και σχέση με τον υπάρχοντα σχεδιασμό
## Διαδρομή εργασίας
| Α · Αξιοπιστία | 001–006 | R-01, TB-060–062 | Αναπαραγωγή μετρήσεων και σωστή απόφαση στα αρνητικά δείγματα |
| Β · Περιεχόμενο | 007–016 | R-02, R-04, R-05, TB-061–064 | Ο πελάτης αναθέτει και ο τεχνικός μπορεί να επαληθεύσει |
| Γ · Σελιδοποίηση | 017–023 | R-03, R-06, TB-063 | Αναγνώσιμα δείγματα σε οθόνη και χαρτί |
| Δ · Παράδοση | 024–030 | R-05–07, TB-066–068 | Ανεξάρτητη βαθμολόγηση και έλεγχος διανομής |
## Α · Αξιοπιστία αποτελεσμάτων
| REPORT-TB | Προδιαγραφή | Δοκιμή αποδοχής |
| 004 · P0 · Απόφαση | Χρησιμοποιείται η κοινή πολιτική TB-060. Απεικονίζονται σύσταση, λόγος, όριο ισχύος και χωριστή ανθρώπινη αποδοχή. | Το ίδιο run σε PDF, dashboard και σύνοψη συμφωνεί. Διαφωνία σταματά την τελική εξαγωγή και εμφανίζει τις αποκλίνουσες τιμές. |
### Πώς γίνεται η καταμέτρηση
## Β · Περιεχόμενο που οδηγεί σε ενέργεια
### REPORT-TB-007 · P0 · Πρώτη σελίδα σε 30 δευτερόλεπτα
### REPORT-TB-008 · P1 · Επίπτωση και κίνδυνος
### REPORT-TB-009 · P1 · Ανάθεση και κόστος αποκατάστασης
### REPORT-TB-010 · P0 · Τεχνική καρτέλα έτοιμη για ticket
### REPORT-TB-011 έως 016 · Ενότητες που ενεργοποιούνται από το πεδίο
## Γ · Οπτικός σχεδιασμός για PDF και εκτύπωση
### REPORT-TB-017 · P1 · Ενιαίο σύστημα σελίδας
### REPORT-TB-018 · P1 · Σύνθεση πρώτης σελίδας
### REPORT-TB-019 · P1 · Σύνθεση δεύτερης σελίδας
### REPORT-TB-020 · P0 · Εικόνα που διαβάζεται
### REPORT-TB-021 έως 023 · Συγκρίσεις και προσβασιμότητα
## Δ · Από την πρώτη παράδοση στον επανέλεγχο
### REPORT-TB-024 · P1 · Ιστορικό και εξέλιξη
### REPORT-TB-025 · P0 · Έγκριση και πλάνο ενεργειών
### REPORT-TB-026 · P0 · Ιδιωτικότητα και πακέτο παράδοσης
### REPORT-TB-027 · P0 · Έλεγχος πριν από την εξαγωγή
### REPORT-TB-028 · P0 · Υποχρεωτική συλλογή δοκιμίων
### REPORT-TB-029 · P1 · Δοκιμή με τρεις ρόλους
### REPORT-TB-030 · P0 · Τι σημαίνει 10/10

### design/QA_WORKSTATION_TB_059_068.md

## Αφετηρία και όρια
## Σειρά εργασίας
## TB‑059 · Ενοποίηση εκδόσεων χωρίς απώλεια λειτουργιών
## TB‑060 · Ενιαίοι κανόνες αποτελέσματος και απόφασης
## TB‑061 · Μία συμφωνία δεδομένων για κάθε πελάτη
## TB‑062 · Dashboard και ενιαία πηγή στοιχείων αναφοράς
## TB‑063 · Πραγματική οπτική σύγκριση
## TB‑064 · Playwright, προσβασιμότητα και πραγματικό περιβάλλον
## TB‑065 · Ενιαίο σημείο χειρισμού PowerShell
## TB‑066 · Σουίτα παλινδρόμησης
## TB‑067 · Γενική δοκιμή από φόρμα μέχρι παράδοση
## TB‑068 · Αξιολόγηση πριν από την πρώτη πιλοτική συνεργασία
### Μετρήσεις προόδου
### Διεπαφή με το σχέδιο αναφοράς

### design/QA_COMMERCIAL_LAUNCH.md

## Offer (proposed, not market validated)
## Release gates in order
## Stop conditions
## Measurement

## Continuous product registry

- CP-001: Integrated CI acceptance — All regression and guarded checkout gates pass. Registry status: pending; integrated status unverified.
- CP-002: Onboarding discovery — Unknown fixture shop yields validated selectors and explicit unknowns. Registry status: pending; integrated status unverified.
- CP-003: Platform adapters — WooCommerce Shopify PrestaShop Magento fixture contracts. Registry status: pending; integrated status unverified.
- CP-004: API contracts — OpenAPI negative and authentication sandbox tests. Registry status: pending; integrated status unverified.
- CP-005: Payment and email — Approved sandbox only; no live writes. Registry status: pending; integrated status unverified.
- CP-006: Accessibility and performance — Measured coverage and repeatable fixtures. Registry status: completed; integrated status unverified.
- CP-007: Client portal — Tenant isolation and approval tests. Registry status: completed; integrated status unverified.
- CP-008: Competitive benchmark — Dated sourced feature matrix and reproducible comparisons. Registry status: completed; integrated status unverified.
- CP-009: Customer pilot — Actual consent and developer reproduction; human gate. Registry status: pending; integrated status unverified.

AI subtasks (not separate commercial deliverables):
- CP-002: Implement discover_selectors(elements): input list of dictionaries with selector string and role string. Return dictionary with keys search, product, cart, checkout, unknown. Each known role maps to a list of distinct nonempty selectors in input order; unknown contains distinct selectors for unrecognized roles. Reject malformed entries with ValueError. Pure Python, synthetic inputs only, no browser or network. Dependencies: none.
- CP-101: Implement normalize_inventory(rows): list of dicts with selector and tag strings; return list of dicts with selector unchanged and tag lowercase, reject nonlist, malformed rows and empty strings with ValueError. Preserve order. Dependencies: CP-002.
- CP-102: Implement infer_role(tag, label): strings only else ValueError. Case insensitive exact labels search, product, cart, checkout map to themselves; all other labels return unknown. Tag must be nonempty. Dependencies: CP-101.
- CP-103: Implement coverage_report(groups): dict with lists for search, product, cart, checkout, unknown. Return dict with missing (ordered known roles with empty lists), ready (all known roles nonempty), unknown_count (length unknown). Reject malformed input with ValueError. Dependencies: CP-102.

Checkpoint: CP-002 and CP-101 isolated-pass; CP-102 failed role check / finish-length; CP-103 depends on CP-102. No integrated PASS inferred.

## Certification evidence retrieved

### certifications/TB-001.md
Blob: fda7537a49ffa9e5fb45a3444eeac450bffa3a46

# TB-001 technical acceptance

PASS for inventory and scoped regression. CI 51273667566 job 158384257973 at b05018d: 142/142 Node, 24/24 Chromium, sandbox harness success. Legacy inventory 87 mapped test files, zero unmapped modules; 28 original gaps addressed with dedicated tests. See TB-001-inventory.json. Static mapping is not exhaustive runtime coverage. No external customer acceptance claimed.


### certifications/TB-016.md
Blob: 038f8afe58edc46cf318483c6218dfe257f57f40

# TB-016 — certified regression scope

2026-12-23 UTC. Tested commit `476129c1d7632c46de7bb050d2ab5118b931258f`.

[CI 51267102663](https://github.com/babis96/QA-Workstation-/actions/runs/51267102663), job 158362754426: completed success; 8 passed (2.4s).

HTTP persistence and rejection boundaries; Chromium guided record POST 201, screenshot upload, reload and private PDF generation; screenshot integrity; append-only persistence; tenant/order/run isolation; invalid input rejection; Git worktree rejection; tampered metadata rejection.

Nonblocking ERR_ABORTED during navigation observed. PDF signature and size checked; rendered report text checked, not independent visual PDF review. No production client certification implied. No main, CP-102 or deployment changes.


### certifications/TB-017.md
Blob: 5899e53f523918d66f5618c9442c338119649a32

# TB-017 — Developer handoff certification

Tested commit `d5f913ddfbb6156971dbc1a1b03ced39061e5cef`. [CI 51267576021](https://github.com/babis96/QA-Workstation-/actions/runs/51267576021), job 158364341369: success, 11 passed (2.9s).

Verified deterministic IDs, duplicate prevention, conflicting duplicate rejection, configured secret and token redaction, CSV formula safety, foreign scope/evidence rejection, actual Chromium JSON/CSV/Markdown downloads and order isolation, rejection of non-browser same-origin-header-free request. Prior eight exploratory tests also passed.

Scope: failed exploratory observations only; local drafts, no external publishing. Evidence hashes only, raw media private. Redaction is not universal; human review required. No real customer certification. Existing nonblocking ERR_ABORTED navigation message and Node action deprecation warning observed.


### certifications/TB-018.md
Blob: 16be05fe3c07f11bd6ebd6e6da7818340ab29707

# TB-018 — Retest certification

Tested commit `074e2e5135af8ad1aa5aa5272b479b138bfbb99f`. CI [51268088691](https://github.com/babis96/QA-Workstation-/actions/runs/51268088691), job 158366008277: success, 15 passed (3.1s).

Four retest tests verified conservative state classification, browser separation, immutable scoped revisions, baseline capture from synthetic Playwright JSON, private report rendering and PDF signature/size, interactive Chromium comparison/filtering and foreign order rejection. Prior 11 tests passed.

Scope limitations: synthetic fixtures, no real customer certification, no independent visual PDF review. Runner ingestion requires scoped checkout annotations and configured private roots; baseline selection is explicit. No schedule or external publishing. Nonblocking navigation abort and Node action deprecation warning observed.


### certifications/TB-019.md
Blob: 2d5d394c4e01cc787112f1fc3f3f9e639217d09d

# TB-019 — Monitoring design certification

Tested commit `36f55d26275e4f6f052a7894fb302a5c21869a55`. [CI 51268586793](https://github.com/babis96/QA-Workstation-/actions/runs/51268586793), job 158367661165, success: 18 passed (2.8s).

Three new tests exercise actual SQLite storage, opt-in, explicit approval, due time, loopback-only target, zero-cost admission, quota exhaustion, duplicate slot rejection after reopening, overlapping admissions on separate connections and emergency stop. Existing 15 regression tests passed.

Scope: simulation only; no test execution, active schedule, external request or customer monitoring. Approval supplied by trusted caller, not authenticated UI; interval validated but no recurring timer or persisted schedule created. Overlap test uses two connections in one process, not independent processes. Reservations consume simulated quota in the supplied store; use a disposable private store for simulation. Node SQLite experimental warning and existing navigation abort observed. Rollback: revert monitoring module and tests; no schema migration introduced by TB-019. No main, CP-102 or paid services.


### certifications/TB-020.md
Blob: a3742626684694c5d627c5894ae7daf2fa58b0e6

# TB-020 Commercial benchmark — synthetic fixture PASS

Tested commit: 164436f0c15ff4ac00171810f768a6e7c6f1ffe8

CI: https://github.com/babis96/QA-Workstation-/actions/runs/51269252708 (job 158369954293)

20 regression tests passed in 49.7 seconds. Across 48 fixtures: TP 24, TN 24, FP 0, FN 0; precision 100%, recall 100%, false positive rate 0%, executed fixture coverage 100%. Automated benchmark elapsed 45.592372206 seconds combined, excluding setup. Operator minutes unmeasured; real customer pilot OPEN. Eight categories: finance, localization, accessibility, visual, TTFB, LCP, CLS, local cart interaction. Three samples per performance fixture. Thresholds are synthetic test thresholds, not field performance standards. Repeated synthetic fault patterns, randomized ordering, no independent holdout; no commercial accuracy or human time-saving claim. CLS values are as reported by the existing auditor; session-window correctness not independently validated. Functional scope is local interaction, not complete checkout. No external customer execution or schedules. Full commercial certification remains conditional on operator timing and pilot.

## Raw CI evidence

```text
2026-12-23T06:48:06.7903739Z TB020_LAB {"id":"2b41fdb2-0420-43b4-9ea1-680f28645c84","runs":[{"lcp":668,"cls":0,"ttfb":656},{"lcp":668,"cls":0,"ttfb":656.5},{"lcp":680,"cls":0,"ttfb":656.5}],"medians":{"lcp":668,"cls":0,"ttfb":656.5}}
2026-12-23T06:48:10.1290549Z TB020_LAB {"id":"82d9e053-e211-4f11-86f6-cd0df2db9aaa","runs":[{"lcp":28,"cls":0,"ttfb":6.5},{"lcp":24,"cls":0,"ttfb":5.30000000000291},{"lcp":20,"cls":0,"ttfb":5.69999999999709}],"medians":{"lcp":24,"cls":0,"ttfb":5.69999999999709}}
2026-12-23T06:48:13.7378582Z TB020_LAB {"id":"0dbbc687-64ef-4344-838d-bb1cc0f3c6e5","runs":[{"lcp":20,"cls":0.5665376220703124,"ttfb":8.39999999999418},{"lcp":20,"cls":0.5665376220703124,"ttfb":5.30000000000291},{"lcp":20,"cls":0.5665376220703124,"ttfb":5.5}],"medians":{"lcp":20,"cls":0.5665376220703124,"ttfb":5.5}}
2026-12-23T06:48:19.4943483Z TB020_LAB {"id":"c07b70ac-5b18-4c57-b72a-2161de32feb1","runs":[{"lcp":668,"cls":0,"ttfb":654.3999999999942},{"lcp":668,"cls":0,"ttfb":657.9000000000087},{"lcp":676,"cls":0,"ttfb":656.5999999999913}],"medians":{"lcp":668,"cls":0,"ttfb":656.5999999999913}}
2026-12-23T06:48:22.6988603Z TB020_LAB {"id":"fea3002b-5391-4567-969a-679fce386d5d","runs":[{"lcp":28,"cls":0,"ttfb":5.5},{"lcp":20,"cls":0,"ttfb":5.5},{"lcp":20,"cls":0,"ttfb":6.5}],"medians":{"lcp":20,"cls":0,"ttfb":5.5}}
2026-12-23T06:48:25.8007288Z TB020_LAB {"id":"1bb885c6-cbb4-47c5-941f-76ad6efa40df","runs":[{"lcp":668,"cls":0,"ttfb":5.599999999991269},{"lcp":684,"cls":0,"ttfb":13.900000000008731},{"lcp":668,"cls":0,"ttfb":6.19999999999709}],"medians":{"lcp":668,"cls":0,"ttfb":6.19999999999709}}
2026-12-23T06:48:28.9500750Z TB020_LAB {"id":"80b4ff41-6987-4d02-af6c-00b8fad5fc2f","runs":[{"lcp":20,"cls":0,"ttfb":5.5},{"lcp":20,"cls":0,"ttfb":5.2000000000116415},{"lcp":20,"cls":0,"ttfb":5.899999999994179}],"medians":{"lcp":20,"cls":0,"ttfb":5.5}}
2026-12-23T06:48:32.1397041Z TB020_LAB {"id":"e8ac85ae-11e0-408f-92cf-e64b6010f53b","runs":[{"lcp":668,"cls":0,"ttfb":5.100000000005821},{"lcp":668,"cls":0,"ttfb":5.69999999999709},{"lcp":668,"cls":0,"ttfb":5.30000000000291}],"medians":{"lcp":668,"cls":0,"ttfb":5.30000000000291}}
2026-12-23T06:48:35.2201665Z TB020_LAB {"id":"82ecd16c-6775-4eca-a744-964b90844421","runs":[{"lcp":20,"cls":0,"ttfb":5.19999999999709},{"lcp":16,"cls":0,"ttfb":5.10000000000582

### certifications/TB-021.md
Blob: bdd421731e0eaa4ad77cf8e1a04cc2b4ba15774a

# TB-021 unified release certification — regression PASS; acceptance audit OPEN
Candidate 065d812f0af9606e94d2c432d9a4591028652a77. Unified CI 51269844412, job 158371746786. Job completed successfully; final logs retrieved. Prior evidence is not same-commit certification.

| TB | Scope | Prior evidence | Remaining gate |
|---|---|---|---|
| 001 | Inventory | QA-COMPETITIVE-ADVANTAGE-EVIDENCE.md | Complete file/test traceability |
| 002 | Coverage | scripts/check-competitive-coverage.test.mjs | Unified results |
| 003 | Discovery | evidence/competitive-discovery-ci-51243753940.md | Unified results |
| 004 | Adapters | evidence/competitive-adapters-full-ci-51245228714.md | Unified results |
| 005 | Planner | evidence/competitive-planner-ci-51245411448.md | Unified results |
| 006 | Journeys | evidence/competitive-journeys-ci-51245602855.md | Verify all journey acceptance cases |
| 007 | Finance | CI 51248646705 | Unified results |
| 008 | Payment | CI 51248646705 | Unified results |
| 009 | Triage | CI 51249873342 | Unified results |
| 010 | Selectors | CI 51250342827 | Unified results |
| 011 | Evidence | CI 51251057878 | Unified results |
| 012 | Accessibility | CI 51259805877 | Unified results; manual review |
| 013 | Performance | CI 51260939074 | Unified results; lab only |
| 014 | Visual | CI 51262308475 | Unified results; emulation only |
| 015 | Localization | CI 51263377676 | Unified results; translation manual |
| 016 | Exploratory | certifications/TB-016.md | Unified results |
| 017 | Handoff | certifications/TB-017.md | Unified results |
| 018 | Retest | certifications/TB-018.md | Unified results |
| 019 | Monitoring | certifications/TB-019.md | Unified results; no schedule |
| 020 | Benchmark | certifications/TB-020.md | Unified results; operator time and pilot open |

Prior CI references from QA-COMPETITIVE-ADVANTAGE-TB.md and repository evidence inventory; individual early evidence contents not yet revalidated. No commercial release approval. No customer data, external execution or schedules.

## Unified results
100/100 Node tests, 20/20 exploratory tests, clean sandbox 16/16. Faulty sandbox 8 expected detections and 8 passes; overlap 1 expected detection and 15 passes. Harness asserts exact failure identities and reasons; all three modes passed their acceptance checks. Benchmark 48/48, TP24 TN24 FP0 FN0, elapsed 45.255951929 s. No unexpected failures at suite level. No repair required. Prior matrix remaining gates still apply where individual acceptance mapping is incomplete; full commercial release remains open. Tested commit is 065d812, not this documentation commit.

```text
2026-12-23T06:52:36.5064629Z # tests 100
2026-12-23T06:52:36.5065655Z # pass 100
2026-12-23T06:52:36.5065997Z # fail 0
2026-12-23T06:52:36.5066747Z # skipped 0
2026-12-23T06:52:39.8108236Z   16 passed (2.6s)
2026-12-23T06:52:45.2218528Z   8 failed
2026-12-23T06:52:45.2229838Z   8 passed (4.9s)
2026-12-23T06:52:48.5989351Z   1 failed
2026-12-23T06:52:48.5990974Z   15 passed (2.8s)
2026-12-23T06:52:48.6124623Z PASS · API catalog continuity, schema/value, payment approvals/declines/cancellation/idempotency and CRM receipt fault detection
2026-12-23T06:53:36.0347663Z TB020_EXPANDED {"tp":12,"tn":12,"fp":0,"fn":0,"coverage":1,"precision":1,"recall":1,"elapsedMs":45095.284126,"operatorMinutes":null,"scope":"button name, background pixels, TTFB, LCP, CLS, local add-to-cart interaction"}
2026-12-23T06:53:36.2807944Z TB020_BENCHMARK {"fixtureCount":24,"tp":1

### certifications/TB-022.md
Blob: ad5065351a2a5592bcc1c3f698e081bb06d4bfb7

# TB-022 — partial synthetic certification
Tested commit a3a9873cd1e19a049b9a7b0977132d8191a98248; CI 51270681864, job 158374467337, completed success.
103/103 Node contracts, 21/21 exploratory Playwright, healthy sandbox 16/16; injected sandbox modes passed expected failure checks.
Chromium onboarding draft persists and rejects foreign import: PASS (615ms).
Scope: local operator dashboard, existing client, private append-only draft storage, reload, tenant isolation and foreign import rejection. No external execution authorized.
OPEN: structured requirements at f467ac2 not yet certified; guarded automatic discovery integration, operator review, explicit authorization and expiry checks before execution, full commercial acceptance. No schedules or publication.

## Structured requirements follow-up
CI 51271104777, job 158375873838, commit f467ac2a6f88d1f02fce38f721f2ad3684b8dda4: completed success; 109/109 Node and 21/21 Playwright. Structured input validation and review-only plan contracts passed. Guarded discovery and dashboard integration remain pending final CI.

## Guarded discovery and dashboard integration
CI 51271298808 (be897a5), job 158376518931: success, 109/109 Node, 22/22 Playwright; redirect foreign hits zero, exhausted budget blocks requests. CI 51271538539 (9f2ac5f), job 158377260813: success, 109/109 Node, 22/22 Playwright; dashboard local discovery and reload of persisted plan passed. Sandbox harness passed both runs. Local fixture scope only; no external execution approval. Subsequent hardening 7579baa awaiting full CI; commercial acceptance and permission review remain open.

## Hardening regression
CI 51271810389, job 158378147342, commit 7579baa: completed success, 109/109 Node, 22/22 Playwright, sandbox harness PASS. Local guarded discovery and dashboard persistence regression certified. External authorization, permission review and commercial acceptance remain open.

## Operator review regression
CI 51272917505, job 158381790714, commit 9ccbf76: success, 114/114 Node, 24/24 Chromium, sandbox harness PASS. Expiry and review core tests passed. Dashboard onboarding E2E passed; explicit review persistence assertions require source readback before final acceptance. External execution remains blocked.

Source readback of tests/competitive-exploratory-onboarding.spec.mjs confirms review save, executionAuthorized false, draft ID binding, reload retrieval, and foreign review rejection assertions. CI 51272917505 passed that test. Local operator-review acceptance PASS; external execution and real customer authorization remain out of scope.

## Final local technical certification
PASS for local draft import, guarded fixture discovery, operator review persistence and foreign-scope rejection, permission expiry and execution-blocked contracts. Unified CI 51273667566 job 158384257973 at b05018d: 142/142 Node and 24/24 Chromium, sandbox harness PASS. External customer authorization, production execution and commercial pilot remain outside certification.


### certifications/TB-023.md
Blob: a0cf25b76064be5f088b0eea8bf253061d2406f9

# TB-023 — Local Exception Desk technical acceptance

PASS within local synthetic scope. Tested commit 7d370b1bd700c1a81db9b45e2dd8c63db11162a3. Unified CI 51366202510: 144/144 Node, 24/24 Chromium, sandbox harness PASS. Companion CI 51366202471: 24/24 Chromium.

Regression: deduplicated blocking exceptions, missing-oracle and ambiguous-selector never auto-approved, stale revision rejection, private persistence, foreign tenant/order rejection. Chromium onboarding test exercises exception queue, decision submission, reload and foreign draft rejection. Source assertions read back from repository.

Decisions record declared operator label, timestamp and draft revision; operator identity is not authenticated. Decisions remain blocking and do not authorize execution. Ambiguous selector is covered by synthetic contract, not live selector resolution. External customer acceptance and production authorization remain outside scope. No commercial readiness claim.



## Remaining reconciliation

Audit all remaining branches and CI logs; map competitive/legacy/report/CP IDs to canonical implementation owners while retaining distinct acceptance criteria. Verify all 121 assertions and the exact integrated commit. This baseline is not an exhaustive audit; no source is deleted or replaced.

## Reconciliation tranche 1 — live GitHub CI verification (2026-12-24)

Compared integration/qa-unified-20261222 against design/qa-competitive-advantage: diverged, competitive ahead 344 / behind 80, 167 changed files; integration base a93e10f9fb6cc7de15c367dc1a19120f0a1d40fa, merge base dead6dbab373bf4fe183007859336e487559aacb. No integrated PASS inferred.

| Acceptance ID (competitive namespace) | Tested commit | Verified completed successful run | Scope / remaining gate |
|---|---|---|---|
| TB-016 | 476129c1d7632c46de7bb050d2ab5118b931258f | 51267102663 | Exploratory persistence and Chromium; visual PDF review open |
| TB-017 | d5f913ddfbb6156971dbc1a1b03ced39061e5cef | 51267576021 | Handoff drafts; human redaction review |
| TB-018 | 074e2e5135af8ad1aa5aa5272b479b138bfbb99f | 51268088691 | Synthetic retest; visual PDF and real pilot open |
| TB-019 | 36f55d26275e4f6f052a7894fb302a5c21869a55 | 51268586793 | Monitoring simulation only; no active scheduler |
| TB-020 | 164436f0c15ff4ac00171810f768a6e7c6f1ffe8 | 51269252708 | Synthetic benchmark; operator time and holdout open |
| TB-021 | 065d812f0af9606e94d2c432d9a4591028652a77 | 51269844412 | Unified synthetic regression PASS; acceptance audit open; parallel run 51269844389 cancelled |
| TB-022 | a3a9873cd1e19a049b9a7b0977132d8191a98248 | 51270681864 | Partial synthetic certification; parallel run 51270681735 cancelled |

Run metadata retrieved by tested commit and push event; test counts and limitations are from existing certification documents, not freshly executed tests. All seven are branch-scoped evidence only. Preserve legacy TB namespace separately from competitive TB IDs. Do not equate competitive TB-015 localization with legacy TB-015 real customer pilot.

Next audit task: retrieve TB-023 and TB-024 certification and exact CI runs, then map competitive changes against the integration base, retaining acceptance aliases; no new feature implementation before this reconciliation.

## Reconciliation tranche 2 — TB-023/024 and file inventory

TB-023: tested 7d370b1bd700c1a81db9b45e2dd8c63db11162a3, both runs 51366202471 and 51366202510 completed success; certification records 144/144 Node, 24/24 Chromium, sandbox PASS. Local synthetic exception desk only; operator identity not authenticated and decisions do not authorize execution.

TB-024: certification file absent (404). Retrieved actual job logs for runs 51372450335 (job 158720617413), 51372708967 (158721501863), 51372709105 (158721702108). Each job completed success and logs contain 20 distinct passing TB024 fixture order tests numbered 1–20. Mark fixture-order suite PASS, full end-to-end commercial acceptance OPEN; exact tested SHA not established in this tranche. Do not equate fixture tests with paid orders or full intake-to-delivery proof.

### Changed-file inventory — provisional routing, not semantic verification

#### CI gates (3)
- `.github/workflows/competitive-dashboard-regression.yml`
- `.github/workflows/tb016-exploratory.yml`
- `.github/workflows/tb021-unified.yml`

#### Shared integration / review (31)
- `QA-COMPETITIVE-ADVANTAGE-EVIDENCE.md`
- `QA-COMPETITIVE-ADVANTAGE-TB.md`
- `dashboard.mjs`
- `dashboard.template.html`
- `dashboard/index.html`
- `dashboard/server.mjs`
- `design/QA_COMMERCIAL_READINESS_TB021_028.md`
- `lib/competitive-exploratory-form.mjs`
- `lib/competitive-exploratory-store.mjs`
- `lib/competitive-exploratory.mjs`
- `lib/qbe-execution-gateway.mjs`
- `lib/qbe-order-fixture.cjs`
- `lib/qbe-store.cjs`
- `scripts/check-competitive-cls.test.mjs`
- `scripts/check-competitive-dashboard-browser.test.mjs`
- `scripts/check-competitive-dashboard.test.mjs`
- `scripts/check-competitive-inventory.test.mjs`
- `scripts/check-competitive-legacy-business.test.mjs`
- `scripts/check-competitive-legacy-contracts.test.mjs`
- `scripts/check-competitive-legacy-final.test.mjs`
- `scripts/check-competitive-legacy-inventory.test.mjs`
- `scripts/check-competitive-legacy-isolation.test.mjs`
- `scripts/check-competitive-legacy-quality.test.mjs`
- `scripts/competitive-financial-runner.mjs`
- `tests/competitive-exploratory-api.spec.mjs`
- `tests/competitive-exploratory-benchmark-expanded.spec.mjs`
- `tests/competitive-exploratory-benchmark.spec.mjs`
- `tests/competitive-exploratory-browser.spec.mjs`
- `tests/competitive-exploratory-form.spec.mjs`
- `tests/competitive-exploratory-purchase-pairs.spec.mjs`
- `tests/competitive-exploratory-store.spec.mjs`

#### Acceptance evidence (10)
- `certifications/TB-001-inventory.json`
- `certifications/TB-001.md`
- `certifications/TB-016.md`
- `certifications/TB-017.md`
- `certifications/TB-018.md`
- `certifications/TB-019.md`
- `certifications/TB-020.md`
- `certifications/TB-021.md`
- `certifications/TB-022.md`
- `certifications/TB-023.md`

#### CI evidence (70)
- `evidence/competitive-adapters-ci-51244289875.md`
- `evidence/competitive-adapters-full-ci-51245228714.md`
- `evidence/competitive-browse-ci-51245803716.md`
- `evidence/competitive-ci-51247359507.md`
- `evidence/competitive-ci-51247460993.md`
- `evidence/competitive-ci-51247804900.md`
- `evidence/competitive-ci-51247895487.md`
- `evidence/competitive-ci-51248038752.md`
- `evidence/competitive-ci-51248190808.md`
- `evidence/competitive-ci-51248395686.md`
- `evidence/competitive-ci-51248646705.md`
- `evidence/competitive-ci-51248924918.md`
- `evidence/competitive-ci-51249081101.md`
- `evidence/competitive-ci-51249184068.md`
- `evidence/competitive-ci-51249873342.md`
- `evidence/competitive-ci-51250166256.md`
- `evidence/competitive-ci-51250342827.md`
- `evidence/competitive-ci-51250634319.md`
- `evidence/competitive-ci-51250731705.md`
- `evidence/competitive-ci-51250855272.md`
- `evidence/competitive-ci-51250963877.md`
- `evidence/competitive-ci-51251057878.md`
- `evidence/competitive-ci-51251307277.md`
- `evidence/competitive-ci-51251528407.md`
- `evidence/competitive-ci-51251660326.md`
- `evidence/competitive-ci-51251682776.md`
- `evidence/competitive-ci-51251690124.md`
- `evidence/competitive-ci-51251852637.md`
- `evidence/competitive-ci-51251858820.md`
- `evidence/competitive-ci-51259805877.md`
- `evidence/competitive-ci-51259996214.md`
- `evidence/competitive-ci-51260180707.md`
- `evidence/competitive-ci-51260186469.md`
- `evidence/competitive-ci-51260389297.md`
- `evidence/competitive-ci-51260396156.md`
- `evidence/competitive-ci-51260404403.md`
- `evidence/competitive-ci-51260430776.md`
- `evidence/competitive-ci-51260575540.md`
- `evidence/competitive-ci-51260780467.md`
- `evidence/competitive-ci-51260785847.md`
- `evidence/competitive-ci-51260901238.md`
- `evidence/competitive-ci-51260908386.md`
- `evidence/competitive-ci-51260913684.md`
- `evidence/competitive-ci-51260939074.md`
- `evidence/competitive-ci-51261449653.md`
- `evidence/competitive-ci-51261597006.md`
- `evidence/competitive-ci-51261605200.md`
- `evidence/competitive-ci-51261618129.md`
- `evidence/competitive-ci-51261627114.md`
- `evidence/competitive-ci-51261785264.md`
- `evidence/competitive-ci-51262108078.md`
- `evidence/competitive-ci-51262308475.md`
- `evidence/competitive-ci-51262952041.md`
- `evidence/competitive-ci-51263089624.md`
- `evidence/competitive-ci-51263377676.md`
- `evidence/competitive-dashboard-ci-51243289112.md`
- `evidence/competitive-dashboard-ci-51243504806.md`
- `evidence/competitive-discovery-ci-51243753940.md`
- `evidence/competitive-export-ci-51247119721.md`
- `evidence/competitive-export-failure-51247038649.md`
- `evidence/competitive-finance-ci-51246364804.md`
- `evidence/competitive-finance-ci-51246485039.md`
- `evidence/competitive-finance-ci-51246572455.md`
- `evidence/competitive-functional-browse-ci-51246015368.md`
- `evidence/competitive-journeys-ci-51245602855.md`
- `evidence/competitive-multipage-ci-51244056261.md`
- `evidence/competitive-planner-ci-51245411448.md`
- `evidence/competitive-regression-ci-51246160121.md`
- `evidence/competitive-regression-ci-51246262270.md`
- `evidence/competitive-report-ci-51246780429.md`

#### Quality / ECJA (8)
- `lib/competitive-accessibility.mjs`
- `lib/competitive-localization.mjs`
- `lib/competitive-performance.mjs`
- `lib/competitive-visual.mjs`
- `scripts/check-competitive-accessibility.test.mjs`
- `scripts/check-competitive-localization.test.mjs`
- `scripts/check-competitive-performance.test.mjs`
- `scripts/check-competitive-visual.test.mjs`

#### Onboarding / UEA (20)
- `lib/competitive-adapters.mjs`
- `lib/competitive-discovery.mjs`
- `lib/competitive-exception-desk.mjs`
- `lib/competitive-onboarding-discovery.mjs`
- `lib/competitive-onboarding-review.mjs`
- `lib/competitive-onboarding-store.mjs`
- `lib/competitive-onboarding.mjs`
- `lib/competitive-selectors.mjs`
- `lib/onboarding/permission-guard.mjs`
- `scripts/check-competitive-discovery-live.test.mjs`
- `scripts/check-competitive-discovery.test.mjs`
- `scripts/check-competitive-exception-desk.test.mjs`
- `scripts/check-competitive-legacy-onboarding.test.mjs`
- `scripts/check-competitive-onboarding-expiry.test.mjs`
- `scripts/check-competitive-onboarding-review.test.mjs`
- `scripts/check-competitive-onboarding.test.mjs`
- `scripts/check-competitive-selectors.test.mjs`
- `scripts/discover-site.mjs`
- `tests/competitive-exploratory-onboarding-discovery.spec.mjs`
- `tests/competitive-exploratory-onboarding.spec.mjs`

#### Execution / ECJA / APQA (8)
- `lib/competitive-coverage.mjs`
- `lib/competitive-finance.mjs`
- `lib/competitive-journeys.mjs`
- `scripts/check-competitive-coverage.test.mjs`
- `scripts/check-sandbox.mjs`
- `tests/competitive-exploratory-orders.spec.mjs`
- `tests/qbe-payment-plan.test.mjs`
- `tests/sandbox.spec.ts`

#### Reporting / RIE (15)
- `lib/competitive-evidence.mjs`
- `lib/competitive-exploratory-evidence.mjs`
- `lib/competitive-handoff.mjs`
- `lib/competitive-retest.mjs`
- `lib/competitive-triage.mjs`
- `scripts/check-competitive-evidence.test.mjs`
- `scripts/check-competitive-triage-holdout.test.mjs`
- `scripts/check-competitive-triage.test.mjs`
- `scripts/client-report.mjs`
- `tests/competitive-exploratory-evidence.spec.mjs`
- `tests/competitive-exploratory-handoff.spec.mjs`
- `tests/competitive-exploratory-retest-browser.spec.mjs`
- `tests/competitive-exploratory-retest-dashboard.spec.mjs`
- `tests/competitive-exploratory-retest.spec.mjs`
- `triage.mjs`

#### Monitoring / QBE (2)
- `lib/competitive-monitoring.mjs`
- `tests/competitive-exploratory-monitoring.spec.mjs`

Next: inspect actual source and tests in each group against canonical acceptance IDs; no duplicate implementation until semantic review. Preserve all original criteria. Integrated statuses remain unverified.


## PRODUCT-INTEGRATION-001 — 2026-12-25

- Isolated branch: `integration/product-integration-001`.
- Selected baseline: `c4c88382943fa348317e465a4f198e2d6df827ed`; historical CI 51372708967 and 51372709105 succeeded.
- Compared integration baseline `a93e10f9fb6cc7de15c367dc1a19120f0a1d40fa`: competitive ahead 344/behind 80; launch ahead 41/behind 334. No blind merge.
- package.json identical across three pinned baselines.
- `b3d33d57ba5f21ff26c573b7af08dd3110906032` enables TB-021 regression on isolated branch. New CI pending verification.
- Selective integration, compatibility fixes, full regression and 20-order certification remain OPEN. No integrated PASS claimed.
- Main, Canva renderer and CP-102 excluded.

### Integration increment 002
- `e9df450b`: ported commercial synthetic intake regression; report grammar assertions intentionally excluded from this increment.
- `091f471`: wired intake regression into TB-021 CI.
- new-engagement identical; guarded smoke runner retained; preflight and pilot-run differ and require compatibility verification.
- Observed CI snapshot: [{"id":51851934486,"status":"queued","conclusion":null,"sha":"091f4713850a3b9da631dd5ad2634aa51951ded3"},{"id":51851930251,"status":"queued","conclusion":null,"sha":"e9df450b2389cf21ea5ecc95e1748efec7612410"},{"id":51851828812,"status":"in_progress","conclusion":null,"sha":"b3d33d57ba5f21ff26c573b7af08dd3110906032"}]
- No new integrated PASS claimed; functional reconciliation remains open.

### Integration increment 003
- Full source comparison of preflight and pilot-run against launch: retain mandatory reservation, strict redirect/access denial, fixture restriction and browser egress blocker. No launch-only functional lines beyond weaker direct HTTP behavior.
- `2d39c31`: adapted intake regression to require offline acceptance and deny online preflight without reservation policy. Positive reserved online path still needs verification.
- CI 51851934486 observed running at competitive contracts step; no terminal logs or PASS yet.
- Browser pilot egress guard remains an explicit release blocker.

### Integration increment 004
- CI 51851934486: 144/144 unit PASS, zero skipped; commercial intake failed on mandatory reservation policy as confirmed by job 160306601702 logs.
- `433c209`: positive reserved loopback HEAD, zero network hits on denied admission, exhausted budget regression using temporary SQLite.
- Inspected qbe-execution-gateway and qbe-reserved-runner: existing same-origin GET/HEAD guard, WebSocket denial, redirect denial, budgets and stop checks; browser routing is not OS-level isolation. Pilot remains blocked; no unsafe bypass.
- CI snapshot: [{"id":51852157914,"status":"queued","conclusion":null,"sha":"433c20969181b9dba8ada135c44ab754f16d08b8"},{"id":51852038573,"status":"in_progress","conclusion":null,"sha":"2d39c31bce494589922b88b666a66dfecc4a4233"},{"id":51851934486,"status":"completed","conclusion":"failure","sha":"091f4713850a3b9da631dd5ad2634aa51951ded3"}]
- Positive regression and browser pilot certification remain pending.

### Integration increment 005
- CI 51852038573, 51852157914, 51852242342 completed successfully. Latest logs: 147 unit PASS, 0 fail; reserved HEAD accepted and exhausted/unreserved denied; browser suites 16, 8, 15, 44 passed.
- `98bbf31`: real Chromium two-loopback-origin and redirect escape regression, service workers blocked, forbidden server hit count asserted zero. New CI pending.
- Browser routing remains defense in depth, not OS-level isolation. External pilot remains blocked. No 20-order or external release certification claimed.

### Integration increment 006 — TB024 verified
- CI 51852242342 at 5dcae1077e3fb50cb3552cb656b263382eeee965: inspected individual job log lines for TB024 fixture orders 1–20; all twenty distinct cases marked passed. TB024 synthetic fixture acceptance PASS at this exact checkpoint.
- Scope: local API fault/retest fixtures, offline PDF, SHA-256 receipt, tenant isolation, approval, delivery record and budget denial. Not real customer orders or full live storefront validation.
- CI 51852908202 at 98bbf31 observed in progress, six setup steps successful; new Chromium egress test not yet certified. External execution remains blocked.

### Integration increment 007
- CI 51852908202 job 160309709646 success: actual Chromium egress test passed, 148/148 unit PASS, all 20 TB024 orders individually passed at 98bbf31.
- APQA-002/003, ECJA-004/005 partial hardening: `3462023` prevents online preflight when local validation errors or non-fixture warnings exist; `853d631` regression asserts zero HTTP hits with missing consent even under valid reservation. New CI pending; no full requirement closure claimed.
- External execution remains blocked; OS isolation and actual customer pilot not certified.

### Integration increment 008
- CI 51853403344 and 51853408210 observed running; consent hardening not yet certified.
- `7acbeec`: offline case binding in existing competitive-adapters.mjs for five adapters; candidates require review, missing capabilities blocked, no execution authority.
- `cd6e475`: five regression cases each with 121 synthetic binding records, duplicate rejection and no authorization. These are synthetic records, not the normative ECJA 121-case catalog; actual catalog retrieval and mapping remain OPEN. CI pending.

### Integration increment 009
- Retrieved pinned normative ECJA catalogue from design/qa-business-engine 51c1a7f; exact first catalogue table sequence T001–T121 imported in 4a17cfe.
- 0443ff4: offline plan for all 121 IDs, 21 provisional adapter capability mappings, coverage ledger with all cases blocked until case runner certification. No runner assigned or authorized; actual per-case positive/negative fixture binding remains OPEN.
- d555f85: regression checks 121 exact IDs, blocked coverage and candidate not authorization. CI pending. Prior consent/adapter CI observed in progress, no new PASS claimed.

### Integration increment 010
- CI 51853403344 and 51853408210 success (148 unit pass each); 51853525822 success (153 unit pass, zero failures). Catalog CI still running at retrieval.
- 1018252 preserves six exact ordered ECJA specification tables (726 rows, 121 unique IDs) from pinned design.
- Added ECJA-T118 actual Chromium gateway fixture: GET positive control, POST denied, server observes zero POST. Pending CI; no case certification or external execution authority granted. Other case runner mappings remain open.

### Integration increment 011
- Latest completed CI 51853525822: 153 pass, zero fail; 51853837074 and catalog CI still running at retrieval.
- aa953f2 adds positive/negative policy controls for T112, T113, T117, T119, T120 and ledger zero-false-coverage assertion. These are partial controls, not end-to-end case certification. T118 browser fixture pending CI. T114–116 and T121 full fixtures remain open; T119 redaction and T120 actual mixed-evidence export rejection still required.

### Integration increment 012
- CI 51853732974 and 51853717653 completed success, 153 pass / zero fail each. Newer security CI still running at retrieval.
- 5c9fba3 adds three real Chromium loopback HTTP stop fixtures for T115/T116, positive healthy GET and negative 429/401/403, zero subsequent server hits including retry attempts. CI pending. Host-wide stop and BLOCKED classification remain unverified; browser-context stop only.
- Existing client scheduler has reservation admission but no durable queued cancellation interface in inspected implementation. T121, DNS isolation, secret redaction and mixed-evidence export remain open. No full ECJA case certification claimed.

### Integration increment 013
- CI 51853837074 completed success, 155 pass zero fail; actual T118 Chromium POST regression passed. HTTP stop and security CI still running at retrieval.
- 424dc7a adds durable cancelRecurring and recurringState to existing SQLite recurring queue; BEGIN IMMEDIATE serializes cancellation against existing claimRecurring; cancellation only before current due claim; suspension cannot overwrite cancelled state. Existing scheduler due/claim filters already exclude cancelled jobs. No schema change.
- 2988226 adds restart persistence, tenant isolation, duplicate claim denial and eight independent-process cancel/claim races. CI pending. No claim of stopping already claimed jobs or complete T121 end-to-end certification.

### Integration increment 014
- CI 51853837074: 155 pass zero fail; 51853824130: 154 pass zero fail. Cancellation CI 51854152711 and 51854166800 still running at retrieval.
- dd89029 adds real scheduler subprocess cancellation fixture with persistent SQLite state, due positive control, IDLE after cancellation and zero loopback requests. CI pending; no full T121 certification yet.
- T119/T120 inspection: privacy guard detects secret patterns and cross-client slug, but this alone does not certify trace redaction or mixed evidence export. Remain open.

### Phase B–D implementation increment 001 · isolated offline fixture · 2026-12-26
- Hardened onboarding permission admission: malformed page/rate budgets, invalid methods, stop state, credentials in URLs and cross-scope actions fail closed. Production read-only policy rejects invalid quota inputs and always sends the analytics opt-out header.
- Expanded export privacy inspection across nested report data for credential assignments, bearer/basic credentials, URL userinfo, cross-client slugs and PII; explicit redaction markers remain accepted.
- Added `scripts/check-phase-b-d.integration.test.mjs`: signed synthetic order/payment with replay and event-collision checks, review-only onboarding, loopback GET admission, POST blocked before server dispatch, approval-gated private report delivery and cross-tenant delivery rejection through the real exporter.
- Offline regression: 17/17 passed across the new vertical test and existing onboarding, privacy, production-policy and ECJA security controls. `node scripts/verify-d01-d12.mjs`: 9 checks passed.
- This is a verified synthetic vertical slice across B/C/D, not completion or release certification of the full phase tables. Platform adapters, complete ECJA case execution, production authorization, physical EL/EN PDFs and consenting-customer pilot remain separate gates.


### Unified A–D bootstrap candidate
- A integrates privacy/export controls, queued cancellation tests, isolated test execution and the opt-in Premium V4 renderer. T119/T120 remain partial for unknown secret forms, complete provenance and all legacy exports.
- B–D build on checkpoint 266b295: permission, production and privacy policies and one synthetic order-to-delivery fixture. These are partial fixture increments, not full B–D task acceptance or production authorization.
- This local bootstrap records its actual regression and EL/EN PDF outputs in the run directory. Publication, real customer execution and commercial readiness require separate review.

### Phase E–H local candidate

Decision tests E-01–E-07, F-01–F-08, G-01–G-10 and H-01–H-08 are implemented in the local candidate. Run scripts/phase-eh-certify.mjs for current evidence. The browser suite includes ten controlled storefronts, 20 synthetic orders and a scoped retest. The seeded benchmark uses synthetic faults and healthy controls.

The legacy export register requires review before release. Live customer execution, real payments, commercial terms and public publication remain disabled. Operator labor time requires measurement during an actual pilot. See PHASE_EH_RUNBOOK.md for local operation and limits.
