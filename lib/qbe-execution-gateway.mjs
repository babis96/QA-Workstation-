// Fail-closed admission for external execution. Local fixtures remain separate.
export function assertFixtureTarget(value) {
  const u=new URL(value);
  if (!['http:','https:'].includes(u.protocol)||u.username||u.password||!['127.0.0.1','[::1]'].includes(u.hostname)) throw Error('QBE_EXTERNAL_EXECUTION_BLOCKED');
  return u;
}
export function assertLocalPilotSites(sites) {
  if (!Array.isArray(sites)||!sites.length) throw Error('QBE_INVALID_FIXTURE_SITES');
  for(const site of sites) assertFixtureTarget(site.baseUrl);
}
