# Product increment 032

The engineering register is 21/92 locally verified, 30 partial, 34 open
and 7 blocked. Imported FIX tasks still require separate independent or
human verification. No imported FIX task is marked done.

GitHub Actions run 51985512693 for commit b6f26fc passed all 42 mandatory
suites and 126 named tests, including the three-browser fixture and the
20 synthetic orders. The full run certifies the local fixture scope only.

New fixture receipts use evidence provenance version 2. They retain each
finding's field, source and confirmation state. The independent receipt
verifier reconstructs financial and business classifications and rejects
altered causes, sources, confidence, fingerprints or outcome summaries.
Version 1 receipts retain their earlier verification scope.

The PDF checks now compare the exact case, attempt, profile, source and
status rows extracted from both languages. The fixture delivery test also
checks these rows against the receipt. The new full browser run is pending.
FIX-006-02 and FIX-006-03 remain partial.

The stable local selection passed 39 of 42 mandatory suites and 115 named
tests. The exact TAP and hashes are in
[PRODUCT-INCREMENT-032-selected.txt](PRODUCT-INCREMENT-032-selected.txt).
The report SHA-256 is
`c49b632f6470abf6ca5136efcee2e667453c45edf1e62c98556ec8629fb91244`.
The source hash is
`0ac7ca120b3ef54c23c23bc355a596114b33e85dd64208ffcbf0aa8ae6cc13fb`
and the manifest hash is
`5a447511f3de0fb1a427eda8fc7d940769c6bd6e2c66ffd40674e50404538584`.
The source remained unchanged during the run.

Node 24 and alternative Chromium 158 were used locally. The three
Firefox/WebKit-dependent suites were excluded from the local selection.
The public standard-runner workflow must verify the new receipt version
and printed-row checks on the complete pinned browser matrix.

GitHub Actions run 51986488652 completed successfully for commit
5805e6924ca791e554659d837be64b7e72ccd26f. All 42 mandatory suites and
126 named tests passed on the pinned browser matrix. This certifies the
local fixture gate only.
