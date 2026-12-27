# Private export recovery

Each legacy private export is published from a private transaction directory
inside its selected output root. A kernel lock on the directory serializes
writers and recovery. The writer syncs the intent and payload before linking
the completed file into its final name without replacement.

The next export, or an explicit call to `recoverPrivateExports(root)`, removes
abandoned transaction files. A published destination is never removed.
Recovery accepts only the reserved versioned directory name, owned private
files and the expected intent. Unexpected entries, links or ownership stop
recovery for operator review. A payload linked to a destination is removed
only when the destination identifies the same inode.

The Linux `flock` utility and directory locking are required. The exporter
fails closed when the lock cannot be obtained. Legacy `.pending-*` files from
older versions are not automatically deleted because they lack a bound intent.
Multi-file bundles use a separate locked transaction. The writer stages and
syncs every file, links destinations without replacement, and records a
commit marker after syncing the destination directory. Recovery rolls back
uncommitted links only when they still identify the staged inode. Committed
files are preserved. A replaced or unsafe file stops recovery for review.

Multiple destination names may be visible during publication. Consumers must
verify the complete bundle and its receipts before use. The transaction
recovers interrupted publication on the next export or explicit recovery.
