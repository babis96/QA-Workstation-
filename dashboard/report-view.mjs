import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { evaluateReportContract, validSlug } from './report-contract.mjs';

export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
const escape = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function loadReport(base, slug) {
  if (!validSlug(slug)) return null;
  try {
    const dir = path.join(base,slug);
    const cfg = read(path.join(dir,'client-config.json'));
    const raw = read(path.join(dir,'reports','client-summary.json'));
    const clientName = raw.client?.name ?? raw.client ?? raw.clientName;
    const baseUrl = raw.baseUrl ?? raw.client?.url;
    const measuredAt = raw.timestamp ?? raw.measuredAt;
    if (cfg.slug !== slug || (raw.slug ?? slug) !== slug || clientName !== cfg.name ||
        !baseUrl || baseUrl !== cfg.baseUrl || !Number.isFinite(Date.parse(measuredAt)) ||
        (raw.rows != null && raw.checks != null)) return null;
    const contract = evaluateReportContract({...raw,slug,expectedSlug:slug,clientName,baseUrl,measuredAt});
    if (!contract.exportAllowed) return null;
    let image = null;
    if (raw.referenceHash) {
      const file = path.join(dir,'visual-baseline','desktop-home.png');
      if (fs.existsSync(file)) {
        const bytes = fs.readFileSync(file);
        if (digest(bytes) === raw.referenceHash && bytes.length > 24 &&
            bytes.subarray(0,8).toString('hex') === '89504e470d0a1a0a') image = bytes;
      }
    }
    return {contract,clientName,baseUrl,run:raw.runId || measuredAt,image};
  } catch { return null; }
}

export function renderReport({contract:c,clientName,baseUrl,run,image}) {
  const issues = c.checks.filter(row=>row.status !== 'PASS' || ['BLOCKER','CONDITION'].includes(row.severity));
  const fields = {
    name:clientName,url:baseUrl,time:c.measuredAt,run,id:c.reportId,
    completed:c.completed,pending:c.counts.total-c.completed,reason:c.policyReason,
    decision:c.policyDecision,approval:c.acceptanceStatus,coverage:c.coverageLabel,
    scope:c.checks.map(r=>r.id).join(', '),...c.counts
  };
  const markup = {
    actions:issues.slice(0,3).map(r=>'<div class="action-row"><strong>'+escape(r.id)+'</strong><span>'+escape(r.observation || r.status)+'</span></div>').join('') || '<p>No recorded exceptions.</p>',
    matrix:c.checks.map(r=>'<tr>'+[r.id,r.status,r.http,r.latencyMs,r.observation].map(v=>'<td>'+escape(v)+'</td>').join('')+'</tr>').join(''),
    verification:issues.map(r=>'<p><b>'+escape(r.id)+'</b> · '+escape(r.severity || r.status)+' — Confirm the expected result and repeat this check on the target build.</p>').join('') || '<p>'+escape(c.policyReason)+'</p>',
    image:image ? '<figure><img alt="Client reference capture" src="data:image/png;base64,'+image.toString('base64')+'"><figcaption>Reference only · '+image.readUInt32BE(16)+' × '+image.readUInt32BE(20)+' px</figcaption></figure>' : '<p>No verified reference attached to this run.</p>'
  };
  return fs.readFileSync(new URL('./report.html',import.meta.url),'utf8')
    .replace(/\{\{(\w+)\}\}/g,(_,key)=>markup[key] ?? escape(fields[key]));
}
