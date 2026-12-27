'use strict';
// ΤΒ-022 / ΤΒ-023 / ΤΒ-033 · Κλείσιμο εκκρεμοτήτων: μάσκες screenshot, email payload και έλεγχος κλεισίματος issue/Jira.

function buildScreenshotMaskPlan({ artifactId, regions = [] } = {}) {
  const masks = (regions || []).map((r, idx) => ({
    id: r.id || `mask-${idx + 1}`,
    kind: r.kind || 'pii',
    x: Number(r.x ?? 0),
    y: Number(r.y ?? 0),
    width: Number(r.width ?? 0),
    height: Number(r.height ?? 0),
    mode: 'blur-box',
  }));
  return { artifactId, maskCount: masks.length, masks, rawPiiExposed: false };
}

function buildEmailAlertPayload({ to, subject, severity = 'medium', items = [] } = {}) {
  const lines = (items || []).map(i => `- [${i.severity || severity}] ${i.title || i.id}`);
  return {
    to,
    subject: `[QA ${String(severity).toUpperCase()}] ${subject || 'Ειδοποίηση ευρημάτων'}`,
    text: lines.join('\n'),
  };
}

function canCloseFinding(entry, { cleanRecheck = false } = {}) {
  if (!entry) return { allowed: false, reason: 'λείπει το εύρημα' };
  if (entry.status !== 'fixed' && !cleanRecheck) {
    return { allowed: false, reason: 'απαιτείται καθαρός επανέλεγχος πριν το κλείσιμο' };
  }
  if (!cleanRecheck) {
    return { allowed: false, reason: 'δεν υπάρχει επιβεβαιωμένος καθαρός επανέλεγχος' };
  }
  return { allowed: true, reason: 'επιβεβαιωμένος καθαρός επανέλεγχος' };
}

function buildTrackerSyncPayload({ provider = 'github', fingerprint, entry } = {}) {
  const title = `[${entry.severity}] ${entry.title}`.slice(0, 120);
  const marker = `qa-fingerprint:${fingerprint}`;
  if (provider === 'jira') {
    return {
      provider: 'jira',
      fields: {
        summary: title,
        labels: ['qa-finding', entry.severity],
        description: `${marker}\nStatus: ${entry.status}\nReopened: ${entry.reopened || 0}`,
      },
    };
  }
  return {
    provider: 'github',
    title,
    labels: ['qa-finding', entry.severity],
    body: `<!-- ${marker} -->\nStatus: ${entry.status}\nReopened: ${entry.reopened || 0}`,
  };
}

module.exports = {
  buildScreenshotMaskPlan,
  buildEmailAlertPayload,
  canCloseFinding,
  buildTrackerSyncPayload,
};
