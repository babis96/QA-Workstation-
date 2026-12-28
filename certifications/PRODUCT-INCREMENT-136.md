# Product increment 136

The [Windows diagnostic run](https://github.com/babis96/QA-Workstation-/actions/runs/52234884485)
used only a temporary synthetic directory and database. On that runner, Node
reported directory and file mode `0666` even after the directory ACL was
restricted. The Windows process had no POSIX UID. The probe successfully
restricted the ACL to the current identity and set that identity as owner.

A SQLite write transaction blocked a second process and was available again
after the first process released it. The diagnostic did not test process-kill
recovery or certify an application locking implementation. The existing native
Windows retest still failed; the diagnostic does not change its result.

The next Windows implementation needs independently reviewed ACL checks,
cross-process crash recovery, safe atomic writes and actual Windows regression
tests before the native retest can pass. No customer data was used.
