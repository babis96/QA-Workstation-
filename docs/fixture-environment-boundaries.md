# Fixture, staging and production boundaries

The versioned boundary registry assigns a distinct runner and approval namespace
to each environment. The fixture runner accepts numeric loopback targets only.
It still requires the existing scoped fixture grant, request limits and policy.

Staging and production remain disabled in this implementation. A staging adapter
requires its own approved scope. A production runner requires a separate policy
and specific production approval. Neither can fall back to the fixture runner
or use a fixture grant. The registry describes boundaries and grants no live
access. No external request is made by the boundary evaluator.
