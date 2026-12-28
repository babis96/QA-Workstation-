# Recovery of stalled local fixture runs

The local progress screen offers recovery after 60 seconds without a progress
update. A stale timestamp does not prove that the worker has stopped. The
operator must explicitly confirm recovery. An authenticated same-origin request
carries the fingerprint of the observed snapshot.

The store checks the snapshot again in a SQLite write transaction. Recovery
revokes the exact prior execution grant and marks the run failed with
`WORKER_LOST`. Previously recorded events remain available. A late worker
cannot append progress or obtain new authorization for that grant. A request
already in flight cannot be recalled.

Recovery never replays an uncertain action. The existing restart flow requires a
separately approved, read-only local fixture run with a new run identifier.
External customer operations and in-place continuation remain outside this
mechanism. The local session token authenticates access to the interface and
does not establish the identity of a human reviewer.

The screen shows the last update, terminal reason and counts of expected,
unexpected and skipped steps. Each event also shows its outcome category.
A failed poll clears the displayed snapshot. A response started before a
stop or recovery cannot replace the newer snapshot. A 100% progress value
counts recorded steps and does not imply that they passed.
