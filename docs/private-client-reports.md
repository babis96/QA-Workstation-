# Private client reports

The legacy client-audit command writes reports beside the explicitly supplied
client configuration. Its directory must be private, owned by the operator,
outside a Git worktree and free of symlinks. The reports directory follows
the same rules.

A Linux file lock serializes writers. The `flock` command is required in WSL or Linux. The state file is marked RUNNING before
requests and COMPLETE only after the archived and current reports are
written. Before replacing current files, the writer saves private recovery copies.
An interrupted or rejected run leaves prior data available for recovery, and
the dashboard hides incomplete output until a new run completes. A later
run can acquire the lock after a killed process exits. Historical reports
remain available in the private runs directory.

The report command prints a verdict only. Existing directories with unsafe
permissions or symlinks require operator review.
