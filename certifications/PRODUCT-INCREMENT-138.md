# Private record read hardening

The bounded reader now checks the opened file and named path before and after
reading. It rejects changed identity, size or timestamps and reads at most the
observed size plus one byte. Protected JSON reads and private writes require an
owner-only directory and owned files. The existing bounded reader still admits
public templates used by the dashboard.

Local private-record regression tests passed. The wider private test sweep
reported six failures, including missing Playwright browser binaries and the
source-bound export inventory before it was refreshed. CI must independently
replay the changed tree before any affected scoped checkpoint is re-certified.
This increment provides no Windows, WSL, live customer or external approval.
