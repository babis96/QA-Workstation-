# Product increment 074

The legacy client-audit command binds output to a private configuration
directory. A Linux file lock serializes report writers. The state is RUNNING
before requests and COMPLETE only after the archived and current reports
are written. An interrupted or rejected run retains prior data in private recovery copies
and prevents the dashboard from presenting incomplete output as current.

Tests exercise concurrent writers, SIGKILL recovery, path and scope
rejection, and private permissions. Existing browser and privacy checks
also exercise the updated command. Certification requires all workflow
jobs to pass. In-place journey continuation and real customer acceptance
remain open.

The first CI run exposed a concurrent-writer failure and a crash-injection
fixture error. This revision forces a SQLite write transaction, avoids
extra descriptors on an existing lock database and limits crash injection
to the current report replacement.

The second CI run still allowed overlapping writers. This revision uses a
kernel file lock held by the parent process, with fail-closed behavior when
Linux `flock` is unavailable. The process-kill tests cover lock release.

The subsequent planning check caught a missing test entry in the source
trace. The trace now includes the kernel-lock test.
