# QA Workstation · Πρωτόκολλο πιλότου (ΤΒ-015)

Συμπληρώνει το σχέδιο ΤΒ-001–015. Δεν δηλώνει ότι το ΤΒ-015 ολοκληρώθηκε: η πύλη περνά μόνο με πραγματικά στοιχεία πελάτη στο `pilot/pilot.json`. Το `scripts/pilot-metrics.mjs` υπολογίζει τις μετρικές και την πύλη. Οι άγνωστες τιμές μένουν «άγνωστο» και δεν μετρούν ως επιτυχία.

## Πριν ξεκινήσει ο πιλότος

1. **Συναίνεση και scope.** Γραπτή συμφωνία για domain, ιδιωτικό staging, επιτρεπόμενες ενέργειες, εξαιρέσεις (πληρωμή, πραγματική αποστολή φόρμας), συσκευές, παραλήπτη και τρόπο επανελέγχου. Στο `pilot.json`: `consent.customerConsented` και `consent.privateStaging`.
2. **Ιδιωτικό repo.** Δεδομένα πελάτη δεν μπαίνουν ποτέ στο δημόσιο workflow, που δέχεται μόνο το demo site.
3. **Ανάθεση.** Συμπληρώνεται το `checkoutScope` στο `sites.json` (clientId, environment, revision, διαδρομές). Τα id των διαδρομών αντιγράφονται στο `agreedJourneys`.
4. **Λογαριασμός δοκιμών.** Τα στοιχεία μπαίνουν μόνο ως secrets (`QA_USER`, `QA_PASS`).

## Ροή και τι καταγράφεται

| Βήμα | Ρόλος | Καταγραφή στο `pilot.json` |
|---|---|---|
| Εκτέλεση | QA | `completedJourneys`, `blockedJourneys` με αιτία (`store-fault`, `missing-data`, `access-blocked`, `runner-fault`) |
| Διαλογή | QA | ανά εύρημα: `state` (`examined`, `confirmed`, `rejected`) και `triageMinutes` |
| Παράδοση | QA lead | `timeline.agreedAt`, `timeline.deliveredAt` |
| Αναπαραγωγή | Developer πελάτη | `reproducedByDeveloper` (true/false, null όσο δεν έχει απαντήσει) |
| Επανέλεγχος | QA | `retest.findingId`, `retest.cleanRepeat` (μόνο καθαρή επανάληψη του ίδιου ελέγχου επιβεβαιώνει διόρθωση) |
| Κάλυψη | Ιδιοκτήτης | `ownerExplainedOutOfCoverage`: μπορεί να εξηγήσει τι έμεινε εκτός κάλυψης |

## Πύλη αποδοχής ΤΒ-015

Περνά μόνο αν ισχύουν και τα έξι: συναίνεση με ιδιωτικό staging, όλες οι συμφωνημένες διαδρομές ολοκληρωμένες, ένα επιβεβαιωμένο εύρημα που αναπαρήγαγε ο developer του πελάτη, παράδοση αναφοράς, καθαρός επανέλεγχος και εξήγηση της κάλυψης από τον ιδιοκτήτη. Μπλοκαρισμένη διαδρομή μένει ακάλυπτη και δεν μπορεί να δώσει ένδειξη επιτυχίας.

## Χρήση

```sh
cp pilot/pilot.template.json pilot/pilot.json   # συμπλήρωσε με πραγματικά στοιχεία
node scripts/pilot-metrics.mjs pilot/pilot.json            # αναφορά
node scripts/pilot-metrics.mjs pilot/pilot.json --strict   # κωδικός 1 αν εκκρεμεί κριτήριο
node scripts/check-pilot.mjs                               # απόδειξη ότι η πύλη δεν ξεγελιέται
```

Το `pilot/pilot.json` περιέχει στοιχεία πελάτη. Κράτα το σε ιδιωτικό repo ή τοπικά, όχι στο δημόσιο.

## Όρια

Το αρχείο δεν αλλάζει το 14/15 του dashboard. Η ενημέρωση του οροσήμου 015 γίνεται στο `dashboard.mjs` μόνο όταν υπάρχει απόδειξη αποδοχής από πραγματικό πελάτη.