# Τοπικός χώρος QA 2.0

## Τι περιλαμβάνει

Ο χώρος εργασίας εκτελεί μόνο το ενσωματωμένο συνθετικό fixture. Το UI επιτρέπει
σύνταξη σχεδίου, εκτέλεση, παρακολούθηση, έλεγχο, ιδιωτική παράδοση και ανάκληση.
Η SQLite κρατά σχέδια, εκτελέσεις, αποχαρακτηρισμένα τεκμήρια, εγκρίσεις,
προσβάσεις, έρευνα πελατών και ιστορικό ενεργειών. Το αρχείο βρίσκεται εκτός Git.

Το τοπικό διαπιστευτήριο είναι υπογεγραμμένο με κλειδί του διαχειριστή.
Δεσμεύεται σε tenant, project, ρόλο, ταυτότητα και χρόνο λήξης. Η επαλήθευση
και η ανάκληση εφαρμόζονται σε κάθε αίτημα. Οι ρόλοι είναι owner, operator,
runner, reviewer, recipient. Η έκδοση από το ίδιο κλειδί δεν αποδεικνύει
ότι δύο ονόματα αντιστοιχούν σε δύο ανεξάρτητους ανθρώπους.

## Εκκίνηση

Απαιτούνται Node.js 24 και οι ήδη δηλωμένες εξαρτήσεις του repository. Για
browser ελέγχους χρειάζεται εγκατεστημένο Chromium του Playwright. Το axe
χρησιμοποιείται για τους αυτοματοποιημένους ελέγχους προσβασιμότητας.

    STATE="$HOME/.local/state/qa-workstation-uqa"
    node scripts/uqa-workspace.mjs init --state "$STATE"
    node scripts/uqa-workspace.mjs issue --state "$STATE" --tenant demo --project pilot --subject operator1 --role operator
    node scripts/uqa-workspace.mjs issue --state "$STATE" --tenant demo --project pilot --subject runner1 --role runner
    node scripts/uqa-workspace.mjs issue --state "$STATE" --tenant demo --project pilot --subject reviewer1 --role reviewer
    node scripts/uqa-workspace.mjs issue --state "$STATE" --tenant demo --project pilot --subject owner1 --role owner
    node scripts/uqa-workspace.mjs issue --state "$STATE" --tenant demo --project pilot --subject client1 --role recipient
    node scripts/uqa-workspace.mjs serve --state "$STATE"

Τα διαπιστευτήρια εμφανίζονται στο stdout μόνο κατά τη ρητή έκδοσή τους.
Φύλαξέ τα ιδιωτικά και επικόλλησε κάθε φορά το αντίστοιχο στο UI. Η σελίδα
ακούει στο 127.0.0.1:4177, το fixture στο 127.0.0.1:4178. Οι παράμετροι
--port και --fixture-port αλλάζουν τις θύρες. Αλλαγή θύρας fixture
απαιτεί νέο σχέδιο. Το κλειδί και οι βάσεις δεν μπαίνουν στο Git.

## Διαδρομή

1. Με operator φόρτωσε πρότυπο, επιθεώρησε το JSON, αποθήκευσε και βάλε στην ουρά.
2. Με runner επίλεξε την εκτέλεση και τον αντίστοιχο driver. Η εκτέλεση
   δεσμεύει πόρους στον υπάρχοντα scheduler. Η λίστα ανανεώνεται από τη βάση.
3. Με ξεχωριστό reviewer επιθεώρησε τα αποτελέσματα και τα τεκμήρια και
   ενέκρινε ή απέρριψε το ακριβές digest.
4. Με owner όρισε το αναγνωριστικό παραλήπτη και δημοσίευσε. Ο recipient
   διαβάζει μόνο τη δική του παράδοση. Ο owner μπορεί να ανακαλέσει πρόσβαση
   ή ολόκληρη την άδεια. Η ανάκληση άδειας σταματά ενεργές εκτελέσεις.
5. Στην έρευνα πελατών φόρτωσε τον κατάλογο, βάλε δημόσια εταιρική πηγή,
   χρόνο παρατήρησης σε milliseconds και τις ανάγκες που τεκμηριώνει.
   Σύνδεσε IDs εγκεκριμένων τοπικών εκτελέσεων. Η αξιολόγηση επανελέγχει
   λήξη, tenant, τεκμήρια και ανάκληση. Οι προτεινόμενες αναζητήσεις
   παράγονται χωρίς αυτόματη επικοινωνία ή άντληση σελίδων.

Παράδειγμα πηγής για το JSON έρευνας με χρόνο που θα αντικατασταθεί από τον
χρόνο της πραγματικής παρατήρησης

    {"needs":[],"sources":[{"url":"https://example.com/product","kind":"product","observedAt":0,"supports":["rest-read"]}],"proofRuns":["run-example"]}

Οι πηγές δηλώνονται από τον operator. Το σύστημα ελέγχει μορφή και ηλικία,
χωρίς να επιβεβαιώνει το περιεχόμενο μιας εξωτερικής σελίδας. Η κατάσταση
fixture-pilot-review δείχνει ότι υπάρχουν τοπικά εγκεκριμένα δείγματα.
Η πώληση απαιτεί πραγματική εξουσιοδότηση, κατάλληλο pilot και υπογεγραμμένη
απόφαση. Το πεδίο canSell παραμένει false.

## Κάλυψη και περιορισμοί

Τα πρότυπα καλύπτουν web, REST, δομημένα GraphQL read queries, signed webhook
retries, native form validation, accessibility, synthetic performance, CRUD
και ροές helpdesk, κρατήσεων, CMS, LMS και συνδρομών. Οι επιχειρηματικοί
κανόνες εκτελούνται σε προσωρινές SQLite βάσεις. Η υποστήριξη GraphQL είναι
περιορισμένη σε ονομασμένα πεδία και scalar variables. Το fixture εξυπηρετεί
μόνο τη συγκεκριμένη δοκιμαστική πράξη.

Το εργαλείο SQLite επιτρέπει επιλεγμένες προβολές από ιδιωτικά αντίγραφα
μόνο για ανάγνωση και σύγκριση στιγμιότυπων. Οι PostgreSQL, MySQL, SQL Server
και MongoDB adapters εκκρεμούν.

Η διαγραφή λόγω retention εκτελείται από owner μέσω του API
POST /v1/retention/purge με JSON {}. Το offboarding είναι ρητή λειτουργία
του store με επιβεβαίωση tenant/project. Διαγράφει τα δεδομένα έργου και
απενεργοποιεί τα διαπιστευτήρια. Τα ελάχιστα audit metadata παραμένουν.
Τα backups και η φυσική διαγραφή δίσκου απαιτούν ξεχωριστή πολιτική.
Η απόκρυψη ελεύθερου κειμένου είναι ευρετική και χρειάζεται ανθρώπινο
έλεγχο πριν από κοινοποίηση.

Τοπική πρόσβαση μόνο, χωρίς δημόσια φιλοξενία, TLS, εταιρικό SSO, υποδομή
διαχείρισης μυστικών ή πραγματική πιστοποίηση πελάτη. Η πολιτική scope
απορρίπτει εξωτερικούς στόχους. Δεν αποστέλλονται μηνύματα ή αναφορές
εκτός της εφαρμογής. Η ουρά κρατά αποτυχημένες ή ληγμένες αβέβαιες
εκτελέσεις σε καραντίνα και απαιτεί χειροκίνητη διερεύνηση.

## Έλεγχοι

    node --test --test-concurrency=1 tests/universal-qa/*.test.mjs
    node --test --test-concurrency=1 tests/universal-qa/*.browser.mjs
    python3 design/qa-workstation-2.0/validate.py

Τα PLAYWRIGHT_MODULE, CHROMIUM_BIN, AXE_CORE_PATH μπορούν να δείχνουν
σε ήδη εγκατεστημένα τοπικά αρχεία. Τα τεστ χρησιμοποιούν προσωρινές
ιδιωτικές βάσεις και συνθετικές ταυτότητες.
