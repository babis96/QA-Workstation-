# Product increment 087

QA-0356 adds an explicit versioned boundary registry for local fixtures, staging
and production. The fixture runner admits only numeric loopback targets and
still requires its existing scoped grant and budget. Staging and production
have distinct approval namespaces and remain disabled.

Local execution
- Four Node tests passed, including the complete environment and runner matrix,
  malformed or external targets, and existing fixture resource grants.
- Python regression suite 76/76 passed.
- The independent GitHub verification for this source revision remains pending.

FIX-005-02 remains partial until the required independent review is available.
No staging or production request was made. This boundary does not authorize an
external runner or complete the broader APQA-001 and UEA-002 requirements.

Source SHA-256
- `lib/qa-environment-boundary.mjs` `1d2cf459753c7037efc5827d0ba4fb0f6c18577c9ac3a962c6d98613beadb143`
- `lib/fixture-resource-grants.mjs` `34255b34277ba5e949a46696ac75cae9362c9eb205906346063d18e93f8ebe42`
- `tests/qbe-environment-boundary.test.mjs` `6fcb12cba325e913ef1303f3ccf211433a03d889b95285cc78075e3079d74f4d`

Execution logs SHA-256
- [QA-0356-environment.tap](evidence/QA-0356-environment.tap) `47e7d58de3e0813911b3a49c56b85872164e072fae5398b76159f6f5b63ddda0`
- [QA-0356-python.log](evidence/QA-0356-python.log) `ce413822d38be9576e9dd02339360da8865b0ed8b78e65aacbe0ca771eff7705`
