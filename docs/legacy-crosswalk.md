# Historical decision crosswalk

The pinned source inventory is in `config/product-legacy-sources.json`. The
generated crosswalk is in `config/product-legacy-crosswalk.json`. It keeps
workstation TB and competitive TB, REPORT-TB, the two CP streams and launch L
separate. Planning phases, product phases and FIX scenario aliases have
separate indexes. An identical number or letter does not establish equivalence.

The report records 114 source-defined entries and 23 reference-only TB entries.
Links to the 200 current requirements and 92 FIX decisions are textual
candidates. Multiple possible targets are marked ambiguous. Review original
acceptance criteria before treating any candidate as an equivalent decision.
The source definitions and their line numbers are pinned to Git commits and
checked by SHA-256. Three sources from divergent history have byte-identical
tracked snapshots, checked against the original hashes.

Run `node scripts/audit-legacy-crosswalk.mjs --check` to validate the report.
Use `--print` to emit a fresh report for review. The check needs the pinned
Git history. The standard verification workflow checks out full history.

## Historical implementation evidence

The 23 workstation entries TB-036 through TB-058 remain reference-only as
acceptance definitions. `config/product-legacy-implementation.json` separately
links each entry to the branch and commit named in the pinned business design.
Each observed source blob matches a file in a reachable ancestor commit.
The independent audit verifies the design hash, branch reference, Git blob
SHA-1, SHA-256 and ancestry. When the original branch commit is available in
the checkout, it also compares that source blob. An unavailable branch object
is reported as unavailable.

Run `python3 scripts/legacy_implementation_audit.py` from a full Git checkout.
These links establish historical artifact identity. They do not establish that
a current requirement has equivalent behavior or that acceptance has passed.

## Reviewed namespace map

`config/product-legacy-resolved-map.json` records 498 textual references across
the 200 requirements, 92 decisions and 53 packages. Four references to TB-015
have two historical namespace candidates. Their source context identifies the
workstation pilot, delivery and retest, while the competitive entry concerns
localization. The review records pin each source context by SHA-256.

Legacy namespaces, planning phases, product packages, FIX groups and scenario
aliases have separate indexes. The mapping establishes which historical
reference was meant. It does not certify equivalent implementation or real
customer acceptance. Run `python3 scripts/legacy_resolution.py` to validate it.
