# Product increment 109

The run for increment 108 failed because the scoped gate listed one name for a
six-test file. The manifest now lists all six tests. The failed run supplies no
independent certification.

Private multi-file exports now stage and sync all parts under a directory
lock. Recovery rolls back uncommitted links only when they identify the
staged inodes and preserves committed files. A substituted committed target
stops recovery. Tests kill actual writers in seven publication phases and
exercise replacement and collision cases. Separate file names can be visible
during publication, so readers must verify the complete bundle.

Signed screenshot receipts now check PNG structure during sealing and after
signature and byte verification. Invalid CRCs, text and EXIF chunks, malformed
image data and trailing bytes are rejected even with a valid trusted signature.
The same structural check applies to local fixture captures. This check cannot
identify private information drawn into otherwise valid pixels.

Local targeted tests passed. Browser-dependent tests and all nine previously
scoped claims require a fresh independent CI run. The 60-route execution
review remains pending until matching primary and independent receipts exist.
External authorization, production trust enrollment and human approval remain
unverified.
