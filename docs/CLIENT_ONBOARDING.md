# Client Onboarding & Staging Check Guide

1. Copy `config/qa.targets.staging.example.json` to `config/qa.targets.<client>.json`.
2. Run read-only staging check with `QA_TARGET_URL`, `QA_PERF_REQUESTS`, `QA_PERF_CONCURRENCY`.
3. Production URLs require `QA_ALLOW_LIVE_PROD=1`.
4. Confirm `node scripts/check-secrets.mjs` exits `0`.