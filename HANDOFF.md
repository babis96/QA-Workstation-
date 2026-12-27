# QA Workstation · Αρχείο παράδοσης (HANDOFF)

**Για όποιον ξεκινά νέα συνομιλία:** διάβασε μόνο αυτό το αρχείο, όχι ολόκληρο το repo. Λέει τι είναι το project, πού βρίσκεται, τι κανόνες ισχύουν και τι έγινε πρόσφατα. Για να δεις τι άλλαξε μετά την τελευταία εγγραφή: `git log --oneline --since="<ημερομηνία τελευταίας εγγραφής>"`.

**Στο τέλος κάθε δουλειάς:** ενημέρωσε το «Ιστορικό» με ελεγμένες τεχνικές πληροφορίες. Για ιδιωτική σημείωση, όρισε το `QA_PRIVATE_LEGACY_OUTPUT_ROOT` σε ιδιωτικό φάκελο εκτός Git και εκτέλεσε `node scripts/handoff-add.mjs --title "..." --note "..." --by "operator"`. Το script αποθηκεύει ξεχωριστή σημείωση και δεν αλλάζει το δημόσιο αρχείο.

**Κανόνας για το repo αυτό (είναι δημόσιο):** δεν γράφουμε εδώ ονόματα πελατών, URL staging, κωδικούς, tokens ή δεδομένα πελάτη. Μόνο τεχνικές αλλαγές.

## Τι είναι

Εργαλείο QA για ιστοσελίδες και eShops (Playwright). Τρέχει ελέγχους, βγάζει αναφορά για πελάτη και dashboard. Στόχος: υπηρεσία QA με παραδοτέα αναφορά, με πρώτο πραγματικό πιλότο πελάτη (ΤΒ-015).

- Σχέδιο: `design/QA_WORKSTATION_SERVICE_TB_001_015.md` (ΤΒ-001 έως 015). Αποδοχή: `design/QA_WORKSTATION_ACCEPTANCE.md`.
- Οδηγοί: `design/QA_ENGAGEMENT_RUNBOOK.md` (ανάθεση πελάτη), `design/QA_PILOT_PROTOCOL.md` (πιλότος), `design/QA_EXTRA_CHECKS.md` (επιπλέον έλεγχοι), `design/QA_WORKSTATION_SERVICE_TB_016_035.md` (σχέδιο ΤΒ-016–035 και πίνακας υλοποίησης), `design/QA_OPERATIONS.md` (εργαλεία λειτουργίας), `design/QA_COVERAGE_MAP.md` (τι καλύπτεται και τι όχι).
- Δημόσιο demo site που ελέγχεται από το δημόσιο workflow: `practicesoftwaretesting.com`. Μόνο αυτό.

## Κανόνες που ισχύουν

1. **Δεδομένα πελάτη μόνο σε ιδιωτικό repo ή τοπικά.** Το δημόσιο workflow μπλοκάρει `SITE_URL`, `QA_USER`, `QA_PASS`, `QA_SITES`. Οι φάκελοι `clients/` και το `pilot/pilot.json` είναι στο `.gitignore` και `.dockerignore`.
2. **Κανένα script δεν γράφει στο `main`.** Αλλαγές πάνε σε branch και Pull Request.
3. Οι έλεγχοι είναι παθητικοί (GET/HEAD, χωρίς υποβολή φορμών). Τα `exposure` και `externalLinks` είναι opt-in, μόνο με γραπτή έγκριση πελάτη.
4. Δεν δηλώνουμε ότι το ΤΒ-015 ολοκληρώθηκε χωρίς πραγματικό πελάτη, συναίνεση και απόδειξη. Η πύλη είναι στο `scripts/pilot-metrics.mjs`.
5. Τα μηνύματα, οι αναφορές και η τεκμηρίωση είναι στα ελληνικά.

## Πώς δουλεύουμε με τον χρήστη (Windows PowerShell 5.1)

- Τα scripts δίνονται ως κείμενο προς **επικόλληση στο PowerShell**, χωρίς λήψη αρχείων.
- Κάθε script αντιγράφει μόνο του το αποτέλεσμα στο πρόχειρο (Start-Transcript και Set-Clipboard), ώστε ο χρήστης να το επικολλά πίσω χωρίς screenshots.
- Μοτίβο: `$WorkDir = $env:USERPROFILE\QA-Workstation-`, κλήση `git.exe` ρητά (όχι συνάρτηση με όνομα `git`, προκαλεί ατέρμονη αναδρομή), αλλαγές αρχείων με ακριβή αντικατάσταση κειμένου, έλεγχοι πριν το commit, push σε branch. Τα προειδοποιητικά LF/CRLF είναι αθώα.
- Το CI τρέχει Node 20. Τοπικά αρκεί `node` για τους ελέγχους χωρίς browser.

## Πώς δουλεύουμε με τον χρήστη (Android, Termux)

- Σε αυτή τη συνομιλία τα scripts δίνονται ως κείμενο bash προς επικόλληση στο Termux (`cat > ~/qaNN.sh <<'END' … END` και `bash ~/qaNN.sh`). Scripts πάνω από περίπου 10 KB κόβονται στην επικόλληση, γι' αυτό σπάνε σε μικρότερα.
- Στο Termux υπάρχουν μόνο `git`, `gh` και `python` (όχι `node`, όχι browser). Οι έλεγχοι Playwright τρέχουν στο CI ή στο sandbox του Claude, όπου και δοκιμάζονται τα scripts πριν σταλούν.
- Το αποτέλεσμα επιστρέφει με screenshot ή με αρχείο από το `~/storage/downloads` (ανέβασμα με το «+»).
- Ο Claude δεν έχει πρόσβαση στο repo: βλέπει μόνο ό,τι επικολλά ο χρήστης ή δημόσιες σελίδες που ανοίγουν με πλήρες URL (η προσωρινή αποθήκευση μπορεί να είναι παλιά).
- Για δημόσια εγγραφή από το Termux έλεγξε πρώτα ότι περιέχει μόνο τεχνικά στοιχεία.

## Έλεγχοι που τρέχουν χωρίς browser (γρήγορα, και τοπικά)

`node scripts/check-rules.mjs` · `check-pilot.mjs` · `check-public-policy.mjs` · `check-engagement.mjs` · `check-ops.mjs` · `check-secrets.mjs`. Ο `check-extra.mjs` και οι υπόλοιποι fixture έλεγχοι θέλουν Playwright και τρέχουν στο CI (workflow `report-regression.yml`, gates: report, checkout, pricing, journey, sandbox, extra).

## Τρέχουσα κατάσταση

- Το PR #4 (`qa-service-completion`) έχει συγχωνευτεί στο `main`. Ορόσημα αποδοχής: 14/15, λείπει το ΤΒ-015 (πραγματικός πελάτης).
- Suites: smoke, crawl, api, seo, accessibility, performance, security, responsive, visual, login, pages, pricing, checkout, journey, sandbox, και τα νέα `http`, `content`, `forms`, `privacy`, `a11y-pages`, `weight`, `nojs`, `exposure`, `external`. Οι προειδοποιήσεις των νέων αποτυγχάνουν μόνο αν το suite μπει στο `strict` του `sites.json`.
- Ροή πελάτη: `new-engagement` → `preflight` → εκτέλεση με `QA_SITES` → αναφορά → `pilot-metrics`.

## Εκκρεμότητες

- ✓ Το `qa-extra-fix` συγχωνεύτηκε στο `main` (`0e1055d`): το gate `extra` δεν πρέπει πια να αποτυγχάνει τυχαία στο `WEIGHT-IMAGE`. Αν αποτύχει ξανά, είναι νέο εύρημα.
- Να ελεγχθούν τα ευρήματα των νέων suites στο δημόσιο demo site μόλις τρέξει το νυχτερινό workflow (πιθανώς πραγματικά ευρήματα).
- ΤΒ-015: χρειάζεται πελάτης με συναίνεση και ιδιωτικό staging.
- Σχέδιο ΤΒ-016 έως 035: έτοιμα εργαλεία για 016, 018, 025, 031 και μερικά για 020, 022, 023, 033 (πίνακας στο σχέδιο, χρήση στο `design/QA_OPERATIONS.md`). Δεν έχουν συνδεθεί στη ροή ή στο νυχτερινό workflow, εκτός από τα `check-ops` και `check-secrets` στο CI.
- Να κλείσει το παλιό PR και branch `qa-next-roadmap`: το σχέδιο περιλαμβάνεται στο `qa-ops-tools`.
- Δύο συνομιλίες δουλεύουν παράλληλα (Windows/PowerShell και Android/Termux). Πριν γράψεις, διάβασε τις νεότερες εγγραφές και ξεκίνα branch από το τρέχον `main`.

## Ιστορικό

<!-- ΝΕΕΣ ΕΓΓΡΑΦΕΣ ΕΔΩ (νεότερη πρώτη) -->

### 20/12/2026 · Εργαλεία λειτουργίας ΤΒ-016, 018, 020, 022, 023, 025, 031, 033 και χάρτης κάλυψης (Claude, συνομιλία Windows/PowerShell)
- Branch `qa-ops-tools` από το `main`. Νέα: `lib/` stability, readiness, findings, notify, evidence, feed. Scripts: `stability`, `run-readiness`, `compare-runs`, `notify`, `prune-evidence`, `check-feed`, `check-secrets` και η δοκιμή `check-ops.mjs` (106 έλεγχοι, με εσκεμμένα σπασμένους κανόνες που πιάστηκαν). Τεκμηρίωση: `design/QA_OPERATIONS.md`, `design/QA_COVERAGE_MAP.md`, πίνακας κατάστασης στο σχέδιο ΤΒ-016–035. Στο CI (gate `report`): `check-ops` και `check-secrets`. Δεν δοκιμάστηκε σε πελάτη.

### 20/12/2026 · Συνομιλία Termux/Android: σταθεροποίηση ελέγχων, ιδιωτική ανακάλυψη selectors, συγχωνεύσεις (Claude)
- Βάση: branch `qa-handoff`, commit `cf1eea1`. Αλλαγές αυτής της συνομιλίας που έχουν ήδη μπει στο `main`: βασικό σύστημα και dashboard (smoke, crawl, api, seo, accessibility, performance με διάμεσο 3 μετρήσεων, security, responsive, visual, login, journey-a11y, triage, PDF), αναγνώριση bot protection ως προειδοποίηση (`botBlocked`, `gotoGuarded` στο `tests/helpers.ts`), ιδιωτική ανακάλυψη selectors `scripts/discover-site.mjs --engagement` (`5775b68`), αφαίρεση της δημόσιας διαδρομής προσθήκης πελάτη (`a7adee4`), συγχωνεύσεις των `qa-confirmed-retests` (`a9b73ac`) και `qa-extra-fix` (`0e1055d`).
- Προσοχή: μέχρι αυτή την εγγραφή τα scripts αυτής της συνομιλίας έκαναν push απευθείας στο `main`, γιατί δεν ήταν γνωστός ο κανόνας 2 (branch και PR). Δεν έσπασε κάτι, αλλά οι βαροί έλεγχοι (gates) δεν είχαν τρέξει πριν από αυτές τις αλλαγές. Από εδώ ακολουθείται ο κανόνας.
- Η συνομιλία αυτή δουλεύει σε Android/Termux (bash), όχι PowerShell: βλέπε «Πώς δουλεύουμε με τον χρήστη (Android, Termux)».

### 19/12/2026 · Διόρθωση ευμετάβλητου ελέγχου βάρους (Claude)
- Branch `qa-extra-fix`, commit `0e1055d`, εκκρεμεί PR. Αιτία: το fixture σέρβιρε άκυρο JPEG και ο Chromium διέκοπτε τη λήψη, άρα η εικόνα μετριόταν 3,8KB. Τώρα σερβίρεται έγκυρο PNG 700KB και το spec περιμένει όλες τις απαντήσεις. Το `check-extra` πέρασε 6/6 σε πραγματικό browser.

### 19/12/2026 · Επιπλέον έλεγχοι και νέο gate `extra` (Claude)
- Commit `69dd512` (μετά συγχωνεύτηκε στο `main`). Προστέθηκαν `lib/rules.cjs`, `lib/http-checks.cjs`, specs `http`, `content`, `privacy`, `a11y-pages`, `weight`, `exposure`, `scripts/check-rules.mjs` (102 περιπτώσεις), `scripts/check-extra.mjs` (fixture, καθαρό και ελαττωματικό site), `design/QA_EXTRA_CHECKS.md`, gate `extra` στο `report-regression.yml`.

### 19/12/2026 · Ανάθεση πελάτη (Claude)
- Commit `7d514cd`. `scripts/new-engagement.mjs`, `scripts/preflight.mjs`, `scripts/check-engagement.mjs`, υποστήριξη `QA_SITES` στο `tests/helpers.ts` με φράγμα στο δημόσιο workflow, `design/QA_ENGAGEMENT_RUNBOOK.md`, `clients/` στο `.gitignore`.

### 19/12/2026 · CI πύλη πιλότου και προστασία δεδομένων (Claude)
- Commit `e748971`. Ο `check-pilot.mjs` μπήκε στο gate `report`. Το `pilot/pilot.json` μπήκε στο `.gitignore` και `.dockerignore`.

### 19/12/2026 · Πρωτόκολλο πιλότου ΤΒ-015 (Claude)
- Commit `b1e9493`. `design/QA_PILOT_PROTOCOL.md`, `pilot/pilot.template.json`, `scripts/pilot-metrics.mjs`, `scripts/check-pilot.mjs`. Πύλη 6 κριτηρίων. Δεν άλλαξε το 14/15.

### 19/12/2026 · Αλλαγές από τον χρήστη ή άλλη συνομιλία (καταγράφηκαν από τα commit messages, δεν ελέγχθηκαν σε βάθος)
- `discover.yml`, `discover-site.mjs`, `pilot-run.mjs`, `check-pilot-run.mjs`, δέσιμο επανελέγχου πιλότου στο ίδιο εύρημα (`8b21125`). Μέτρηση πραγματικών ευρημάτων με `scripts/report-findings.mjs` (`33f6bc1`). Αφαίρεση δημόσιας διαδρομής προσθήκης πελάτη (`a7adee4`) και ιδιωτική ανακάλυψη selectors μέσα στην ανάθεση (`5775b68`). Συγχώνευση του PR #4 στο `main` (`59e94cf`).