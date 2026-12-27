# Product increment 015

Local fixture verification only. No live execution, sale or release is authorized.

Completed FIX-003-02 for the local intake form. The bilingual form previews scoped coverage, exclusions, price and target deadline. The server rejects excess scope, missing sessions, foreign origins and stale revisions. Signed acceptance and revocation are tested over HTTP. The accepted order plan remains non-authorizing.

18/92 FIX decisions verified (19.57%). 15 partial, 52 open and 7 blocked. The 53 phase packages are tracked separately.

Manifest SHA-256 `81a970a3f2f889a67c38141b90f219df62b1150452c7860b9e984f6b524a8333`
Source SHA-256 `74d346a3b6cf69fe1770eb9d230e812328aa9bf4006c1c0ea2e03af241193c6d`

Mandatory local suites passed with 75 named tests. Python discovery passed 8 tests. Browser tests exercised the actual local form. External identity, domain verification and protected CI remain unverified.

| Suite | Passed | TAP SHA-256 |
|---|---:|---|
| tests/phase-eh.test.mjs | 25 | `53150ea5c84b28da790ef18f575acdbeae6087b484aed4cd194f30eb22b4ed54` |
| tests/phase-eh-browser.test.mjs | 8 | `2d0617a3d46ca84b348da1262edcecd8d0124a16c5d13659531cb352b3a5e3bd` |
| scripts/check-phase-b-d.integration.test.mjs | 3 | `8cf2f7089980ba39d5f9a706357632f49df3130b98232209113a57fa5c052aa4` |
| tests/scoped-evidence.test.mjs | 2 | `2a5ad60f7e26417a634e9accae88f277b567be111bcdf2ccd26a611fc4868bed` |
| tests/privacy-boundary.test.mjs | 2 | `372328902bc7f676ec1401b92f893714078f9c34801e32628378922ee28eb1a6` |
| tests/fixture-authorization.test.mjs | 1 | `5e53a44abf1d2450c45ab8a0f0b7023b6e27d93aad5af4f2cf08a85a907f14d6` |
| tests/shared-browser-budget.test.mjs | 3 | `da255da7213417ba644069122a7d0b16ba67bdc6974ca16c6754b2fea687337f` |
| tests/product-gate-verifier.test.mjs | 1 | `30f1a2e661024eb8f7cf5d66f0987584caa8c67d600cde6e8e31312b5957a6be` |
| tests/ecja-specifications.test.mjs | 2 | `486e606e7a8892e2653f84a6307b3dc7379c6710b9bdda7ee03f3b5e7ffe598b` |
| scripts/check-competitive-ecja-plan.test.mjs | 1 | `158cfb81a1ac44a6506844074494445d71db2a905d81084a41cffb429e335778` |
| tests/ecja-t013.test.mjs | 1 | `ce649e499166ad58c8bc8cfc0876b3a5f424a580e7525ed776043c7272b8ffff` |
| tests/ecja-execution-plan.test.mjs | 2 | `8d590a3a59dfcbb1151bc86abfc1f793d50b9ab7411c548950b1de4ad993cde3` |
| tests/ecja-review-evidence.test.mjs | 2 | `86074f836b45ea60a3956ece2329d2ba3fc8d5795671c854334bf692eda3012e` |
| tests/ecja-batches.test.mjs | 3 | `4f26aa209f9668b17fc418da97f1e8233b597f837cd77df6e1e92f82a92ff182` |
| tests/fixture-business-oracle.test.mjs | 2 | `59aea2c9bb95f115f8aa607f0530b25cc608a5c34636d94506cfd445d444dfd0` |
| tests/fixture-outcomes.test.mjs | 1 | `5d08ba863512e88e693864d6ec87a1473cdd3e1b1c81428417c2810df739046a` |
| tests/fixture-viewports.test.mjs | 2 | `a4746535852f3f2adb8a0f0252f3845acc435eecafcab68819b620a3a2554949` |
| tests/fixture-resource-grants.test.mjs | 1 | `94e4787ac0b39617007009db138b5e54f7224bfa339214e6ba200ce38ff69ac1` |
| tests/sqlite-migration-gate.test.mjs | 4 | `748589946681aa5ab476e05fac4d84df4493c72103082bad77c326e1c71b8abd` |
| tests/ecja-applicability.test.mjs | 1 | `8cad780875188c8347652b5d0319c648f8cdeaf24028fb5d8311869b67d6c0f2` |
| tests/sqlite-recovery.test.mjs | 1 | `89899e208c3dc4c70677139cf97c80b90f7b1411beb832f6d3b16cd0616fa8fa` |
| tests/product-gate-attestation.test.mjs | 1 | `56357db2ac715b2c3fc5165ef69806e16201d3a2645df5a1950dc19d8ea39691` |
| tests/qbe-intake-draft.test.mjs | 3 | `22efce7c1dac210630844aa4e7899d0932d7f90e0719b3609d84c6d84dc2a77d` |
| tests/qbe-intake-server.test.mjs | 3 | `b8fee1f9231da949267d7bd2f9700ff47dbcd9ba3e4140270929cee432f6c3c9` |
