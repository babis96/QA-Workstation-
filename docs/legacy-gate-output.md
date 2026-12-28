# Legacy gate report output

API contract, performance and local AI evaluation gates accept an optional
absolute `--out` path directly inside the private directory selected by
`QA_PRIVATE_LEGACY_OUTPUT_ROOT`. The directory must exist and be owned by the
operator. Existing paths and symlinks are rejected before the gate runs.
Reports are checked for private content before console or file output and
are created exclusively with private permissions.

The performance self-test and reserved fixture requests are bounded to 100
requests and 10 concurrent workers. The AI evaluation reads only bounded
fixture files under the repository fixtures directory. It does not call an
AI service. Tests exercise local gates and output rejection without live
requests or paid calls.
