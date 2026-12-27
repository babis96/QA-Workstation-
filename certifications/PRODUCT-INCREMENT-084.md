# Product increment 084

QA-0353 retains signed intake decisions and provides a separate read-only history verifier.
The verifier independently checks the signatures, scope, source bytes, revisions and revocation.
The existing admission API returns only the summary. Historical records without retained proofs require review.

Local execution
- Node intake/history/session tests 8/8 passed.
- Filtered intake HTTP tests 2/2 passed. The browser test was excluded from this run.
- Python regression suite 76/76 passed.
- The attempted local browser suite could not launch Chromium because its executable is missing.
  The full browser and independent verification jobs are still required.

Source SHA-256
- `lib/qbe-intake-history.cjs` `ba9b85bb13e20365ef4c365920c122e7beae3724490f0e1d9b2d71d56a9b0708`
- `lib/qbe-store.cjs` `a9f81f2e62b286f8305ba3447e31812c370e658d7809553e2f032c7e66d48117`
- `scripts/audit-intake-history.mjs` `d6a74cbbaf6b2736c73bd006e1fe4e1604deffa9a00f4cfea1f96a6f89367398`
- `tests/qbe-intake-history.test.cjs` `7ea07c8973350ba795afef5fa3f6d37967924e09000577e0e243cb3307569a4d`

Execution logs SHA-256
- [QA-0353-node.tap](evidence/QA-0353-node.tap) `5e7b24877ce8a93217099f2c74627dbca16dc85cf0f2fb4e2b75b433d4d1eb4f`
- [QA-0353-http.tap](evidence/QA-0353-http.tap) `254f1a3821d2a3fe6b68f5a900e450c73890bd16661d394671e7363641505a83`
- [QA-0353-python.log](evidence/QA-0353-python.log) `174afc5c600d748eaf0e2ac30ea9f15dc11c20ced55c08a85544063990b4aa1a`

The register remains 55/92 verified, 30 partial and 7 blocked.
Real domain control and representative identity require independent enrollment.
Local history timestamps and completeness are not externally anchored.
