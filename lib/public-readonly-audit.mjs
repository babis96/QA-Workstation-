// Fixed, unauthenticated, read-only observations. No arbitrary URLs or browser actions.
export const TARGETS = Object.freeze([
  "https://www.unieuro.it/online/",
  "https://www.unieuro.it/online/volantino-fuoritutto"
]);
const MAX_BYTES = 2 * 1024 * 1024;
const allowed = new Set(TARGETS);
const encoder = new TextEncoder();
const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
function check(id, status, detail) { return { id, status, detail }; }
async function readBounded(response) {
  if (!response.body) return { bytes: new Uint8Array(), truncated: false };
  const reader = response.body.getReader(), parts = [];
  let size = 0, truncated = false;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const take = Math.min(value.length, MAX_BYTES - size);
      if (take) { parts.push(value.slice(0, take)); size += take; }
      if (take < value.length || size === MAX_BYTES) {
        truncated = true; await reader.cancel(); break;
      }
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) { bytes.set(part, offset); offset += part.length; }
  return { bytes, truncated };
}
function hasCartLink(html, base) {
  const anchors = html.matchAll(/<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi);
  for (const m of anchors) {
    try {
      const u = new URL(m[1] ?? m[2] ?? m[3], base);
      if (u.origin === "https://www.unieuro.it" && u.pathname.replace(/\/$/, "") === "/online/cart") return true;
    } catch {}
  }
  return false;
}
export async function inspectPage(target, fetcher = fetch) {
  if (!allowed.has(target)) throw Error("TARGET_NOT_ALLOWED");
  const started = Date.now(), observedAt = new Date().toISOString();
  const result = { url: target, observedAt, httpStatus: null, elapsedMs: 0, bytes: 0,
    sha256: null, truncated: false, checks: [] };
  try {
    const signal = AbortSignal.timeout(12000);
    let current = target, response;
    for (let hop = 0; hop <= 2; hop++) {
      response = await fetcher(current, { method: "GET", redirect: "manual", credentials: "omit", signal });
      if (![301,302,303,307,308].includes(response.status)) break;
      const location = response.headers.get("location");
      await response.body?.cancel();
      let next;
      try { next = new URL(location, current); } catch { break; }
      if (!location || !allowed.has(next.href) || hop === 2) {
        result.httpStatus = response.status;
        result.checks.push(check("HTTP", "INCOMPLETE", "Redirect outside the approved scope or redirect limit reached."));
        return result;
      }
      current = next.href;
    }
    result.httpStatus = response.status;
    if ([401,403,429].includes(response.status)) {
      await response.body?.cancel();
      result.checks.push(check("HTTP", "INCOMPLETE", "Access restricted or rate limited. No retry attempted."));
      return result;
    }
    result.checks.push(check("HTTP", response.ok ? "PASS" : "FAIL", "HTTP " + response.status));
    if (!response.ok) { await response.body?.cancel(); return result; }
    const contentType = response.headers.get("content-type") || "";
    if (!/\b(?:text\/html|application\/xhtml\+xml)\b/i.test(contentType)) {
      await response.body?.cancel();
      result.checks.push(check("HTML", "INCOMPLETE", "Response is not identified as HTML."));
      return result;
    }
    const { bytes, truncated } = await readBounded(response);
    result.bytes = bytes.length; result.truncated = truncated;
    result.sha256 = hex(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
    const html = new TextDecoder().decode(bytes);
    const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g," ").trim().slice(0,160);
    result.title = title || null;
    result.checks.push(check("TITLE", title ? "PASS" : truncated ? "INCOMPLETE" : "FAIL",
      title ? "HTML title: " + title : "No title found in the inspected HTML."));
    if (target === TARGETS[0]) {
      const found = hasCartLink(html, target);
      result.checks.push(check("CART_LINK", found ? "PASS" : truncated ? "INCOMPLETE" : "FAIL",
        found ? "Cart link present in HTML." : "Cart link not found in inspected HTML. JavaScript may render it later."));
    }
    if (truncated) result.checks.push(check("BODY_LIMIT", "INCOMPLETE", "Only the first 2 MiB were inspected and hashed."));
  } catch {
    result.checks.push(check("FETCH", "INCOMPLETE", "Network, timeout or response-read error."));
  } finally { result.elapsedMs = Date.now() - started; }
  return result;
}
export async function runPublicAudit(fetcher = fetch) {
  const pages = [];
  for (const target of TARGETS) pages.push(await inspectPage(target, fetcher));
  const checks = pages.flatMap(p => p.checks);
  const status = checks.some(c => c.status === "FAIL") ? "FAIL" :
    checks.some(c => c.status === "INCOMPLETE") ? "INCOMPLETE" : "PASS";
  return { version: 1, scope: "public-read-only", status, pages,
    releaseAuthorized: false, certification: "NOT_PERFORMED" };
}
