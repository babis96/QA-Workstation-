# First-client requirement review packets

Print a packet for selected original requirements or all 432 routed originals.

```bash
python3 scripts/qa-first-client-packet.py --ids APQA-001 FIX-002-09
python3 scripts/qa-first-client-packet.py --all > /tmp/qa-first-client-packets.json
```

The packet records the original acceptance statements and revision, the routed
work package, validated source and log hashes, named witnesses and remaining
work. Missing, stale or invalid candidates have no usable witness. An aggregate
baseline is identified separately. A named witness is a review starting point.
It does not establish semantic acceptance or grant certification.

The report includes the Git commit, tree, worktree cleanliness and a canonical
SHA-256. Use `--expect SHA256` to reject a changed or dirty packet. The command
is read-only. Independent reviewers must inspect the original acceptance and
perform the existing authorized verification process separately. Keep any
review output outside the worktree when it contains private information.
