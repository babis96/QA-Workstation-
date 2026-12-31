import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { warn, BLOCKED, botBlocked, originOf } from './helpers';
import type { Site } from './helpers';

// Προαιρετικές ρυθμίσεις των επιπλέον ελέγχων στο sites.json (όλες έχουν ασφαλείς προεπιλογές).
export type ExtraSite = Site & {
  strict?: string[];                       // suites όπου οι προειδοποιήσεις γίνονται αποτυχίες
  exposure?: boolean;                      // opt-in: παθητικός έλεγχος εκτεθειμένων αρχείων (μόνο μετά από έγκριση)
  externalLinks?: boolean | { max?: number };
  content?: { paths?: string[]; max?: number };
  a11yPages?: { paths?: string[]; max?: number };
  weight?: { paths?: string[]; budgets?: { totalBytes?: number; requests?: number; imageBytes?: number } };
  privacy?: { trackerHosts?: string[] };
  http?: { redirects?: string[]; privateStaging?: boolean };
};
export const X = (S: Site) => S as ExtraSite;

const SKIP_EXT = /\.(pdf|zip|jpe?g|png|gif|webp|avif|svg|css|js|xml|mp4|ico|json|txt)(\?|$)/i;

// Τα errors αποτυγχάνουν, τα warnings καταγράφονται ως προειδοποίηση (ή αποτυγχάνουν αν το suite είναι στο strict).
export function report(S: Site, key: string, label: string, r: { errors: string[]; warnings: string[] }) {
  const errors = [...r.errors], warnings = [...r.warnings];
  if ((X(S).strict || []).includes(key)) errors.push(...warnings.splice(0));
  if (warnings.length) warn(test.info(), `${label}: ${warnings.slice(0, 8).join(' · ')}${warnings.length > 8 ? ` (+${warnings.length - 8})` : ''}`);
  expect.soft(errors, label).toEqual([]);
}

export async function visit(page: Page, url: string): Promise<{ ok: boolean; blocked: boolean; status: number }> {
  const r = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => null);
  if (!r) return { ok: false, blocked: false, status: 0 };
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  if (BLOCKED.includes(r.status()) || await botBlocked(page)) return { ok: false, blocked: true, status: r.status() };
  return { ok: r.status() < 400, blocked: false, status: r.status() };
}

// Δείγμα σελίδων: ρητή λίστα από το sites.json ή η αρχική και οι πρώτοι εσωτερικοί σύνδεσμοί της.
export async function samplePaths(page: Page, S: Site, paths: string[] | undefined, max: number): Promise<string[]> {
  const origin = originOf(S), base = new URL(S.baseURL);
  const rel = (u: URL) => u.pathname + u.search;
  if (paths?.length) return paths.slice(0, max).map(p => { const u = new URL(p, origin); if (u.origin !== origin) throw Error('sample path outside site origin'); return rel(u); });
  const out = [rel(base)];
  const v = await visit(page, S.baseURL);
  if (v.ok) {
    const hrefs = await page.$$eval('a[href]', as => as.map(a => (a as HTMLAnchorElement).href));
    for (const h of hrefs) {
      let u: URL; try { u = new URL(h); } catch { continue; }
      if (u.origin !== origin || SKIP_EXT.test(u.pathname) || out.includes(rel(u))) continue;
      out.push(rel(u));
      if (out.length >= max) break;
    }
  }
  return out;
}
export const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
