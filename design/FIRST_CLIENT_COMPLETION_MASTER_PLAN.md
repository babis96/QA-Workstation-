# QA Workstation — First Client Completion Master Plan v1.0

**Date:** 2026-12-31. **Status:** APPROVED FOR PLANNING / NOT IMPLEMENTED / NO_GO for live customer operations.  
**Execution baseline:** `50355ba15c0a59529e06818193b29df539ecc75c` (13 commits ahead of product-completion baseline `6f1bf0a979efe1ba68167740ee628a69996e20b4`, no divergence from that baseline). **Plan branch:** `design/first-client-completion-20261231`.  
**Operational group:** QA-0014, packages QA-0501–QA-0524, native `.backlog/tasks/`. Machine-readable routing: [config/first-client-completion.json](../config/first-client-completion.json).

## 1. Authority and non-negotiables

This is the controlling execution order for first-client completion. It supersedes earlier *execution schedules*, not their detailed acceptance, provenance, independent/human verification, scope constraints or risk. The canonical task records are still the operational source of truth. Every original task stays intact, including previously verified or blocked tasks. Review contracts in the original pinned sources before implementation. Read AGENTS.md and .backlog/README.md. Never add duplicate QA execution or a parallel status database. QA-0013 remains the approved V4 visual direction; no restyle, lock change or auto-rebaseline. Owner approval is needed for any new visual version.

No main writes, paid usage, publication, real customer actions, real payment or order submission without explicit separate authorization. Public repository contains **only code, synthetic fixtures and sanitized documentation**. Never commit private customer materials, credentials, signing keys, actual screenshots, raw traces, customer URLs, or private logs. No hidden or synthetic approval. No promise of automatic acceptance of actual customers. Default deny unknown scope and environments. Preserve exact original TB-015, N-03, Q-03 and commercial-release gates.

## 2. Current baseline (observation, not certification)

- Product register: 65/92 locally VERIFIED, 20 PARTIAL, 7 BLOCKED. Operational FIX task states: 59 awaiting verification, 26 open, 7 blocked. These are different views. 200 original QBE/APQA/UEA/RIE/ECJA requirements, 121 ECJA cases and 53 packages are not additional FIX checkpoints. Baseline contains 432 native task records (224 open, 23 blocked, 170 awaiting verification, 15 done).
- Last observed upstream product CI at `6f1bf0a979efe1ba68167740ee628a69996e20b4`: run 52829518463, four successful jobs, 42 mandatory suites, 126 named tests, 20 synthetic orders; 77 executed bindings across 74 original requirements. Observed traceability 106/200 mapped; these figures are not 200/200 semantic acceptance. Recompute at selected commit; CI proof does not transfer by ancestry alone.
- V4 branch extends product baseline. Lock reference in docs/report-template-v4-lock.md; stored SHA-256 e13bf6b1456a74122585f22e6fe1ac3856284888843727430a01f2fbbb740746. Nine report pages and three specifications; never output spec pages to client.
- Separate branches to compare and reconcile, not merge blindly: pilot f16d28794c8d4700c736089ee835cc131d752d05; operator 62da01e24729d2ec66ef04a2953a8aceed374c55; Aster benchmark 63c229cc388bd3bf7ee382ee9eef75bc4c5bd398; main 9dc9f106490da7b9ad35a6261adcc9af5a7f3278. Re-fetch current HEADs and actual runs at kickoff. Aster lab observations: 37 scenarios, 39 normalized findings, 35/37 native search scenarios, two blocked, patched native journey 102 PASS/9 skip, visual 33 pass/3 difference/1 blocked, origin HTTP 7 pass/TLS skipped. Scope limited to synthetic lab and pinned run; resolve or explicitly exclude with policy, never convert a skip to PASS.
- Current dashboard preview is synthetic/private, not a live operational bridge. No verified current WSL machine identity, real merchant authorization, trusted final customer receipt, real paid-order sample or fully approved launch policy. Five PSP integrations remain disabled unless independently approved; test local simulators only. Treat disconnected or stale data as unknown.
- The routing file includes every baseline task (432), including all 200 source requirements and all 92 FIXs exactly once as primary routes. This is coverage of *work allocation*, not semantic certification or claim all source bodies have been reread during this planning commit. Reconcile all sources at QA-0501/0503.

## 3. Product sold first — proposed, pending owner approval

A narrow first engagement: manual acceptance of one client with explicit verified authority over a private staging e-commerce site; one agreed product/cart/checkout-stop journey and agreed viewport(s), supported adapter only, test credentials provided through private secret references. One evidence-grounded V4 PDF in English or Greek, reproducible findings, explicit exclusions and one agreed retest. No real card/charge, order, stock mutation outside permitted fixture/staging setup, penetration test, production write, accessibility compliance certification, universal platform guarantee, or invented bug. Use actual supported case capabilities, not marketing promises. The previous $49 Chromium-only pilot and proposed €99 staging desktop/mobile offer are alternatives, **neither is approved here**; prepare one consistent price/currency/terms and realistic SLA for owner confirmation, no invoice or tax assertion without competent validation. Start SLA after complete scope, credentials and authorization. Capacity one active pilot; measure time, never promise 30 minutes from lab results.

## 4. Three different gates

| Decision | Required evidence | Result at planning |
|---|---|---|
| G0 ENGINEERING_PREPARED | QA-0501–0519 candidate work, latest pinned repeatable runtime, mandatory suite evidence and local E2E; no missing mandatory execution in supported pilot scope, independent reviews prepared | NO_GO / pending implementation |
| G1 READY_TO_ACCEPT | G0 independently verified; owner-approved SKU/terms/payment/tax/privacy and publication decision; enrolled trusted reviewers; proven private delivery and authenticated operator on synthetic environment; zero open safety-critical blockers and working incident stop | NO_GO / external confirmation pending |
| G2 REAL_PILOT_ACCEPTED | G1 plus real consenting client, domain/representative control, signed scope, private staging, actual authorized run, evidence-grounded review/report, actual recipient receipt, client developer reproduction and clean retest, owner coverage understanding (all original TB-015 conditions) | NOT RUN |
| G3 FULL_RELEASE | Original 92/92 with actual evidence and independent approvals, all original mandatory release prerequisites including real commercial validation and at least ten paid orders for median operator-time claim; full source acceptance as required | NO_GO |

No circular prerequisite: do not demand an already completed customer engagement merely to accept an inquiry. G1 allows authorized intake of the first pilot, not claiming G2 or G3. Until G1, draft offer and simulate only. Do not waive original checkpoint if it requires actual pilot, private staging, production permission, customer receipt, WSL instance or economics; mark it blocked until real evidence exists. Equivalent clean runner permits engineering readiness, not certification of a specific WSL machine. Any original mandatory criterion outside narrow SKU remains open for broader release; no scope relaxation to obtain PASS.

## 5. Execution backlog and scheduling

The 24 packages are integration work packages (not replacement requirements). QA-0501 is a low-risk self-verified inventory only; engineering candidates QA-0502–0519 require independent review, even if numerical checks pass. Native dependencies on QA-0501 allow independent candidate work to be submitted without waiting for all earlier signatures; **execution_predecessors** in routing file enforce practical order: don't start dependent implementation until predecessor candidate artifacts are reviewed for compatibility and current branch, but submission is not final certification. If a predecessor is blocked by external signature only, continue other candidate work without asserting predecessor done. If upstream implementation is missing, work only on isolated independent parts; block the dependent path with exact reason. Native QA-0520 requires all 19 engineering packages done; QA-0521 and 0522 require preceding genuine gate. Phase F engineering can be drafted later, not a launch dependency or permission to send. QA-0523/0524 native priority 5; do not activate before first-client critical path; their original acceptance remains intact.

For each package:
1. Re-read `.backlog/tasks/<ID>.json` and every routed original ID (including review manifests and pinned design source) and compare existing implementation/tests. Decompose a large package into native L3 child tasks using `add`, with original proofs and no duplicate implementation. Claim through existing tool using current revision, capability 3, actions read,edit,test; renew lease; release/block with exact reason. Start from `next` and use `show` for explicitly selected package; if legacy scheduler proposes another valid item, reconcile mapped work rather than silently bypassing its status. One authoritative writer, no concurrent unsafe Git pushes.
2. Write small scoped commits; add real named positive, negative, boundary, adversarial and recovery checks as applicable. Existing tests cited below are anchors; expand exact globs to existing files, read CLI help, and add missing named tests rather than pretending a filename is an executed test. Run native lint/protocol tests plus mandatory product gate on pinned tree. No destructive tests outside isolated fixture. Record exact commands, exit codes, stdout hashes, source SHA, lock digest, test names/counts, artifacts SHA-256 and environment scope. Revalidate on changed source or dependency. No mandatory skip, todo, empty suite, duplicate or interrupted count allowed. Keep private raw logs off Git.
3. Produce package candidate JSON `.backlog/evidence/<package>-candidate.json` with `schema_version:1`, `package_id`, `status:"CANDIDATE_EVIDENCE_READY"`, `source_commit`, artifact paths/digests, verification commands/results with exact mandatory names, coverage of each routed original ID with disposition/test/remaining blocker, fixture vs live environment, unresolved items, risk and rollback. For external package only, use `EXTERNAL_GATE_VERIFIED` status after real authorized evidence and protected review; sanitized public record must not contain sensitive data. This JSON is a handoff, not proof by itself. A future validator in QA-0503 rejects fake counts/stale bytes and checks against committed source and independent results. Existing native report_pass is reserved for imported provenance tasks; keep per-ID reports and receipt requirements intact.
4. Update original affected record using add/amend/reopen/claim/submit/finish as applicable; preserve review specs and receipts. No inventing result. Submitted candidate remains awaiting verification; only independent/human approved sign-off can finish required original tasks. Before final gate, check native effective (not merely stored) status, verified receipt and current prerequisite hashes. Repeat every impacted test when source changes.
5. On regression, stop new client action; preserve private evidence, quarantine bad artifacts, revert scoped commit on implementation branch (no force/main), recover from verified backup, reopen affected tasks with reason, rerun mandatory tests. No release on uncertainty. Record durable Project Control status with actual source link.

### Package-level implementation contracts

#### QA-0501 — Baseline and execution control

- **Stage:** foundation; **native verification:** self; **execution predecessor:** none.
- **Existing code/design anchors:** `AGENTS.md`, `.backlog/README.md`, `PRODUCT_MASTER_BACKLOG.md`, `PRODUCT_CHECKPOINTS.md`.
- **Implement:** Reconcile all active feature refs, ancestry, CI job conclusions, source snapshots, task states and changed files; choose one integration branch from the V4 baseline. Keep a single writer, pin each increment and record merge/reuse decisions; inspect divergent Aster/operator/pilot branches before porting only non-overlapping work.
- **Acceptance:** Every existing requirement/task retains ID, acceptance and provenance; branch comparison and test commands recorded per feature; no main writes, no V4 drift; baseline lint and protocol regression pass.
- **Verification starting points:** python3 .backlog/backlog.py --root . lint; python3 -m unittest discover -s tests/python -p test_backlog_protocol.py -v
- **Evidence:** `.backlog/evidence/QA-0501-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0502 — Reproducible private runtime and recovery

- **Stage:** foundation; **native verification:** independent; **execution predecessor:** QA-0501.
- **Existing code/design anchors:** `docs/wsl-runtime-observations.md`, `docs/qbe-recovery-drill.md`, `scripts/qa-wsl-evidence.mjs`.
- **Implement:** Pin Node 24, npm lockfile, Playwright/browser deps, fonts and Poppler; build portable installer/preflight with checksum and offline reuse; use isolated owned runner, private path permissions, atomic SQLite migration/backup and restore; exercise clean shell twice and SIGKILL/restart. Supply WSL observation command but do not require personal WSL for local engineering if clean equivalent exists.
- **Acceptance:** Repeat clean installation and launches of Chromium Firefox WebKit; verified lock and backup equality, no cross-tenant recovery; report host-specific WSL or Windows gaps separately; do not claim remote WSL observation as authenticated.
- **Verification starting points:** npm ci; npx playwright --version; node scripts/qa-wsl-evidence.mjs (read documented flags first); use existing recovery and Windows private-storage workflow
- **Evidence:** `.backlog/evidence/QA-0502-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0503 — Exhaustive traceability and mandatory gates

- **Stage:** foundation; **native verification:** independent; **execution predecessor:** QA-0502.
- **Existing code/design anchors:** `config/product-traceability.json`, `config/product-executed-test-evidence.json`, `config/product-mandatory-gates.json`, `lib/product_traceability.py`, `scripts/verify-product-gates.mjs`.
- **Implement:** For every 200 source IDs and 121 cases record exact original acceptance, call site, named positive/negative test, environment, mandatory flag and evidence hash or explicit genuine blocker; cover all 92 checkpoint links and 53 packages; reject duplicate/fabricated/skip/todo/missing/stale results. Add mutation tests for false PASS and branch evidence binding.
- **Acceptance:** 200/200 disposition records and 121/121 case dispositions; 92/92 checkpoint crosswalk, no unmapped row; each implemented local criterion has executed named test; every mandatory test executed exactly, no skipped/todo; unresolved criteria never PASS.
- **Verification starting points:** python3 -m unittest discover -s tests/python -p test_product_traceability.py -v; node scripts/verify-product-gates.mjs (documented inputs)
- **Evidence:** `.backlog/evidence/QA-0503-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0504 — Independent verification and minimal operator handoff

- **Stage:** foundation; **native verification:** independent; **execution predecessor:** QA-0503.
- **Existing code/design anchors:** `.backlog/verification-handoff.json`, `scripts/qa-verification-handoff.py`, `docs/independent-ci.md`.
- **Implement:** Finish 14 phase/FIX review manifests; bind current spec and checks, inspect every original source contract and reuse evidence. Automate candidate bundles, trusted key enrollment instructions, review queue, single confirmation per exact batch when authorized, revocation and stale receipt rejection. No agent can self-issue trust or bypass independent reviewer.
- **Acceptance:** Unsigned, wrong-role, stale-revision, changed-artifact and replay receipts rejected; no promotion without trusted policy and authorized signer; independently observed CI only certifies its scoped engineering claims; a one-command handoff produces a human-readable checklist and no secret in Git.
- **Verification starting points:** python3 -m unittest discover -s tests/python -p test_backlog_protocol.py -v; python3 scripts/qa-verification-handoff.py --help
- **Evidence:** `.backlog/evidence/QA-0504-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0505 — Privacy, tenant isolation and export audit

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0504.
- **Existing code/design anchors:** `lib/private-export-transaction.mjs`, `lib/private-client-reports.mjs`, `lib/private-visual-evidence.mjs`, `lib/signed-private-artifact.mjs`, `lib/evidence-receipt.cjs`, `docs/local-output-privacy.md`.
- **Implement:** Inventory all active legacy and current exporters including all 60 routes; exercise unique canary secrets in nested JSON, headers, cookies, URL, screenshots, traces, logs, clipboard, temp files, archives and PDF metadata/content. Enforce private root and scoped byte digests, reject symlinks/reparse, cross-tenant and stale source. Quarantine unsupported output, no public CI customer artifacts.
- **Acceptance:** Every active route has positive and negative test or explicit deny; no canary in exported public bytes, no unauthorized path access, altered or swapped evidence rejected, failed atomic commit cleans up; unsupported OS remains denied.
- **Verification starting points:** node --test tests/*private*.test.mjs (select real suite list); existing mandatory product suites and Windows private-storage proof
- **Evidence:** `.backlog/evidence/QA-0505-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0506 — Authorization and network safety

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0505.
- **Existing code/design anchors:** `lib/onboarding/permission-guard.mjs`, `lib/qbe-authorized-staging.cjs`, `lib/qbe-execution-gateway.mjs`, `docs/authorized-staging-readonly.md`.
- **Implement:** Compile signed scope per tenant/order/host/path/method/action/budget/expiry. Deny writes by default, redirects and DNS rebind/SSRF, unapproved third parties and unsafe API actions; central cancellation with per-process fencing, stop on auth/rate limits. Production remains disabled unless separately authorized; staging mutations require explicit permission and cleanup.
- **Acceptance:** Expired, revoked, wrong tenant/host/method, redirects, direct CLI, budget limit, 401/403/429 and concurrent kill-switch all fail closed; no customer target contacted by tests; stateful staging cannot run without valid grant.
- **Verification starting points:** node --test tests/*scope*.test.mjs tests/*authorized*.test.mjs (resolve existing filenames); required gate and fault-injection suites
- **Evidence:** `.backlog/evidence/QA-0506-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0507 — Client offer and commercial workflow engineering

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0506.
- **Existing code/design anchors:** `design/QA_COMMERCIAL_READINESS_TB021_028.md`, `config/legacy-source-snapshots/launch.md`, `docs/CLIENT_ONBOARDING.md`.
- **Implement:** Build scoped quote, intake, explicit exclusions, versioned pricing/terms/refund/cancellation, invoice metadata and manual payment verification state machine; synthetic webhook replay idempotency; prepare draft landing/profile/portfolio and owner approval packet. Proposed pilot only: one checkout journey, staging, desktop Chromium plus mobile viewport if contracted, one retest; no live payment or order.
- **Acceptance:** Positive and negative paths for price/currency mismatch, no payment, duplicate and refund; quote rejects excessive URLs/SKUs and unauthorized scope; customer-facing drafts never published automatically; external approval remains separate.
- **Verification starting points:** node --test tests/qbe-intake-server.test.mjs tests/qbe-intake-draft.test.mjs; node scripts/check-launch-onboarding.mjs
- **Evidence:** `.backlog/evidence/QA-0507-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0508 — Identity, domain control and consent

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0507.
- **Existing code/design anchors:** `docs/domain-control-verification.md`, `docs/intake-history-verification.md`, `lib/qbe-onboarding.cjs`.
- **Implement:** Reuse signed DNS TXT challenge/representative identity; verify actual source, nonce, TTL, revocation, scope revision and independent enrollment; private secret references and onboarding consent history; build self-service customer instructions and fail-closed verification.
- **Acceptance:** Loopback positive/negative DNS tests and expiry/forgery/replay failure; real merchant control and representative evidence remains absent until actual customer; no authorityVerified boolean shortcut.
- **Verification starting points:** node --test tests/*domain*.test.mjs tests/*intake*.test.mjs (resolve existing files)
- **Evidence:** `.backlog/evidence/QA-0508-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0509 — Onboarding and supported adapter discovery

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0508.
- **Existing code/design anchors:** `lib/onboarding/models.mjs`, `lib/onboarding/pricing-rules.mjs`, `lib/competitive-onboarding.mjs`, `docs/woocommerce-readonly-adapter.md`, `scripts/preflight.mjs`.
- **Implement:** Discover store platform, locale, navigation, product identity, candidate locators and business rules from authorized observations; no guessing selectors/prices. Confirmation revisions and exception desk; reuse WooCommerce and Shopify proof paths; unsupported platform denied. Compile atomic scoped activation.
- **Acceptance:** Fixture variants (including ambiguous and unsupported) resolve, reject, or send human question deterministically; confirmed rules required, multiple activation attempts produce one assignment; platform qualification is only for tested environments.
- **Verification starting points:** node scripts/check-launch-onboarding.mjs; node --test scripts/check-competitive-onboarding*.test.mjs
- **Evidence:** `.backlog/evidence/QA-0509-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0510 — Checkout execution and coverage engine

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0509.
- **Existing code/design anchors:** `lib/aster-arena.mjs`, `scripts/aster-native-suites.mjs`, `docs/ecja-code-reuse.md`, `docs/ecja-local-mutation-boundaries.md`.
- **Implement:** Use 121-case catalog, plan exact compulsory scope, register real runner adapters and case-specific assertions; risk-based profile, no purchase or real payment; product → cart → quantity → checkout boundary, read-only API where approved, cross-browser attribution, cleanup and retry. Local fixtures now; private merchant run only when external consent exists.
- **Acceptance:** 121/121 case dispositions; every selected mandatory case has executed assertion or explicit BLOCKED; three-browser supported matrix verified for lab; required route/quantity cases demonstrate actual state changes and cleanup in owned fixture; private staging check still gated.
- **Verification starting points:** node --test tests/ecja*.test.mjs; existing Playwright local fixture workflow
- **Evidence:** `.backlog/evidence/QA-0510-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0511 — Financial oracles and checkout rule coverage

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0510.
- **Existing code/design anchors:** `docs/ecja-financial-lab.md`, `lib/onboarding/pricing-rules.mjs`.
- **Implement:** Test integer-cent calculation, tax rounding, shipping boundaries 49.99/50.00/50.01, coupon interaction, quantity/SKU, currencies and UI/API discrepancy. Require signed merchant rules and compare actual UI with approved API where available; no rule inference as authority.
- **Acceptance:** Positive/negative matrix for each financial case and denied missing authority; exact cents with reproducible data; no real charge; missing API or merchant rule is explicitly unverified, not guessed PASS.
- **Verification starting points:** node --test tests/*financial*.test.mjs tests/*pricing*.test.mjs (resolve filenames); mandatory gates
- **Evidence:** `.backlog/evidence/QA-0511-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0512 — Canonical evidence and provenance

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0511.
- **Existing code/design anchors:** `lib/qbe-evidence-provenance.cjs`, `lib/evidence-receipt.cjs`, `lib/scoped-evidence.mjs`, `lib/ecja-review-evidence.mjs`.
- **Implement:** Canonical case/finding ledger with planned/executed/blocked/failed/skipped counts; evidence bound to tenant/order/run/scope/rule/case/browser/time/source commit/store build and digest. Normalize legacy results with strict schema; dedup and reproduction; track accessibility/performance scope and limitations.
- **Acceptance:** Reject tampered bytes, stale/reused or mismatched run, unapproved images, numerical count inconsistencies and false attribution; deterministic IDs and cross-browser distinct outcomes; all evidence output routes inventoried.
- **Verification starting points:** node --test tests/*evidence*.test.mjs (resolve relevant existing suites); product mandatory gate
- **Evidence:** `.backlog/evidence/QA-0512-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0513 — Finding triage, review and remediation workflow

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0512.
- **Existing code/design anchors:** `lib/qbe-review-evidence-trust.mjs`, `lib/competitive-onboarding-review.mjs`, `docs/QBE_DELIVERY_REVIEW.md`.
- **Implement:** Build operator review desk with reproduction, severity, confidence, impact and fix guidance only where supported; distinct authenticated approver, review rejection and change-triggered invalidation; bind report/evidence digest and role. AI drafts recommendations, never impersonates approval.
- **Acceptance:** Unassessed, missing evidence, low-confidence, wrong role, changed content and rejected findings prevent corresponding claims/release. Candidate review UX tested with distinct synthetic identities; no real human approval claimed.
- **Verification starting points:** node --test tests/*review*.test.mjs; dashboard browser regression
- **Evidence:** `.backlog/evidence/QA-0513-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0514 — Locked V4 bilingual premium report

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0513.
- **Existing code/design anchors:** `docs/report-template-v4-lock.md`, `dashboard/premium-design-lock.json`, `dashboard/premium-report.mjs`, `dashboard/premium-report.css`.
- **Implement:** Preserve owner-supplied V4 exact visual lock and pinned reference SHA; only dynamic data changes and verified defect fixes within lock, no silent restyle/rebaseline. Check EN/EL pagination, text extraction, exact counts, images, font, visual and PDF physical checks. No report-layout changes without explicit owner request.
- **Acceptance:** Existing lock and physical tests pass; synthetic golden proof compares visually to 9 report pages (3 specification pages excluded); no clipped text, blank pages, leaked strings, fabricated screenshot or placeholder; actual reports contain only evidence.
- **Verification starting points:** node --test tests/premium-design-lock.test.mjs tests/premium-editorial-layout.test.mjs tests/client-report-premium-render.test.mjs tests/premium-financial-report.test.mjs tests/premium-v4-physical.test.mjs
- **Evidence:** `.backlog/evidence/QA-0514-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0515 — Private delivery, acknowledgement and deletion

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0514.
- **Existing code/design anchors:** `lib/private-client-reports.mjs`, `scripts/build-client-handoff.mjs`, `docs/private-client-reports.md`, `docs/QBE_DELIVERY_REVIEW.md`.
- **Implement:** Prepare safe delivery path with authenticated recipient, exact approved bytes, SHA-256 receipt, expiry, revocation, download/access audit and deletion; private encrypted workspace, no public links; fault injection and idempotent retry, simulate recipient in lab, real receipt only later.
- **Acceptance:** Wrong recipient, expired/revoked link, digest change and retry denied or idempotent; deletion and retention test with synthetic data; actual receipt requires actual recipient; no paid messaging or external publication.
- **Verification starting points:** node --test tests/*delivery*.test.mjs tests/*private*.test.mjs (resolve existing files)
- **Evidence:** `.backlog/evidence/QA-0515-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0516 — Retest and regression comparison

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0515.
- **Existing code/design anchors:** `lib/qbe-retest-jobs.cjs`, `lib/dashboard-retest-proof.mjs`, `lib/competitive-retest.mjs`, `design/VERIFIED_RETESTS.md`.
- **Implement:** Compare original and fixed builds by finding/approved rule/browser/case, classify fixed/still failing/regressed/not comparable, new findings separate; multiple findings, cancel/restart after claim and no duplicate retest; record evidence of repair not a guessed status.
- **Acceptance:** Reject same/unknown build, swapped artifacts and unsupported comparison; multi-finding retries idempotent; each fixed claim backed by executed matching evidence; real customer retest only after approved change.
- **Verification starting points:** node scripts/check-retests.mjs; node --test tests/*retest*.test.mjs
- **Evidence:** `.backlog/evidence/QA-0516-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0517 — Operator dashboard and live project integration

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0516.
- **Existing code/design anchors:** `docs/dashboard-local-boundary.md`, `docs/control-panel-privacy.md`, `lib/dashboard-local-access.mjs`, `lib/dashboard-command-stream.mjs`.
- **Implement:** Reconcile private preview, real local coordinator, dashboard queue and Project Control. Implement read-only signed freshness/heartbeat and request/approval flow with stable IDs, no secrets/logs in UI. Show blocked/awaiting/done independently and stale/offline states; all links workflows keyboard/mobile accessible. Measure machine time vs active operator time, not invented.
- **Acceptance:** Full UI navigation with action/empty/error/denied/expired/offline states, no false 'live', queue parity with source and correct evidence links; private access checks; capture screenshots only synthetic; no UI reports actual pilot.
- **Verification starting points:** node --test scripts/check-competitive-dashboard.test.mjs scripts/check-competitive-dashboard-browser.test.mjs; existing dashboard regression workflow
- **Evidence:** `.backlog/evidence/QA-0517-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0518 — Aster and independent synthetic dress rehearsal

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0517.
- **Existing code/design anchors:** `docs/aster-benchmark-evidence.json`, `lib/aster-arena.mjs`, `scripts/aster-arena-run.mjs`, `scripts/aster-visual-run.mjs`.
- **Implement:** Compare Aster branch; use original owned lab only, known fault oracle separate from runner, repair two blocked search paths or label unsupported; run clean/faulty/patched journeys, visual and HTTP checks, complete 20 synthetic orders through intake/runner/review/private report/delivery/retest. Add crash, duplicate, privacy and cancellation fault cases. Document scope and benchmark precision/recall, no invented performance.
- **Acceptance:** 20/20 synthetic orders satisfy authorized workflow and cleanup; expected fixture faults detected and no unexpected false finding, each blocked browser/visual/TLS explicit; no mandatory skip within contracted pilot scope; distinct fixture evidence, not live certification.
- **Verification starting points:** node scripts/aster-arena-run.mjs --help; node scripts/aster-visual-run.mjs --help; run pinned mandatory workflow and synthetic order suite
- **Evidence:** `.backlog/evidence/QA-0518-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0519 — First-client operator runbook and acceptance preflight

- **Stage:** engineering; **native verification:** independent; **execution predecessor:** QA-0518.
- **Existing code/design anchors:** `design/QA_ENGAGEMENT_RUNBOOK.md`, `design/QA_PILOT_PROTOCOL.md`, `docs/RELEASE_GATES.md`, `scripts/verify-release-readiness.mjs`.
- **Implement:** Create one recoverable first-client launcher for clean runtime: request → scoped quote → consent → preflight → guarded run → review → locked report → private delivery → retest; pause on any external gate. Provide operator checklist, SLA start only after complete authorization, capacity one pilot, incident rollback and stop; preparation decision distinct from release.
- **Acceptance:** Dry-run succeeds on clean runner with all mandatory engineering evidence; negative drills for missing approval/privacy/runtime/policy; machine-readable PREPARED/NO_GO and READY_TO_ACCEPT decision with reason, never actual PILOT_PASS; no change to legacy release gate.
- **Verification starting points:** node scripts/verify-release-readiness.mjs (document flags); node scripts/check-pilot-run.mjs; node scripts/check-pilot.mjs
- **Evidence:** `.backlog/evidence/QA-0519-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0520 — Ready-to-accept external gate and trusted approval

- **Stage:** external; **native verification:** human; **execution predecessor:** QA-0519.
- **Existing code/design anchors:** `design/QA_PILOT_PROTOCOL.md`, `design/QBE_RELEASE_READINESS_AUDIT.md`, `docs/RELEASE_GATES.md`.
- **Implement:** Prepare an owner/adviser checklist for lawful terms, payment/tax/invoicing, business contact, data handling/retention, publication permission, supported private runtime and enrolled independent/human verifier. Only authorized parties confirm; record references and exact scope, not personal data in Git. Do not require a paid customer to declare ready to accept applications.
- **Acceptance:** Signed independent/human verification of all mandatory engineering evidence and owner-approved commercial prerequisites; no open safety-critical issue. Until then READY_TO_ACCEPT=NO_GO. No publication or charges without explicit approval.
- **Verification starting points:** Review candidate artifact and trusted policy via existing backlog tool; negative readiness tests
- **Evidence:** `.backlog/evidence/QA-0520-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0521 — First real customer: authorized pilot and delivery

- **Stage:** external; **native verification:** human; **execution predecessor:** QA-0520.
- **Existing code/design anchors:** `design/QA_PILOT_PROTOCOL.md`, `scripts/pilot-metrics.mjs`.
- **Implement:** After genuine inbound customer: receive written authority, private staging and approved scope, synthetic account, permitted actions and named recipient; collect actual quote/payment if legally approved, first run and private report, actual developer reproduction and clean retest, owner coverage understanding. Stop if missing consent; no forced defect claim.
- **Acceptance:** TB-015 exact six criteria with real customer evidence, actual recipient receipt, real delivery/time logs; no false PASS if store is clean or no developer reproduction; report delivered on agreed terms, blocked criterion remains blocked.
- **Verification starting points:** node scripts/pilot-metrics.mjs PRIVATE_PILOT_JSON --strict; node scripts/check-pilot.mjs
- **Evidence:** `.backlog/evidence/QA-0521-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0522 — Full commercial validation and measurable economics

- **Stage:** post-pilot; **native verification:** human; **execution predecessor:** QA-0521.
- **Existing code/design anchors:** `design/QA_PILOT_PROTOCOL.md`, `docs/operator-time.md`.
- **Implement:** Collect 10 genuinely paid orders before median active operator time claim; measure acquisition, conversion, delivery, refunds, retention, cost and incident rates; separate machine time. Reconcile original release and N/Q gates; no fabricated pilot or economic metric.
- **Acceptance:** Ten actual paid orders or greater if original criteria require, median operator time target tested with records, owners approve final release; otherwise remain NO_GO for broad commercial rollout.
- **Verification starting points:** Existing pilot metrics and strict release gate
- **Evidence:** `.backlog/evidence/QA-0522-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0523 — Archive discovery and permission-based growth

- **Stage:** post-pilot; **native verification:** independent; **execution predecessor:** QA-0522.
- **Existing code/design anchors:** `design/QA_BUSINESS_ENGINE_MASTER_DESIGN.md`.
- **Implement:** Complete original phase F archive/dedup/technology classifier and opt-in inbound/referral workflows; source terms, dated jurisdiction policies, consent/suppression, no scraped personal email, unsolicited bulk or tracking pixels; prepare draft only, no unsolicited sending. Distinguish archive from live authorized reads.
- **Acceptance:** Source and privacy review, 1000-domain offline benchmark with 100 independently labelled samples where original source requires; eligibility default deny, suppression/revocation propagated, no automatic sending; external legal review separate.
- **Verification starting points:** Original phase F named checks and archive proof workflow
- **Evidence:** `.backlog/evidence/QA-0523-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.

#### QA-0524 — Recurring operation, healing and adapter expansion

- **Stage:** post-pilot; **native verification:** independent; **execution predecessor:** QA-0522.
- **Existing code/design anchors:** `docs/selector-healing.md`, `docs/recurring-exception-improvements.md`, `docs/fixture-recurring-consent.md`.
- **Implement:** Complete recurring consent/expiry, approved scheduling, payment pause, alerts, comparisons, safe candidate healing and independent promotion, extension SDK. No expanded target or action without approval; agent suggestions stay drafts.
- **Acceptance:** Recurring scope revoked/expired or missing payment denies execution; mutation and replay tests, independent candidate promotion; no new supported platform without qualification; original phase F acceptance preserved.
- **Verification starting points:** Original phase F and existing recurring/healing tests
- **Evidence:** `.backlog/evidence/QA-0524-candidate.json`; original routed IDs in machine-readable plan, actual per-ID receipts remain required.


## 6. Source register and supersession

Pinned sources in PRODUCT_MASTER_BACKLOG.md: business-engine design, QA Workstation master TB, competitive advantage TB, report excellence TB, TB059–068, commercial launch, continuous-product backlog, AI backlog/checkpoint. Also all 14 phase/FIX review manifests; service TB001–015 and TB016–035, readiness TB021–028, engagement runbook, release gates, verified retests, QA Workstation acceptance, continuous development and prompt compiler, Aster benchmark, operator control panel, newest report V4 lock. QA-0501 checks every current branch and source blob, identifies additive changes and conflicts. The routing manifest preserves all baseline IDs and historical statuses; use original spec and latest approved amendments, not summary prose, in every acceptance decision. If conflict, stricter original safety or explicit V4 lock wins; otherwise record owner decision or block. No silently deleted source requirement.

## 7. Remaining 27 checkpoints, closure ownership

- FIX-001-02 (PARTIAL) — QA-0503; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-002-01 (PARTIAL) — QA-0502; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-002-02 (PARTIAL) — QA-0502; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-002-03 (PARTIAL) — QA-0502; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-002-05 (PARTIAL) — QA-0505; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-002-06 (PARTIAL) — QA-0505; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-002-07 (PARTIAL) — QA-0505; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-003-03 (PARTIAL) — QA-0508; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-003-12 (BLOCKED) — QA-0507; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-005-01 (BLOCKED) — QA-0510; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-005-05 (PARTIAL) — QA-0511; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-005-09 (BLOCKED) — QA-0506; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-006-06 (PARTIAL) — QA-0505; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-006-08 (BLOCKED) — QA-0513; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-006-10 (BLOCKED) — QA-0515; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-006-11 (PARTIAL) — QA-0516; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-02 (PARTIAL) — QA-0505; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-03 (PARTIAL) — QA-0505; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-10 (PARTIAL) — QA-0510; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-16 (PARTIAL) — QA-0510; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-19 (PARTIAL) — QA-0511; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-25 (PARTIAL) — QA-0513; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-32 (PARTIAL) — QA-0513; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-007-33 (PARTIAL) — QA-0515; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-008-03 (PARTIAL) — QA-0503; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-008-04 (BLOCKED) — QA-0521; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.
- FIX-008-05 (BLOCKED) — QA-0520; read exact original closure in PRODUCT_CHECKPOINTS.md, then verify using its original scoped contract.

All 65 historical VERIFIED rows also routed for revalidation, not reset or duplicated. QA-0503 must produce an evidence ledger reporting counts by namespace, current hash and missing criteria; QA-0520 cannot pass if a mandatory first-client engineering requirement lacks verified evidence.

## 8. Kickoff and handoff

The next implementation turn should create an **implementation branch from this exact planning commit**, not main. Run `python3 scripts/validate-first-client-plan.py`, `python3 .backlog/backlog.py --root . lint`, protocol tests, read QA-0501 and claim its current revision. Work through 0501–0519, moving independent receipts to consolidated review queue; no live client operation. Make each candidate small, tests executable free of charge using existing runtime/CI only where free; local/offline if no free CI. Do not sign on behalf of owner/independent verifier; prepare simple one-confirmation review for authorized party with preview of exact hashes. No request for the user's time until an authentic external gate or unavailable local machine access requires it.

Definition of success for autonomous engineering: all implementable features and test harnesses built, synthetic end-to-end dress rehearsal supported, exact source acceptance evidence and review packet prepared, only genuine external gates remain. Definition of business readiness: G1 genuine verification. No agent can create actual merchant consent, actual payment, authentic real receipt, qualified tax/terms approval or trusted review by declaration. If external parties never provide the necessary evidence, NO_GO remains truthful. First pilot and broad launch are separate.


## 9. Execution closeout after the first-client CI

The plan remains the controlling scope. Implementation is still awaiting
acceptance. The baseline wording in section 2 describes the planning date.
The exact commit and its CI receipt must be checked again after any change.

At ae3f2dfa4781dd3c04b2fa2a1e571f133b9375d3, Actions run 53109155561
completed both jobs. The fresh runner repeated 42 suites, 126 named tests
and 20 synthetic orders, with 77 scoped execution bindings. These results
establish local test execution only. The read-only readiness gate still
reported G0 and G1 NO_GO, G2 NOT_VERIFIED and G3 NO_GO. Candidate integrity
does not establish the original acceptance criteria.

### Remaining execution order

1. **QA-0502–0505.** Review the clean runtime and private storage evidence,
   then reconcile each original acceptance against the exact executed witness.
   At ae3f2df the candidate set had 46 UNVERIFIED original rows. Resolve feasible
   local checks first, retain explicit external blockers and re-run impacted
   privacy and output-path checks. The separate CI job does not enroll a
   human reviewer or authenticate a particular Windows or WSL machine.
2. **QA-0506–0513.** Complete scoped authorization, intake, financial, evidence
   and finding-review checks. Keep low-confidence assessments from approving
   severity or impact claims. Missing business rules and changed evidence
   remain blocked. Reviewers must check the original contracts and the
   actual evidence before signing.
3. **QA-0514–0519.** Compare all nine V4 report pages against the owner
   reference on the same fixture and pinned browser. Preserve the locked
   design. Verify private delivery, retest, dashboard and the 20-order
   synthetic rehearsal on the exact candidate. Keep visual differences,
   real recipient acknowledgement and operator time explicitly unverified
   until their respective evidence exists.
4. **QA-0520.** Obtain authorized independent and human decisions and owner
   approval of offer, terms, tax and invoicing, privacy and retention,
   contact, publication policy and private runtime. Use the existing protected
   review process. G1 is the decision to accept an inquiry for a pilot.
5. **QA-0521–0522.** After a separately authorized real pilot, record the
   actual scope, private delivery, receipt, reproduction and clean retest.
   Broader release requires the original gates and measured commercial
   results from at least ten real paid orders. No simulated order counts
   as a paid order. QA-0523–0524 remain post-pilot work.

For each source change, refresh only affected candidate hashes and logs,
rerun the mandatory and independent CI on the exact new commit, and keep
all native acceptance and verification requirements intact. The operator
checklist and read-only review packets in docs/first-client-operator-gates.md
and docs/first-client-review-packets.md remain the handoff. No real customer
operation or publication is authorized by this plan.

### Cross-browser evidence correction

Local regression tests now distinguish an observed finding from a case with only
not-reproduced, blocked or skipped observations. The latter remains unconfirmed.
A conflicting result requires both an observed and a not-reproduced outcome.
The same-run engine records remain separate and do not count as independent
reproduction. This correction requires fresh trace and candidate review.
