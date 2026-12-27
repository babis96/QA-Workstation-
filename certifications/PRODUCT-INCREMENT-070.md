# Product increment 070

The local fixture executor can sign each screenshot with an explicitly
provided Ed25519 recorder key. Staging requires tenant-specific public-key
trust and a maximum age for signed audits. The existing process-bound
capture check remains in place during staging.

A separate verifier checks the staged package against an externally
supplied digest and scope, verifies each screenshot signature and checks
the actual bytes. The key file is private and supplied independently of the
package. The test exercises a real three-browser fixture, the staged
package, a separate verification process and a modified signature.

Verification remains conditional on all product workflow jobs passing.
The default unsigned fixture path remains available. Production key
provisioning, rotation, human identity and other evidence formats remain
open. Individual screenshot signatures do not authenticate the full report
without a trusted package digest.
