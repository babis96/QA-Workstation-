import {readPrivateJson} from '../lib/private-record-store.mjs';
import {privateArtifactDirectory,readPrivateArtifact} from '../lib/private-artifact-files.mjs';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
import {assertClientSummaryFields} from '../lib/client-summary-fields.mjs';
import { inspectExportPrivacy } from './privacy-guard.mjs';
import {reconcile} from './report-evidence.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { evaluateReportContract, validSlug } from './report-contract.mjs';

export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
const escape = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function loadReport(base, slug, {privateOnly=false}={}) {
  if (!validSlug(slug)) return null;
  try {
    const dir = path.join(base,slug);
    const privateRead=file=>{
      const bytes=readPrivateArtifact(path.resolve(file),16000000);
      if(!bytes)throw Error('PRIVATE_REPORT_REQUIRED');
      return JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/,''));
    };
    if(privateOnly){privateArtifactDirectory(path.resolve(base));privateArtifactDirectory(path.resolve(dir));}
    const cfg = (privateOnly?privateRead:read)(path.join(dir,'client-config.json'));
    const stateFile=path.join(dir,'reports','audit-state.json');
    let state=null;
    if(privateOnly)state=privateRead(stateFile);
    else try{
      fs.lstatSync(stateFile);
      state=readPrivateJson(path.resolve(stateFile),1000000);
    }catch(error){if(error.code!=='ENOENT')throw error;}
    if((privateOnly&&!state)||(state&&(state.version!==1||state.status!=='COMPLETE'||typeof state.runId!=='string')))return null;
    const summaryFile=path.join(dir,'reports','client-summary.json');
    const raw=privateOnly?privateRead(summaryFile):state?readPrivateJson(path.resolve(summaryFile),16000000):read(summaryFile);
    // A privately stored file can still contain unsafe content. Review the
    // decoded values again before exposing it through the dashboard.
    if(privateOnly){assertClientArtifactValues(cfg);assertClientArtifactValues(raw);
      if(state)assertClientSummaryFields(raw);}
    if(state&&raw.runId!==state.runId)return null;
    const clientName = raw.client?.name ?? raw.client ?? raw.clientName;
    const baseUrl = raw.baseUrl ?? raw.client?.url;
    const measuredAt = raw.timestamp ?? raw.measuredAt;
    if (cfg.slug !== slug || (raw.slug ?? slug) !== slug || clientName !== cfg.name ||
        !baseUrl || baseUrl !== cfg.baseUrl || !Number.isFinite(Date.parse(measuredAt)) ||
        (raw.rows != null && raw.checks != null)) return null;
    const source=raw.rows ?? raw.checks;
    if (!Array.isArray(source)) return null;
    const rows=source.map(reconcile);
    const contract = evaluateReportContract({...raw,rows,slug,expectedSlug:slug,clientName,baseUrl,measuredAt});
    if (!contract.exportAllowed) return null;
    let image = null;
    if (raw.referenceHash) {
      const file = path.join(dir,'visual-baseline','desktop-home.png');
      if (fs.existsSync(file)) {
        const bytes = privateOnly ? readPrivateArtifact(path.resolve(file),16000000) : fs.readFileSync(file);
        if (bytes && digest(bytes) === raw.referenceHash && bytes.length > 24 &&
            bytes.subarray(0,8).toString('hex') === '89504e470d0a1a0a') image = bytes;
      }
    }

    const context = raw.context ?? {};
    if (['retests','approvals'].some(k=>context[k]!=null && (!Array.isArray(context[k]) || context[k].some(v=>!v || typeof v!=='object')))) return null;
    if (!inspectExportPrivacy({text:JSON.stringify({rows,context,revision:contract.revision})}).safe) return null;
    const checks = contract.checks.map((row,i)=>({...rows[i],...row}));
    let pair;
    if (image && raw.visualComparison) {
      const {candidate,baseline,comparison}=raw.visualComparison;
      const file=path.join(dir,'visual-baseline','candidate.png');
      if (candidate.slug===slug && candidate.baseUrl===baseUrl && baseline.hash===raw.referenceHash &&
          fs.existsSync(file) && comparison.canCompare && Number.isFinite(comparison.diffPct)) {
        const bytes=privateOnly ? readPrivateArtifact(path.resolve(file),16000000) : fs.readFileSync(file);
        if(bytes && digest(bytes)===candidate.hash) pair={bytes,comparison,capturedAt:candidate.capturedAt};
      }
    }
    return {pair,contract:{...contract,checks},clientName,baseUrl,run:raw.runId || measuredAt,image,context};
  } catch { return null; }
}

const e = escape;
const heading = (number,label)=>`<h2><span>${number}</span>${e(label)}</h2>`;
const tone = s => ['PASS','GO'].includes(s)?'good':['FAIL','NO-GO'].includes(s)?'bad':'warn';
const text = (value,fallback='Not recorded')=>e(value ?? fallback);
function observation(r) {
  if (r.id==='API-PRODUCT' && r.observation.startsWith('miss=') && r.observation!=='miss=none')
    return r.observation.slice(5).split(',').length+' headers absent';
  if (/^items=\d+$/.test(r.observation)) return r.observation.slice(6)+' items returned';
  if (r.observation==='404check') return 'Unknown ID response';
  return r.observation || 'No detail recorded';
}

function finding(r) {
  const exception = r.status !== 'PASS' || ['BLOCKER','CONDITION'].includes(r.severity);
  const unknown = r.id==='API-404' && Number(r.http)===200 && !r.expected && r.observation==='404check';
  if (!exception && !unknown) return null;
  const headers = r.id==='API-PRODUCT' && r.observation.startsWith('miss=') && r.observation!=='miss=none';
  const base = {
    title:'Review '+r.id, owner:'QA owner', impact:'The effect on users has not been established.',
    expected:'Confirm the agreed behavior for this check.',
    steps:'Repeat the check under the same conditions and retain the evidence.',
    close:'Record the expected and observed result on the corrected build.',
    evidence:observation(r), kind:r.status==='FAIL'||r.severity==='BLOCKER'?'Blocker':r.status==='WARN'?'Warning':'Review'
  };
  if (r.money && r.status==='FAIL') {
    const m=r.money;
    const mismatches=[['Cart',m.uiCents],['API',m.apiCents],['Order',m.orderCents]]
      .filter(([,n])=>Number.isSafeInteger(n)&&n!==m.expectedCents);
    if(mismatches.length) r={...r,impact:mismatches.map(([label,n])=>label+' '+m.currency+' '+money(n)).join(', ')+
      ' vs expected '+m.currency+' '+money(m.expectedCents)+'.'+
      (m.uiCents===m.expectedCents && m.orderCents===m.expectedCents?' Cart and order agree with the expected total.':'')};
  }
  if (headers) Object.assign(base,{
    title:'Review the product response headers',owner:'Platform owner',
    impact:'The response lacks '+r.observation.slice(5).split(',').length+' checked headers. The effect depends on how clients consume this content.',
    expected:'An agreed header policy for the actual response type.',
    evidence:'Missing headers: '+r.observation.slice(5).split(',').join(', ')+'.',
    steps:'Repeat the product request. Record the content type and a redacted response header list.',
    close:'Verify each applicable header or record an approved exception.'
  });
  if (unknown) Object.assign(base,{
    kind:'Clarification',title:'Confirm the unknown-ID response',owner:'API owner',
    impact:'Consumers may mistake a missing item for a valid product if they rely on status alone.',
    expected:'The API contract must specify the status and response body for an unknown product.',
    evidence:'HTTP 200 was recorded as PASS. The stored result does not include the response body.',
    steps:'Request a confirmed absent ID. Compare the status and body with the published contract.',
    close:'Record the agreed response and test it alongside a valid product ID.'
  });
  if (r.id==='SEO-META') Object.assign(base,{owner:'Website owner',title:'Review indexing requirements',close:'Verify each required metadata item on the public site.'});
  return {...base,...Object.fromEntries(Object.keys(base).filter(k=>r[k]).map(k=>[k,r[k]])),row:r};
}

function matrix(checks) {
  const timed=checks.some(r=>r.latencyMs!=='—');
  return `<table><colgroup><col style="width:24%"><col style="width:16%"><col style="width:12%">${timed?'<col style="width:11%">':''}<col></colgroup>
  <thead><tr><th>Check</th><th>Result</th><th class="num">HTTP</th>${timed?'<th class="num">ms</th>':''}<th>Observation</th></tr></thead>
  <tbody>${checks.map(r=>`<tr><td>${e(r.id)}</td><td class="${tone(r.status)}"><b>${e(r.status)}</b></td><td class="num">${e(r.http)}</td>${timed?`<td class="num">${e(r.latencyMs)}</td>`:''}<td>${e(observation(r))}</td></tr>`).join('')}</tbody></table>`;
}
function ticket(f,i) {
  const r=f.row;
  return `<section class="ticket" id="finding-${i}"><div class="tag">${e(r.id)} · ${e(f.kind)} · ${e(f.owner)}</div>
  <h3>${e(f.title)}</h3>
  ${r.path?`<p><strong>Request</strong> ${text(r.method,'GET')} ${e(r.path)}</p>`:''}
  <p><strong>Observed</strong> · ${e(f.evidence)}</p>
  <p><strong>Expected</strong> · ${e(f.expected)}</p>
  <p><strong>Retest</strong> · ${e(f.steps)}</p>
  <p><strong>Acceptance</strong> · ${e(f.close)}</p>
  <small>Due · ${text(r.due,'To be agreed')} &nbsp; / &nbsp; Effort · ${text(r.effort,'Not estimated')} &nbsp; / &nbsp; Retest · ${text(r.retestState,'Pending')}</small></section>`;
}
const money=n=>Number.isSafeInteger(n)?(n/100).toFixed(2):'—';
function supplemental(rows,context) {
  const sections=[];
  function table(title,fields,values) {
    if(!values.length)return;
    sections.push(`<h2>${e(title)}</h2><table><thead><tr>${fields.map(f=>'<th scope="col">'+e(f)+'</th>').join('')}</tr></thead>
    <tbody>${values.map(row=>'<tr>'+row.map(v=>'<td>'+text(v,'—')+'</td>').join('')+'</tr>').join('')}</tbody></table>`);
  }
  table('Order reconciliation',['Check','Currency','Expected','UI','API','Order'],rows.filter(r=>r.money).map(r=>{
    const m=r.money;
    return [r.id,m.currency,money(m.expectedCents),money(m.uiCents),money(m.apiCents),money(m.orderCents)];
  }));
  table('Differences against expected total · exceptions only',['Check','UI delta','API delta','Order delta'],rows.filter(({money:m})=>m && [m.uiCents,m.apiCents,m.orderCents].some(n=>n!=null && n!==m.expectedCents)).map(({id,money:m})=>[id,...[m.uiCents,m.apiCents,m.orderCents].map(v=>Number.isSafeInteger(v)&&Number.isSafeInteger(m.expectedCents)?money(v-m.expectedCents):'—')]));
  table('Pricing rules · cart values',['Check','Qty','Coupon','VAT','Shipping','Threshold'],rows.filter(r=>r.money).map(({id,money:m})=>[id,m.quantity,m.coupon,money(m.vatCents),money(m.shippingCents),money(m.thresholdCents)]));
  const financial=sections.splice(0).join('');
  table('Browser coverage',['Flow','Browser','Device','Mode','Retries','Result'],rows.filter(r=>r.browser).map(r=>[r.flow||r.id,r.browser,r.device,r.simulatedMobile?'Emulated':r.mode,r.retries,r.status]));
  table(rows.some(r=>r.manual)?'Manual and accessibility evidence':'Accessibility checks',['Check','Method','User task','Impact','Evidence'],rows.filter(r=>r.manual||r.accessibility).map(r=>[r.id,r.method,r.task,r.impact,r.evidence]));
  table('Performance samples',['Check','Samples','Window','Median ms','p95 ms','Target ms'],rows.filter(r=>r.performance).map(({id,performance:p})=>[id,p.samples,p.window,p.medianMs,p.samples>=20?p.p95Ms:'Insufficient sample',p.targetMs]));
  table('Retest register',['Issue','Previous build','Current build','State','Verifier','Evidence'],(context.retests||[]).map(r=>[r.id,r.previousBuild,context.build,r.state,r.reviewer,r.evidence]));
  table('Recorded decisions',['Issue','Decision','Reviewer','Date','Expiry'],(context.approvals||[]).map(r=>[r.id,r.decision,r.reviewer,r.date,r.expiry]));
  return {financial,other:sections.join('')};
}

export function renderReport({contract:c,clientName,baseUrl,run,image,pair,context={}}) {
  const rows=c.checks;
  const api=rows.every(r=>r.id.startsWith('API-'));
  const findings=rows.map(finding).filter(Boolean).sort((a,b)=>Number(b.kind==='Blocker')-Number(a.kind==='Blocker'));
  const {pass,warn,fail,total}=c.counts;
  const measured=String(c.measuredAt).replace('T',' ').replace(/\.\d+Z$/,' UTC');
  const verdict=c.policyDecision;
  const summary=({GO:'The approved checks passed.', 'NO-GO':'Resolve release blockers first.',
    'GO WITH CONDITIONS':'Review the open conditions.',INCOMPLETE:'Release readiness is unconfirmed.'})[verdict];
  const shell=(label,content)=>`<article class="sheet"><header><span class="brand">QA Workstation</span><span>${e(label)}</span></header>
    ${content}<footer>${e(c.reportId)} · ${e(c.revision)} &nbsp; / &nbsp; ${e(dateLabel)} &nbsp; / &nbsp; ${text(context.build,'Build not recorded')}</footer></article>`;
  const actions=findings.slice(0,3).map((f,i)=>`<div class="action"><div><h3><a href="#finding-${i}">${e(f.title)}</a></h3>${e(f.impact)}</div>
    <aside><strong>${e(f.owner)}</strong>${e(f.kind)}<br>${e(f.row.id)}</aside></div>`).join('');
  const unknown=c.coverageLabel==='Planned coverage unknown';
  const next=verdict==='NO-GO'?'Resolve the blockers, then repeat the affected flows before requesting approval.':
    unknown?'Agree the mandatory checks with the release owner and rerun the approved scope.':
    verdict==='GO'?'Obtain the release owner’s decision for this build.':
    verdict==='INCOMPLETE'?'Complete the outstanding checks and verify the evidence.':'Record an owner, deadline and acceptance evidence for each condition.';
  const dateLabel=run===c.measuredAt?'Measured '+measured:'Run '+run;
  const overview=api?'Product, list and unknown-ID responses':null;
  let pages=shell('Release assessment',`
    <h1>${e(clientName)}</h1><div class="meta">${api?'API audit':'Quality audit'} &nbsp; / &nbsp; ${e(baseUrl)} &nbsp; / &nbsp; ${e(measured)}</div>
    <div class="status"><div><b>${summary}</b>${e(c.policyReason)}</div>
    <div><div class="verdict ${tone(verdict)}">${verdict}</div><small>${e(c.acceptanceStatus)}</small></div></div>
    <div class="stats">${[[pass,'PASS','good'],[warn,'WARN','warn'],[fail,'FAIL','bad'],[total-c.completed,'PENDING','']].map(([n,k,t])=>`<div class="${n?t:''}"><b>${n}</b>${k}</div>`).join('')}</div>
    <div class="line cover"><strong>${c.completed} checks completed</strong><span>${e(c.coverageLabel)}</span></div>
    ${heading('01','Priority actions')}
    ${actions||'<p>No recorded exceptions.</p>'}
    ${findings.length>3?'<p>Additional items in the register: '+(findings.length-3)+'</p>':''}
    ${findings.length?'<p class="note">Roles are suggested unless assigned. Clarifications are separate from test results.</p>':''}
    ${heading('02','Scope and limits')}
    <div class="split"><div><h3>Recorded scope</h3>${e(context.scope || (overview && rows.length===3 && ['API-LIST','API-PRODUCT','API-404'].every(id=>rows.some(r=>r.id===id)) ? overview : '') || rows.slice(0,5).map(r=>r.id).join(', ')+(rows.length>5?' and '+(rows.length-5)+' more':''))}</div>
    <div><h3>Not verified here</h3>${e(context.limits || (api?'Checkout, payment, mobile and browser behavior are not established by this API sample.':'Only the listed checks are documented.'))}</div></div>
    <div class="callout"><strong>Next step</strong> ${e(next)}</div>`);
  const results=`<h1>Findings &amp; evidence</h1>
    <div class="meta">${e(clientName)} &nbsp; / &nbsp; ${e(measured)}</div>
    ${heading('03','Recorded results')}${matrix(rows)}
    ${rows.some(r=>r.latencyMs!=='—')?'<p class="note">Times are individual observations. A single response cannot establish an SLA.</p>':''}
  `;
  const register=`${heading('04','Verification register')}
    ${findings.map(ticket).join('')||'<p>No exceptions recorded within the tested scope.</p>'}
    ${!rows.some(r=>r.path)?'<p class="note">Exact request paths were not saved with this run. Record them during retest.</p>':''}
    ${!image?'<p class="note">No verified visual reference was attached to this run.</p>':''}`;
  const {financial,other}=supplemental(rows,context);
  const visual=image?`<figure><img alt="Reference capture for ${e(clientName)}" src="data:image/png;base64,${image.toString('base64')}"><figcaption>${pair?'Before':'Reference only'} · ${image.readUInt32BE(16)} × ${image.readUInt32BE(20)} px</figcaption></figure>${pair?`<figure><img alt="Candidate for ${e(clientName)}" src="data:image/png;base64,${pair.bytes.toString('base64')}"><figcaption>After · ${e(pair.capturedAt)} · ${pair.comparison.diffPct.toFixed(3)}% changed · threshold ${e(pair.comparison.thresholdPct)}%</figcaption></figure>`:''}`:'';
  const separate=rows.length>=12 && findings.length>0;
  pages+=shell('Technical evidence',results+(separate?'':register));
  if(separate) pages+=shell('Verification',`<h1>Review &amp; retest</h1>${register}${visual}`);
  if(financial) pages+=shell('Financial evidence',`<h1>Pricing &amp; totals</h1><div class="finance">${financial}</div>`);
  if(other||(!separate&&visual)) pages+=shell('Supporting records',`<h1>Supporting records</h1>${other}${separate?'':visual}`);
  return fs.readFileSync(new URL('./report.html',import.meta.url),'utf8').replace(/\{\{(title|pages)\}\}/g,(_,key)=>key==='pages'?pages:e(clientName));
}

export function renderPrivateReport(report){
  const html=renderReport(report);
  assertClientArtifactText(html);
  return html;
}
