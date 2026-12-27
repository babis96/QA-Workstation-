# QA Workstation · Εργαλεία λειτουργίας

Εργαλεία γραμμής εντολών για το επόμενο επίπεδο (σχέδιο ΤΒ-016 έως 035). Όλα δουλεύουν με `node`, χωρίς browser, και αποδεικνύονται με `node scripts/check-ops.mjs`. Κανένα δεν έχει ακόμη συνδεθεί στο νυχτερινό workflow ή στη ροή πελάτη: τα τρέχεις εσύ ή τα συνδέουμε σε επόμενο βήμα.

| Εργαλείο | ΤΒ | Τι κάνει | Κωδικός εξόδου |
|---|---|---|---|
| `node scripts/stability.mjs run1.json run2.json run3.json [--quarantine q.json] [--confirm-at 2] [--strict]` | 016 | Ταξινομεί κάθε έλεγχο από πολλές εκτελέσεις (αρχεία `results.json`): σταθερός, επιβεβαιωμένη βλάβη (αποτυγχάνει σε όλες, τουλάχιστον 2), μη επιβεβαιωμένη (μία εκτέλεση), ασταθής (περνά και αποτυγχάνει). Η καραντίνα με λήξη κρύβει μόνο ασταθείς, ποτέ σταθερή βλάβη. | 1 με `--strict` αν υπάρχει επιβεβαιωμένη, ασταθής ή ληγμένη καραντίνα |
| `node scripts/run-readiness.mjs <baseURL>` | 018 | Πριν την εκτέλεση: ready, maintenance, blocked (403/429/bot protection), unreachable, error, misconfigured. Σελίδα που απλώς αναφέρει «captcha» ή «maintenance» δεν χαρακτηρίζεται φραγή. | 0 έτοιμο, 3 μη εκτελέσιμο |
| `node scripts/compare-runs.mjs prev.json curr.json [--required checkout.spec.ts,pricing.spec.ts] [--state s.json --write-state] [--gate] [--issues] [--json]` | 025, 033 | Εξάγει ευρήματα (αποτύπωμα ανεξάρτητο από συσκευή), τα συγκρίνει με την προηγούμενη εκτέλεση (νέο, επανερχόμενο, διορθωμένο), προτείνει go, go-with-risk ή no-go, κρατά κύκλο ζωής με επανάνοιγμα και SLA (24ω κρίσιμα, 72ω υψηλά, 168ω μέτρια). Ακάλυπτο υποχρεωτικό αρχείο ελέγχων δίνει no-go. Με `--issues` τυπώνει πρόχειρα issues (δεν στέλνει). | 1 με `--gate` αν no-go |
| `node scripts/notify.mjs --events out.json [--policy p.json] [--state s.json] [--send]` | 023 | Από γεγονότα ευρημάτων (`compare-runs --json`): κατάργηση διπλότυπων, κρίσιμα αμέσως, τα υπόλοιπα σε σύνοψη, ώρες ησυχίας (τη νύχτα μόνο στον `onCall`), κλιμάκωση σοβαρότητας. Dry-run από προεπιλογή. Με `--send` στέλνει σε Slack ή Teams από τις μεταβλητές `QA_SLACK_WEBHOOK`, `QA_TEAMS_WEBHOOK` (ποτέ σε αρχεία). | 1 αν αποτύχει αποστολή |
| `node scripts/prune-evidence.mjs <φάκελος> --days 30 [--dry-run] [--log prune-log.json]` | 022 | Διαγράφει τεκμήρια παλαιότερα από Ν ημέρες και γράφει αρχείο απόδειξης. Αρνείται το root του repo, φάκελο εκτός repo και το `.git`. | 1 σε μη επιτρεπτό φάκελο |
| `lib/evidence.cjs` → `redactText` | 022 | Αποκρύπτει email, τηλέφωνα, κάρτες (με έλεγχο Luhn), IBAN, tokens και κωδικούς σε κείμενο. Δεν αγγίζει αριθμούς παραγγελίας, SKU και τιμές. | |
| `node scripts/check-secrets.mjs` | 020 | Σαρώνει τα αρχεία του git (το repo είναι δημόσιο) για ιδιωτικά κλειδιά, GitHub/Slack/AWS/Google tokens, webhooks και κωδικούς σε URL. Τρέχει στο CI. Γραμμή με `qa-allow-secret` παραλείπεται, μόνο για εσκεμμένα δείγματα δοκιμών. | 1 αν βρει |
| `node scripts/check-feed.mjs <feedUrl> [--max 20]` | 031 | Συγκρίνει feed Google Merchant (RSS) με τις σελίδες προϊόντος: τιμή (ακρίβεια ενός λεπτού, προτεραιότητα `sale_price`), νόμισμα, διαθεσιμότητα, 404. Ζητά μόνο σελίδες του ίδιου origin με το feed. | 1 αν βρει ασυμφωνία |

## Τυπική ροή μετά από κάθε εκτέλεση

1. `run-readiness` πριν την εκτέλεση. Αν είναι μη εκτελέσιμο, δεν παράγονται ευρήματα.
2. Εκτέλεση. Το `results.json` κρατιέται ως `prev.json` για την επόμενη φορά.
3. `compare-runs prev.json results.json --required checkout.spec.ts,pricing.spec.ts --state clients/<πελάτης>/findings-state.json --write-state --json > out.json`.
4. `notify --events out.json --policy policy.json --state notify-state.json` (πρώτα dry-run).
5. Περιοδικά: `stability` πάνω σε 3 τουλάχιστον εκτελέσεις, και `prune-evidence` σε φάκελο τεκμηρίων.

Τα αρχεία κατάστασης (`findings-state.json`, `notify-state.json`, `prune-log.json`) περιέχουν δεδομένα ευρημάτων. Κράτησέ τα στον φάκελο `clients/` (εκτός git) ή σε ιδιωτικό repo.

## Όρια

- Δεν υπάρχει αποστολή email. Δεν υπάρχει συγχρονισμός με Jira ή GitHub Issues (τα issues είναι πρόχειρα, μόνο για εκτύπωση).
- Η απόκρυψη αφορά κείμενο. Screenshots δεν αποκρύπτονται ακόμη.
- Το `check-feed` διαβάζει JSON-LD από το HTML της σελίδας, όχι από JavaScript που τρέχει στον browser. Δεν καλύπτει feeds CSV ή Atom.
- Η σοβαρότητα προκύπτει από το όνομα του αρχείου ελέγχων (checkout, pricing, sandbox, journey: κρίσιμα). Δεν γνωρίζει επιχειρηματική σημασία.
- Το `stability` χρειάζεται πολλά `results.json`. Η αυτόματη συλλογή τους στο CI δεν έχει στηθεί.