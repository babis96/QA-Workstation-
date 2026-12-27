# Exploratory QA and onboarding records

Exploratory observations and onboarding drafts are stored in private directories
outside Git worktrees. Known credentials and personal-data patterns are rejected
before writing. Discovery retains recognized platform markers and scoped URLs
instead of raw page signals. Reviews are checked against the current draft
digest. Exception decisions remain blocking and do not verify operator identity.

Uploaded PNG evidence is limited to 5 MiB, 4096 pixels per side and eight million
pixels total. The parser checks chunk CRCs, image dimensions, bounded
decompression and scanline filters. Text, EXIF, ICC and unknown chunks require
separate review and are rejected. Evidence metadata binds the tenant, order,
run, record and actual image bytes. Legacy metadata without the scope binding
requires a new private review and upload.

PNG validation cannot identify private information drawn into pixels or prove
that a screenshot came from the claimed browser. Uploaded images remain
private and independently unverified. A local operator can inspect them.
No image is automatically included in a developer handoff.
