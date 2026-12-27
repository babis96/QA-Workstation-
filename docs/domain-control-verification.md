# Domain control verification

A trusted domain verifier issues a signed, random DNS TXT challenge bound to
the tenant, order, run, domain, draft digest and revision. The domain operator
publishes the token from the challenge at its `queryName`. The verifier then
resolves that exact TXT name and signs the observation. Unrelated TXT records
are never included in the source evidence.

The verifier uses the system DNS resolver. A successful response proves
control as observed by that resolver at that time. The verifier's Ed25519 key
must be independently enrolled as a `domain-verifier` for the tenant and
origin in the private intake trust registry. Representative authorization
requires a separately enrolled `authorized-representative` signature bound
to the domain proof. Domain control alone grants no execution permission.

Run the commands on the authorized verifier host. Request, key, challenge and
output files must be owned and private, outside a Git worktree. The request
contains `scope` and `draft` with the exact `domain`, `digest` and `revision`.
The key file contains `signerId` and the Ed25519 `privateKey` in PEM form.

```sh
node scripts/qa-domain-control.mjs issue --request /private/request.json --key /private/key.json --out /private/challenge.json --ttl-ms 3600000
node scripts/qa-domain-control.mjs verify --request /private/request.json --key /private/key.json --challenge /private/challenge.json --out /private/proof.json
```

The operator shares only the challenge token and DNS name with the domain
owner. The proof file contains the signed `domainProof` and base64
`domainSource` for the intake API. The representative must sign a separate
acceptance bound to that proof. Challenges expire within 24 hours and the
resulting proof expires within 10 minutes. Historical checks verify the
recorded signed observation without querying current DNS.

Previously accepted opaque domain-source bytes cannot be used for new
acceptances or independently verified history. Re-verify the domain and
obtain a fresh representative acceptance. Real verifier and representative
enrollment remains an operator responsibility.
