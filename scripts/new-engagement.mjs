// Create an engagement in an explicitly selected private directory.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ID_RE, ENV_RE, SELECTORS, checkBaseUrl } from './preflight.mjs';
import privatePath from '../lib/qbe-private-path.cjs';
import {privateArtifactDirectory} from '../lib/private-artifact-files.mjs';

function arg(name, dflt) { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; }

export function scaffold({ client, url, env, journey = 'guest-checkout', dir = process.env.QA_ENG_DIR }) {
  if (!ID_RE.test(client || '')) throw Error('Άκυρο --client (πεζά, αριθμοί, παύλες, 2-41 χαρακτήρες)');
  if (!ENV_RE.test(env || '')) throw Error('Άκυρο --env (πεζά, αριθμοί, παύλες)');
  if (!ID_RE.test(journey)) throw Error('Άκυρο --journey');
  const b = checkBaseUrl(url);
  if (b.error) throw Error(b.error);
  if(typeof dir!=='string'||!path.isAbsolute(dir))throw Error('ENGAGEMENT_PRIVATE_ROOT_REQUIRED');
  const root = privatePath.assertPrivatePath(dir), target = path.join(root, `${client}-${env}`);
  if (!target.startsWith(root + path.sep)) throw Error('Μη επιτρεπτός φάκελος προορισμού');
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  privateArtifactDirectory(root);
  fs.mkdirSync(target, { mode: 0o700 }); // αποτυγχάνει αν υπάρχει ήδη: δεν αντικαθιστά ποτέ ανάθεση
  const targetIdentity = fs.lstatSync(target);
  const created = [];
  const write = (f, t) => {
    const file = path.join(target, f), fd = fs.openSync(file, 'wx', 0o600);
    try {
      const stat = fs.fstatSync(fd);
      created.push({ file, dev: stat.dev, ino: stat.ino });
      fs.writeFileSync(fd, t);
    } finally { fs.closeSync(fd); }
  };
  try {
  const todo = Object.fromEntries(SELECTORS.map(k => [k, 'TODO']));
  write('sites.json', JSON.stringify({ sites: [{ name: `${client} (${env})`, baseURL: b.url.origin, checkoutScope: {
    clientId: client, environment: env, revision: 'v1',
    journeys: [{ id: journey, required: true, path: '/', sku: 'TODO', variant: 'TODO', quantity: 1, subtotal: 'TODO', currency: 'EUR', approvedOn: 'TODO', selectors: todo }] } }] }, null, 2) + '\n');
  write('pilot.json', JSON.stringify({ clientId: client, environment: env, revision: 'v1', consent: { customerConsented: false, privateStaging: false },
    agreedJourneys: [journey], completedJourneys: [], blockedJourneys: [], findings: [], timeline: { agreedAt: null, deliveredAt: null }, retest: null, ownerExplainedOutOfCoverage: null }, null, 2) + '\n');
  write('CONSENT.md', `# Συναίνεση και scope · ${client} (${env})

Συμπλήρωσε πριν από οποιοδήποτε τρέξιμο. Μετά ενημέρωσε τα consent.* στο pilot.json.

- [ ] Γραπτή συμφωνία για το domain ${b.url.origin}
- [ ] Ιδιωτικό staging, όχι παραγωγή
- [ ] Επιτρεπόμενες ενέργειες και εξαιρέσεις (πληρωμή, πραγματική αποστολή φόρμας)
- [ ] Συσκευές και δείγμα σελίδων
- [ ] Παραλήπτης αναφοράς και τρόπος επανελέγχου
- [ ] Λογαριασμός δοκιμών και secrets (QA_USER, QA_PASS), όχι στα αρχεία
- [ ] Διάρκεια διατήρησης τεκμηρίων και διαγραφή
`);
    return target;
  } catch (error) {
    // Remove only files created by this invocation. Never remove a replacement
    // or an unrelated file added to the directory.
    for (const {file,dev,ino} of created) {
      try {
        const stat = fs.lstatSync(file);
        if (stat.dev === dev && stat.ino === ino) fs.unlinkSync(file);
      } catch (cleanupError) {
        if (cleanupError.code !== 'ENOENT') throw cleanupError;
      }
    }
    try {
      const current = fs.lstatSync(target);
      if (current.dev === targetIdentity.dev && current.ino === targetIdentity.ino) fs.rmdirSync(target);
    }
    catch (cleanupError) {
      if (!['ENOENT','ENOTEMPTY','EEXIST'].includes(cleanupError.code)) throw cleanupError;
    }
    throw error;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    scaffold({ client: arg('client'), url: arg('url'), env: arg('env'), journey: arg('journey', 'guest-checkout'), dir: arg('dir', process.env.QA_ENG_DIR) });
    console.log('Private engagement created. Review sites.json, pilot.json and CONSENT.md in the selected private directory before running preflight.');
  } catch { console.error('ENGAGEMENT_PRIVATE_REVIEW_REQUIRED'); process.exit(1); }
}
