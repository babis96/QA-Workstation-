# Product increment 092

The [previous CI run](https://github.com/babis96/QA-Workstation-/actions/runs/52135418246)
failed in the PDF JavaScript test. Its WooCommerce job succeeded, and its
independent job was skipped. The earlier independent run 52131100748 remains
valid for its own tree only.

The local fixture order now derives quantities from its accepted intake and
checks the entire quote against that intake. It rejects foreign scope, changed
quotes, excessive quantities and changes during preflight. Existing onboarding
records with a different quote scope are refused. Direct loopback test harnesses
use their synthetic case quantities.

The PDF guard additionally rejects encoded active-action names, forms and
compressed object streams. Its conservative scan can reject matching names
inside strings and streams.

Nine named supplemental tests passed locally across three suites. Both CI
jobs now run the supplemental suites and reject missing, skipped or failed
results. The original pinned mandatory manifest remains unchanged.
The Python regression suite passed 82 tests locally. The full local QA
Business Engine suite could not pass because Playwright browser executables
are absent in this environment. The local supplemental receipt explicitly
marks the worktree as dirty and is not independent certification.

[Scoped local log](evidence/QA-0361-0363-scoped-local.log)
and [Python local log](evidence/QA-0363-python.log).

FIX-003-05, FIX-003-06, FIX-003-07 and FIX-003-09 are temporarily partial because
the service source changed after their independent certification. The scoped
proof checker prevents restoring them until a new independent CI run is
recorded. FIX-003-01 and FIX-003-08 also await independent verification.
No live customer operation, payment or publication was performed.
