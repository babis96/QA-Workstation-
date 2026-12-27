# Private visual and comparison records

Visual captures and comparison ledgers require an operator-owned private
directory outside a Git worktree. Writers use a Linux kernel file lock through
the flock command. The command must be available in Linux or WSL.

A visual capture records RUNNING before accessing the fixture. The client
audit attaches a reference or comparison only after COMPLETE and after
checking scope, PNG structure, dimensions and file digests. A failed or killed
capture leaves its previous files available for inspection and suppresses
them as current evidence. Existing unsigned references remain local fixture
evidence and require independent trust provisioning for production use.

Comparison writes hold the lock across reading the prior ledger, calculating
the new state and atomically replacing the private file. A failed computation
leaves the previous ledger unchanged. Read-only comparisons do not write it.
