# QA Workstation Release Gates

- **Status Contract:** `PASS`, `SKIP_ENV`, `FAIL` (normalized via `lib/gate-report.cjs`).
- **Release Verdict:** `GO` when `failed === 0`; `NO-GO` if any gate returns `FAIL`.
- **Core Verification Commands:**
  - `node --test tests/*.test.mjs`
  - `node scripts/check-secrets.mjs`
  - `node scripts/run-ops-pipeline.mjs --out-dir artifacts/pipeline-latest`
  - `node scripts/build-evidence-report.mjs --summary artifacts/pipeline-latest/summary.json`
  - `node scripts/run-staging-check.mjs --config config/qa.targets.staging.example.json --out-dir artifacts/staging-latest`