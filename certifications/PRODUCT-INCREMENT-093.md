# Product increment 093

The local fixture progress screen now displays separate expected, unexpected
and skipped counts, the outcome category, last update and terminal reason.
A failed poll clears stale data. Responses started before stop, recovery or
a newer refresh cannot overwrite the newer snapshot. A progress value of 100%
means all steps were recorded, including skipped steps.

Client summary publication, archive and private dashboard reads now reject
unknown fields at the top level and in supported nested structures. Existing
value privacy checks remain in place. The tests use unique synthetic markers
and verify that a rejected publication preserves the prior report.

Local evidence covers 27 targeted Node tests, 14 named supplemental tests and
83 Python tests. The supplemental receipt explicitly records a dirty
worktree. The full local QBE suite passed 118 of 141 tests. The 23 failures
include unavailable Playwright browser executables and dependent browser
assertions. A separate browser-dependent PDF test also could not launch.
These results do not establish independent certification.

[Targeted Node log](evidence/QA-0364-0365-targeted-local.log)
[Supplemental local log](evidence/QA-0364-0365-scoped-local.log)
[Python log](evidence/QA-0364-0365-python-local.log)

FIX-002-04, FIX-002-05, FIX-007-02, FIX-007-04 and FIX-007-29 remain
partial. Unstructured text, arbitrary raster content, other output paths and
full customer operator workflows still require review. The screen does not
resume uncertain actions in place. QA-0364 and QA-0365 await independent
verification. No live customer actions, payments or publication were performed.
