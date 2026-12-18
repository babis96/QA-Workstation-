import fs from 'fs';
const r = JSON.parse(fs.readFileSync('results.json', 'utf8'));
const fails = [];
const walk = s => {
  for (const sp of s.specs || []) for (const t of sp.tests) {
    if (t.status === 'unexpected' || t.status === 'flaky') {
      const last = t.results[t.results.length - 1];
      const err = (last.error?.message || '').replace(/\u001b\[[0-9;]*m/g, '').slice(0, 700);
      fails.push({ title: sp.title, project: t.projectName, status: t.status, err });
    }
  }
  for (const c of s.suites || []) walk(c);
};
for (const s of r.suites || []) walk(s);
let md = `## Αποτέλεσμα QA\n\nΑποτυχίες: ${fails.filter(f => f.status === 'unexpected').length}, ασταθή (flaky): ${fails.filter(f => f.status === 'flaky').length}\n\n`;
for (const f of fails) md += `### ${f.status === 'flaky' ? '⚠️ Ασταθές' : '❌ Αποτυχία'}: ${f.title} (${f.project})\n\`\`\`\n${f.err}\n\`\`\`\n`;
md += '\nΒίντεο, screenshots και trace: δες το artifact "playwright-report" στο run.\n';
fs.writeFileSync('report.md', md);
console.log(md);
