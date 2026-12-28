# Product increment 017

Integrated the operational backlog protocol and local publication recovery. The local engineering register has 19/92 verified checkpoints (20.65%). Operational FIX completion remains 0/92 because independent verification is pending.

QA-0203 and QA-0206 were submitted for independent review. The protocol lint passes for 314 tasks. No reviewer signature was generated.

Manifest SHA-256 `49cbd6303aab2204420c5bc4e9e6ebb3c43f40ac2da1eb002eb551d122243f6c`
Source SHA-256 `ebcf15687513a79f8d3b9723f8faddc131c93d7179aea8cce867db6d75330468`

78 named local Node tests and 18 Python tests passed. The Python checks include pinned Git provenance and protocol signature rejection. Protected CI and live delivery remain unverified.

| Suite | Passed | TAP SHA-256 |
|---|---:|---|
| tests/phase-eh.test.mjs | 25 | `f1f94a05cfb89184de3d8f11f937177650af3e739395a0e82d573a5baceafbf2` |
| tests/phase-eh-browser.test.mjs | 8 | `e8e5b313780e26172b38f244f73c73367d3e0395cd3b1d4fc8be47a6b23bace2` |
| scripts/check-phase-b-d.integration.test.mjs | 3 | `e503b094c7d41d075a7c5be196d5b7002073384a095ae9b0d1f3bee6dedabcfb` |
| tests/scoped-evidence.test.mjs | 2 | `518ebe0f036fac0ce2c2b53e8ed382d63fdb146a3820b76a436e138a8a29edfa` |
| tests/privacy-boundary.test.mjs | 2 | `91b2912efe68fff27a24f2e7c67c50a08380058c61d3b63f8d0fb8d468f6d98f` |
| tests/fixture-authorization.test.mjs | 1 | `af80c905620451ba609814e23ef9b5f209d3d35ca64114e958879ab5ce8c1047` |
| tests/shared-browser-budget.test.mjs | 3 | `ab79826da00beb1c27bb9bc9bf726ea42200f37299924712907920bfe7f169b4` |
| tests/product-gate-verifier.test.mjs | 1 | `a8317c3c90479c787915d195f691459f7ed542d3dc6df1ae3b1978c10d403402` |
| tests/ecja-specifications.test.mjs | 2 | `b6c10f0b14c824b5035dd639cd0e9a78046c8b5ada6acdff9a326345563fdb0a` |
| scripts/check-competitive-ecja-plan.test.mjs | 1 | `34074efb3a2ecdf30266aa138d3d19fced1851cea7527216a0108ae7a731702a` |
| tests/ecja-t013.test.mjs | 1 | `666da70fa9db49b1ac124418ab8fc20dc219bfee2d355a768ea14df736a358e8` |
| tests/ecja-execution-plan.test.mjs | 2 | `ab4e4deda77da360068f539af40b3b67c360b8e8129efe87cc1ce811aff3b268` |
| tests/ecja-review-evidence.test.mjs | 2 | `6108ce5ca78a6cdb1b1d559d3b812381538c67639a804c20e8d468ae86b3fd58` |
| tests/ecja-batches.test.mjs | 3 | `f510853dbfcf1ef0dd91fbf7b145a8e0b1432993aad63516de0f0a1ecc2be7b3` |
| tests/fixture-business-oracle.test.mjs | 2 | `8bc405df244123d87750a44a76b9da48a5baba0d57c2beac3fee29d98e702974` |
| tests/fixture-outcomes.test.mjs | 1 | `bdf5e642070515f5af26c38e63d4da3ff9f5042fc717bc9daabf4c1395a010d5` |
| tests/fixture-viewports.test.mjs | 2 | `fa0ea752ae0a4189f63376add5e30eb71f08589f91505d90bab07d11de539522` |
| tests/fixture-resource-grants.test.mjs | 1 | `c2c7f2e7097a850b26a62eb9dccb0a037486e229a9c482a321fc7082c7dc20b7` |
| tests/sqlite-migration-gate.test.mjs | 4 | `bc124a28400f3157600a1e0f488c88ffc08e90d04b7ee27fdd8d5344ebe419fa` |
| tests/ecja-applicability.test.mjs | 1 | `aaeefbb7a871f00243f620dff20f7d5a9a2900ecaf78e2ec2ba99954160a4fe3` |
| tests/sqlite-recovery.test.mjs | 1 | `df3ea400b9e93d68eb59663cc22199618a72db768c8d196c78eb3248124eeffd` |
| tests/product-gate-attestation.test.mjs | 1 | `dec4f64ea0f1ba6af1ecc436464c92c7ac6beb8cae598580e41a8b1163837722` |
| tests/qbe-intake-draft.test.mjs | 3 | `a55b91d2c2b18807d702d9029d2d56d5a7ae9b8ad31a4a8ee7ba7eece16581e1` |
| tests/qbe-intake-server.test.mjs | 3 | `e6da1d3fbd3b8d5e51676e46fd083288bc76a4101dde5fdf9dd8f697b75df5dc` |
| tests/publication-recovery.test.mjs | 3 | `9253a9315c24e81b8f0b7d9ff44141bbda30c0ee86b265823b7886ebf42bfeaf` |
