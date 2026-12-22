import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { scheduleClients, runReservedClient } = require('../lib/client-scheduler.cjs');

export const listScheduledClients = (engagementsDir) =>
  fs.existsSync(engagementsDir)
    ? fs.readdirSync(engagementsDir, { withFileTypes: true })
        .filter((d) => d.isDirectory() && fs.existsSync(path.join(engagementsDir, d.name, 'client-config.json')))
        .map((d) => d.name)
    : [];

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}

function appendJsonl(file, obj) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify(obj) + '\n', 'utf8');
}

export function acquireLock(lockFile, ttlMs = 15 * 60 * 1000) {
  fs.mkdirSync(path.dirname(lockFile), { recursive: true });
  if (fs.existsSync(lockFile)) {
    const stat = fs.statSync(lockFile);
    if (Date.now() - stat.mtimeMs < ttlMs) return false;
    fs.rmSync(lockFile, { force: true });
  }
  fs.writeFileSync(lockFile, JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }), 'utf8');
  return true;
}

export function releaseLock(lockFile) {
  fs.rmSync(lockFile, { force: true });
}

export function planScheduledRuns(engagementsDir, { now = new Date() } = {}) {
  const slugs = listScheduledClients(engagementsDir);
  const clients = slugs.map((slug) => {
    const cfg = readJson(path.join(engagementsDir, slug, 'client-config.json'), {});
    const sched = readJson(path.join(engagementsDir, slug, 'schedule.json'), {});
    const planFile = path.join(engagementsDir, slug, 'test-plan.json');
    const planHash = fs.existsSync(planFile)
      ? crypto.createHash('sha256').update(fs.readFileSync(planFile)).digest('hex').slice(0, 12)
      : 'no-plan';
    return { id: slug, slug, priority: sched.priority || cfg.priority || 'normal', window: sched.window || null, planHash };
  });
  return scheduleClients(clients, { now });
}

// QBE execution entry: callers must provide trusted, operator-approved policy.
export async function executeScheduledQbe({store,scope,token,request,limits,execute}) {
  return runReservedClient({store,scope,token,request,limits,execute});
}

export function runSchedulerOnce({
  engagementsDir = path.join(process.cwd(), 'engagements'),
  logFile = path.join(process.cwd(), 'artifacts', 'scheduler-runs.jsonl'),
  lockFile = path.join(process.cwd(), 'locks', 'scheduler.lock'),
  dryRun = true,
} = {}) {
  if (!acquireLock(lockFile)) {
    const entry = { ts: new Date().toISOString(), status: 'SKIPPED_LOCKED', dryRun };
    appendJsonl(logFile, entry);
    return entry;
  }
  try {
    const slot = new Date().toISOString().slice(0, 13);
    const { queued = [], deferred = [] } = planScheduledRuns(engagementsDir);
    const results = queued.map((c) => {
      const slug = c.slug || c.clientId || c.id;
      const idempotencyKey = crypto.createHash('sha256').update(`${slug}:${slot}:${c.planHash}`).digest('hex').slice(0, 16);
      const tenantLock = path.join(engagementsDir, slug, '.qa-lock');
      if (!acquireLock(tenantLock)) {
        return { slug: slug, idempotencyKey, status: 'SKIPPED_TENANT_LOCKED' };
      }
      try {
        return { slug: slug, idempotencyKey, status: dryRun ? 'DRY_RUN_QUEUED' : 'BLOCKED_REQUIRES_RESERVED_EXECUTOR' };
      } finally {
        releaseLock(tenantLock);
      }
    });
    const entry = { ts: new Date().toISOString(), slot, dryRun, queued: results, deferredCount: deferred.length };
    appendJsonl(logFile, entry);
    return entry;
  } finally {
    releaseLock(lockFile);
  }
}

if (import.meta.url === `file://${path.resolve(process.argv[1] || '').replaceAll('\\', '/')}`) {
  const dryRun = !process.argv.includes('--apply');
  console.log(JSON.stringify(runSchedulerOnce({ dryRun }), null, 2));
}
