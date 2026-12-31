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

## Summary field review

Client report summaries use a closed list of supported fields at the top
level and within rows, monetary evidence, retest history and visual metadata.
Publication and archival reject unknown fields before replacing prior data.
The private dashboard checks completed summaries again before displaying them.
The existing value scanner still checks the contents of supported fields.

This is a structural check. Unstructured text and images can contain information
that automated scanning cannot recognize. Review remains necessary before a
client receives a report. Adding a new summary field requires reviewing its
contents and updating the field list and tests.

## Primary delivery layout

New client deliveries use the reviewed localized premium render as both
`index.html` and `report.pdf`. The corresponding localized premium files
are retained with identical hashes. The publication and recovery paths reject
a missing or mismatched layout. Regenerate older pending packages through
the normal review process before publication. This does not bypass the
privacy scan, human approval or signed delivery requirements.
