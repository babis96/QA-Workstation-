# Product increment 016

Local fixture verification only. No live execution, sale or release is authorized.

Completed FIX-006-09 for local publication. An interrupted rename or receipt recording can be recovered only against a matching durable intent and approved intact package. Real SIGKILL and concurrent publication tests passed.

19/92 FIX decisions verified (20.65%). 15 partial, 51 open and 7 blocked. The 53 phase packages are tracked separately.

Manifest SHA-256 `49cbd6303aab2204420c5bc4e9e6ebb3c43f40ac2da1eb002eb551d122243f6c`
Source SHA-256 `b1c72deeed88f7baa4d3597a0efcce9969542614252a35f46f89794fa314a704`

Mandatory local suites passed with 78 named tests. Python discovery passed 8 tests. Protected CI and external delivery remain unverified.

| Suite | Passed | TAP SHA-256 |
|---|---:|---|
| tests/phase-eh.test.mjs | 25 | `c11241689cc6ff5d1012370243c320842c256b6fa244228d0c049d50e790a112` |
| tests/phase-eh-browser.test.mjs | 8 | `110737c839f781ce7506bbe3b38c48ec4feecfd1cff2bc1b45ecb959f9a37778` |
| scripts/check-phase-b-d.integration.test.mjs | 3 | `d1ef2a4090d9007a37dc8c014c37a3e437d3162b0f38117e5d82ce0603a14a31` |
| tests/scoped-evidence.test.mjs | 2 | `f1a919431730360de1aa70dca6f981a5d7201f894147ebd4562c9d09562954f6` |
| tests/privacy-boundary.test.mjs | 2 | `dadb7137586b119b5419fea4aeedf77a4ff7ea48d626ec5d114e266fa3bd2db1` |
| tests/fixture-authorization.test.mjs | 1 | `eca3a296f20cb56aa60326ef815f9778f5517bf727f09edbce4c56f1a5e5562e` |
| tests/shared-browser-budget.test.mjs | 3 | `6e9646ea8675c4eb4b3fd524749afb5da32aeb44fff943bc93888bb4538f9493` |
| tests/product-gate-verifier.test.mjs | 1 | `01a2a7c90e362ba14f6e367e530f745f214699296f3df688b8fdc83b0777f54d` |
| tests/ecja-specifications.test.mjs | 2 | `8f381c042969bab417a71cd8f04c4751226835f3a1082f0db09e02e204f8893e` |
| scripts/check-competitive-ecja-plan.test.mjs | 1 | `12029906a4f0c7a9f8314ef060b2f38b2da3321c00752c4d136bd4a8425fe4d0` |
| tests/ecja-t013.test.mjs | 1 | `8cd0f205533ba20eaa5cbc801b3ddc7f9f2514c643631422fef50bb68149aa23` |
| tests/ecja-execution-plan.test.mjs | 2 | `1d3e96861be9cffcbbb36580274e31b7edeabdd097b5fefacbdc0a9a32532921` |
| tests/ecja-review-evidence.test.mjs | 2 | `337eabee6bfcbd8eda63999b850b6862c4b09520234b90aa91296e08a184e804` |
| tests/ecja-batches.test.mjs | 3 | `00c6849c6ba1786e304a4904aa78a41ab7c86d22c2dcbb13e8d4d77bd27ce755` |
| tests/fixture-business-oracle.test.mjs | 2 | `cd9fe50f3fc2e040c8b23a19a45a1664093bcd66363af72cf01febb50dff42a4` |
| tests/fixture-outcomes.test.mjs | 1 | `2b2894eb0b927c5ea8049e7264463d140b22971151f4706b2fa8450d8b2d8f82` |
| tests/fixture-viewports.test.mjs | 2 | `7447cb84228ba1fd7cd000c1a5da8b17eecaf20bb3fa3488f730938ae0e582b8` |
| tests/fixture-resource-grants.test.mjs | 1 | `00319c40c688c1b1551457dca2fe2892794684b4ed74d0fa4356b63fe863a84e` |
| tests/sqlite-migration-gate.test.mjs | 4 | `8a783ff9cd3331bc2184a1a7b3852a6d3c9585c69b5318433ee23ae55d3fb9e7` |
| tests/ecja-applicability.test.mjs | 1 | `df92af7f3743b2d43a61780de6b82d8d86aa0fe58dc8729698211e781e7d399e` |
| tests/sqlite-recovery.test.mjs | 1 | `f474de57e410783048e11281227fc72fa6a49047ff13951705efda33d69d6e17` |
| tests/product-gate-attestation.test.mjs | 1 | `1be9db414687e039241f5102566a2e69b9c1a0388c22e316abdb152e1152d8a0` |
| tests/qbe-intake-draft.test.mjs | 3 | `233224ce23f957808df4dcd92d274dcba8705739d79ca1ffb3c887883bcd13a0` |
| tests/qbe-intake-server.test.mjs | 3 | `15d757ae113f418bbb20cc3782694e01763e9acb2c20ff3180fccba8a2b74e2e` |
| tests/publication-recovery.test.mjs | 3 | `ccde12e78ddfe8ac1804a2c19c11d8f954298941282f59384885e1356e699238` |
