# Τεχνικός σχεδιασμός

## Όρια του συστήματος

Το έργο επεκτείνεται αρχικά ως ενιαία εφαρμογή με διακριτά modules. Το dashboard καλεί την υπάρχουσα υπηρεσία. Ο planner δημιουργεί αμετάβλητο σχέδιο, η υφιστάμενη ουρά δεσμεύει πόρους, ο κατάλληλος driver εκτελεί και ένας κοινός μηχανισμός αποθηκεύει αποτελέσματα. Η αποτυχία του AI δεν σταματά deterministic tests. Η διαθεσιμότητα ενός driver δεν αποτελεί εξουσιοδότηση χρήσης.

| Σημερινό σημείο αναφοράς | Προτεινόμενη επέκταση | Όριο συμβατότητας |
|---|---|---|
| lib/qbe-product-contract.cjs, lib/qbe-onboarding.cjs | Offer ανά προφίλ, ξεχωριστή σύμβαση τεχνικής κάλυψης | Το ECJA-099 μένει στο commerce. Καμία αυτόματη επιλογή τιμής |
| lib/qbe-adapter-registry.cjs | Registry ανά platform, capability, driver version και περιβάλλον | Διατήρηση review, promotion και rollback. Το generic δεν εγγυάται καθολική κάλυψη |
| lib/qbe-execution-plan.mjs | Κοινός planner που δέχεται επιμέρους strategies | Shipping, SKU και payment fixtures μόνο στην προέκταση commerce |
| lib/qbe-execution-gateway.mjs, lib/qbe-reserved-runner.mjs | Προέλεγχος ανά ενέργεια και δέσμευση του συγκεκριμένου πόρου | Χωρίς δεύτερη ουρά ή παράκαμψη stop |
| lib/qbe-evidence-provenance.cjs, lib/qbe-finding-clusters.cjs | Ενιαία συσχέτιση ανά run, build και assertion | Διατηρούνται τα αρχικά IDs και οι υπάρχουσες υπογραφές |
| lib/qbe-delivery.cjs, lib/qbe-retest-jobs.cjs, lib/qbe-recurring.cjs | Παραλαβή, σύγκριση, ανάκληση και επανεκτέλεση ανά προφίλ | Ποτέ παράδοση από draft ή μεταβολή παλαιού report |

Τα σημεία αναφοράς είναι υποψήφια για επαναχρησιμοποίηση. Το UQA-101 εξετάζει τα πραγματικά συμβόλαια και τις διαφορές στην τότε έκδοση πριν από αλλαγή.

## Μοντέλο δεδομένων

Κάθε εγγραφή ανήκει σε tenant και project. Οι σχέσεις επαληθεύουν και τα δύο πεδία πριν την ανάγνωση και την εγγραφή. Οι αλλαγές που επηρεάζουν εγκρίσεις παράγουν νέα έκδοση.

| Οντότητα | Βασικές πληροφορίες και κανόνας |
|---|---|
| ProjectProfile | id, revision, kind, capabilities[], locale, businessRulesRef, supportedTargets. Επιτρέπεται σύνθεση π.χ. SaaS και API |
| Environment | origin allowlist, buildRef, region, dataClass, secretRefs, sinkRefs, devicePool. Διαφορετική ταυτότητα για staging και production |
| Grant | owner, evidenceRef, validFrom, expiry, environments, actions, paths, methods, recipients, retention, costCap. Ανάκληση ισχύει και σε queued runs |
| Requirement | source, revision, risk, acceptanceExamples, requiredCaseRefs. Αλλαγή δημιουργεί επανεξέταση |
| CaseTemplate | stableId, version, parameterSchema, roles, preconditions, steps, expected, cleanup, evidencePolicy |
| Plan | immutable refs προς profile, requirements, build, grant, cases, matrix, fixtures, exclusions, limits, reviewer και digest |
| Run / Attempt | planId, lease, runner, inputSeed, environmentSnapshot, start, end, stopReason, retryOf. Κάθε retry αποτελεί νέο attempt |
| Observation | case, step, expected, actual, comparator, units, observedAt, verdict, reason, evidenceRefs |
| Finding | symptom, linked observations, severity, priority, confidence, reproduction, ownership, reviewer και disposition. Διατηρεί πολλές εμφανίσεις |
| Artifact | immutable ID, digest, access class, redaction status, retentionUntil, deletion receipt. Τα ευαίσθητα bytes αποθηκεύονται ιδιωτικά |
| Delivery / Retest | approved snapshot, recipient, expiry, receipt, priorFinding, comparedBuilds, comparableAxes, outcome |

## Συμβάσεις modules

1. **discover(profile, grant)** επιστρέφει πιθανά targets, πηγή, βεβαιότητα και μη υποστηριζόμενες περιοχές. Αρχικά μόνο επιτρεπόμενη ανάγνωση. Ο χρήστης επιβεβαιώνει αμφίβολη αντιστοίχιση.
2. **compile(scope, requirements, cases, matrix)** παγώνει το πλάνο. Αφαιρεί μόνο τεκμηριωμένες εξαιρέσεις. Για κάθε υποχρεωτικό συνδυασμό χωρίς driver εκδίδει BLOCKED. Προβάλλει κόστος, αριθμό ενεργειών και μεταβολές δεδομένων.
3. **prepare(run)** επαληθεύει άδεια, lease, όρια, clock, έκδοση, ιδιωτικό χώρο, sink και δυνατότητα cleanup. Δημιουργεί καταγεγραμμένο seed.
4. **execute(step)** δέχεται αποκλειστικά επιτρεπόμενη πράξη με typed inputs, targetRef, timeout και sideEffect. Επαναλαμβάνει αυτόματα μόνο ασφαλείς αναγνώσεις εντός ορίου. Για μεταβολές απαιτεί operation ID και επιβεβαίωση αποτελέσματος πριν από επανάληψη.
5. **assert(observation, rule)** συγκρίνει πραγματική τιμή με ανεξάρτητο προσδοκώμενο αποτέλεσμα. Χρήματα σε ακέραιες υπομονάδες και ρητό νόμισμα, χρόνοι με ζώνη, σύνολα με σταθερό ID. Δεν συνάγει επιχειρηματικό κανόνα από την ίδια την τιμή που ελέγχει.
6. **cleanup(ledger)** αναιρεί μόνο δεδομένα του run εντός άδειας. Μετά από ανάκληση σταματά τις μεταβολές και απομονώνει το περιβάλλον για εξουσιοδοτημένη αποκατάσταση.
7. **publishSnapshot(review)** ελέγχει αρμοδιότητα, digest, περιεχόμενο, παραλήπτη και λήξη. Κάθε αλλαγή καταργεί την προηγούμενη έγκριση. Οι ειδοποιήσεις αποστέλλονται μόνο με ρητή άδεια.

## Ενδεικτική περιγραφή περίπτωσης

```json
{
  "stableId":"crm.contact.rename","version":1,"profile":"saas",
  "roles":["manager"],"environment":"owned-fixture",
  "preconditions":["seed.contact","grant.contact.update"],
  "steps":[
    {"action":"open","targetRef":"seed.contact"},
    {"action":"fill","targetRef":"contact.name","valueRef":"seed.newName"},
    {"action":"save","operationRef":"run.rename"},
    {"action":"reload","targetRef":"seed.contact"}
  ],
  "expected":[{"targetRef":"contact.name","comparator":"equals","valueRef":"seed.newName"}],
  "cleanup":["restore.seed.contact","verify.restored"],
  "evidencePolicy":"redacted-diff"
}
```

## Κύκλος ζωής και σφάλματα

Draft → Reviewed → Authorized → Queued → Running → Reconciled → Reviewed results → Approved delivery → Received → Retest ή Closed. Η κατάσταση εκτέλεσης είναι ανεξάρτητη από το verdict. Στο pause αποθηκεύεται τελευταίο επιβεβαιωμένο βήμα. Στο resume ξαναελέγχονται grant, build και cleanup ledger. Με αλλαγή scope επιστροφή σε Draft. Αποτυχία cleanup οδηγεί σε καραντίνα και ειδοποίηση operator.

| Verdict | Ερμηνεία |
|---|---|
| PASS | Όλες οι απαιτούμενες παρατηρήσεις ικανοποιούν τον κανόνα |
| FAIL | Επαρκές τεκμήριο απόκλισης από έγκυρο κανόνα |
| BLOCKED | Λείπει προϋπόθεση ή άδεια |
| INCONCLUSIVE | Ελλιπής ή αντιφατική παρατήρηση |
| ERROR | Αποτυχία runner, driver ή fixture |
| NOT_APPLICABLE | Αιτιολογημένη μη εφαρμογή με έγκριση |
| OUT_OF_SCOPE | Εκτός εγκεκριμένης συμφωνίας |

Κανένα υποχρεωτικό κενό δεν κρύβεται από μέσο όρο. Κάθε release policy βλέπει ξεχωριστά αποκλίσεις εφαρμογής, σφάλματα συστήματος και εκκρεμή τεκμήρια.
