# Independent product verification

The public standard-runner workflow has two jobs. The first runs the pinned
mandatory suites and checks their receipts. The second uses a fresh runner,
checks the Git commit, parent and tree against the push event and first job,
independently checks every source file and the historical manifest digest, and
reruns every mandatory suite using a Python TAP parser.

The second job generates its own receipt in a temporary directory and removes
the directory on completion. It compares source and manifest identity with the
first job. The two receipt hashes can differ because test timings differ.
No artifact is uploaded by this job.

A successful run proves the specified local tests on that commit. It does not
grant customer execution or release approval. A protected, independently
approved manifest and external review of workflow changes are still required
for a trusted release decision. A push containing multiple commits or a merge
commit requires a separately reviewed workflow change because the current
check expects one parent equal to the push's previous head.
