# Κατάλογος στόχων δοκιμών

Οι αριθμοί είναι στόχοι σχεδιασμού για μοναδικά templates. Δεν αποτελούν υλοποιημένα tests. Μια παραλλαγή γλώσσας, δεδομένων, ανάλυσης ή browser αυξάνει τις εκτελέσεις, όχι τα templates. Κάθε template έχει μία κύρια οικογένεια και προαιρετικά πρόσθετα tags.

| Family | Target | Owner | Κατανομή σχεδιασμού |
|---|---:|---|---|
| Website | 150 | UQA-208 | 45 navigation, 35 content, 30 media, 25 controls, 15 errors |
| Forms | 120 | UQA-207 | 40 boundaries, 30 types, 25 dependencies, 25 submissions |
| Authentication | 80 | UQA-302 | 25 lifecycle, 20 recovery, 20 session, 15 federation |
| Roles | 80 | UQA-303 | 30 visibility, 30 actions, 20 membership |
| CRUD | 100 | UQA-305 | 40 lifecycle, 30 grids, 30 persistence |
| Workflows | 100 | UQA-312 | 20 CRM, 20 HR and projects, 20 booking, 20 CMS and LMS, 20 SaaS |
| Commerce | 200 | UQA-612 | 40 product, 40 cart, 45 pricing, 45 checkout, 30 sandbox |
| API | 150 | UQA-508 | 55 REST, 35 GraphQL, 30 events, 30 versioning |
| Database | 80 | UQA-507 | 25 relational, 15 documents, 20 consistency, 20 migration |
| Visual | 80 | UQA-603 | 30 layout, 25 typography and color, 25 changes |
| Responsive | 80 | UQA-601 | 30 widths, 15 orientation, 20 inputs, 15 zoom |
| Accessibility | 100 | UQA-605 | 40 semantics, 20 contrast, 20 keyboard, 20 assisted |
| Performance | 60 | UQA-607 | 20 loading, 15 interactions, 15 capacity, 10 recovery |
| Localization | 80 | UQA-608 | 25 strings, 20 layout, 20 time, 15 numeric formats |
| Files | 80 | UQA-609 | 20 uploads, 20 imports, 20 exports, 20 notifications via UQA-610 |
| Reliability | 80 | UQA-611 | 25 network, 20 retry, 20 recovery, 15 persistence |
| Mobile | 150 | UQA-805 | 40 lifecycle, 35 permissions, 35 navigation, 40 hardware |
| Desktop | 80 | UQA-1005 | 20 installation, 20 windows, 20 system, 20 recovery |
| AI | 100 | UQA-906 | 25 grounding, 20 instructions, 20 context, 20 structured output, 15 economics |

**Σύνολο 1.950.** Για τα 121 σενάρια ECJA γίνεται αντιστοίχιση ανά ID με τις απαιτήσεις και τα πραγματικά assertions. Το πλήθος νέων templates προκύπτει μετά τον έλεγχο ισοδυναμίας. Απαγορεύεται η διπλή καταμέτρηση.

## Πίνακας εκτέλεσης

- Βασικό web lab με Chromium, Firefox και WebKit, στα 360×800, 390×844, 768×1024 και 1440×900. Η ενεργή σύμβαση και οι αρχικές υποχρεώσεις υπερισχύουν όταν έχουν αυστηρότερα όρια.
- Διευρυμένα πλάτη 320, 375, 412, 430, 820, 1024, 1280, 1366, 1536, 1920 και 2560 px. Για κάθε νέο breakpoint ο planner επιλέγει επίσης τις γειτονικές τιμές όπου συμφωνήθηκε.
- Κρίσιμες διαδρομές εκτελούνται σε όλους τους απαιτούμενους συνδυασμούς. Για προαιρετικές διαστάσεις επιτρέπεται ζευγαρωτή κάλυψη με εξαγωγή των κενών. Επιλογή βάσει κινδύνου δεν αφαιρεί ήδη συμφωνημένη περίπτωση.
- Κάθε οικογένεια απαιτεί καθαρό control, γνωστό σφάλμα και περίπτωση ελλιπούς προϋπόθεσης. Καταγράφονται αναμενόμενο verdict, πραγματικό verdict, trace και cleanup. Ανεξάρτητος reviewer ελέγχει τις αποκλίσεις.
- Η φυσική συσκευή απαιτεί μοντέλο, OS, driver και απόδειξη αποκατάστασης. WebKit σε Linux δεν αποδεικνύει Safari σε iPhone. Native coverage αναφέρεται χωριστά.

## Μετρικές

Ο παρονομαστής N είναι το πλήθος μοναδικών απαιτούμενων συνδυασμών case × data × target στο παγωμένο σχέδιο μετά από εγκεκριμένες εξαιρέσεις. Για N=0 η κάλυψη είναι άγνωστη. Τα retries δεν αυξάνουν το N.

- Αποφασιστική κάλυψη = (PASS + FAIL) / N. Τα BLOCKED, ERROR, INCONCLUSIVE και μη εκτελεσμένα παραμένουν στον παρονομαστή.
- Pass rate = PASS / (PASS + FAIL), με χωριστή προβολή αποφασιστικής κάλυψης. Μηδενικός παρονομαστής εμφανίζεται ως μη διαθέσιμος.
- Αστάθεια = συγκρίσιμες περιπτώσεις με εναλλαγή PASS και FAIL / περιπτώσεις με τουλάχιστον δύο συγκρίσιμες εκτελέσεις. Προβάλλεται και η πρώτη αποτυχία.
- Για seeded fixtures καταγράφονται TP, FP, FN ανά οικογένεια, με αντιστοίχιση symptom και expected ID. Άγνωστη αλήθεια δεν προσμετράται.
- Για μετρήσεις απόδοσης καταγράφονται πλήθος, περιβάλλον, cache, περίοδος και κατανομή. Σύγκριση μόνο με ίδιες συνθήκες και προσυμφωνημένο όριο. Για AI επιπλέον model, prompt, corpus, επαναλήψεις και διαφωνίες αξιολογητών.
