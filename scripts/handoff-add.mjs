// Προσθέτει εγγραφή στο HANDOFF.md (νεότερη πρώτη). Μην γράφεις δεδομένα πελατών: το repo είναι δημόσιο.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import {assertClientArtifactValues,assertClientArtifactText} from '../lib/client-artifact-privacy.mjs';
const arg = n => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : ''; };
const title = arg('title'), note = arg('note'), by = arg('by') || 'συνομιλία';
if (!title || !note || title.length>200 || note.length>4000 || by.length>100 || /[\r\n]/.test(title+by)) { console.error('Χρήση: node scripts/handoff-add.mjs --title "..." --note "..." [--by "Claude"]'); process.exit(2); }
assertClientArtifactValues({title,note,by});
const git = (...a) => { try { return execFileSync('git', a, { encoding: 'utf8' }).trim(); } catch { return '?'; } };
const MARK = '<!-- ΝΕΕΣ ΕΓΓΡΑΦΕΣ ΕΔΩ (νεότερη πρώτη) -->';
const file = new URL('../HANDOFF.md', import.meta.url);
const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
if (!text.includes(MARK)) { console.error('Λείπει ο δείκτης εγγραφών στο HANDOFF.md'); process.exit(1); }
const d = new Date(), pad = n => String(n).padStart(2, '0');
const entry = `\n### ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} · ${title} (${by})\n- Βάση: branch \`${git('rev-parse', '--abbrev-ref', 'HEAD')}\`, commit \`${git('rev-parse', '--short', 'HEAD')}\`. ${note.replace(/\n+/g, ' ')}`;
assertClientArtifactText(entry);
fs.writeFileSync(file, text.replace(MARK, MARK + '\n' + entry),{mode:0o600});
console.log('Προστέθηκε εγγραφή στο HANDOFF.md');