# QA Workstation · Οδηγός ανάθεσης πελάτη

Βήματα από τη συμφωνία έως την εκτέλεση. Κάθε ανάθεση έχει δικό της φάκελο και δεν αναμειγνύεται με άλλη (ΤΒ-001, ΤΒ-008).

## 1. Ιδιωτικός χώρος

Δουλεύεις σε ιδιωτικό repo ή τοπικά. Ο φάκελος `clients/` και το `pilot/pilot.json` είναι στο `.gitignore`. Το δημόσιο workflow δέχεται μόνο το demo site και μπλοκάρει τα `SITE_URL`, `QA_USER`, `QA_PASS` και `QA_SITES`.

## 2. Δημιουργία ανάθεσης

```sh
npm run new-engagement -- --client shop-01 --url https://staging.shop.gr --env staging
```

Δημιουργεί το `clients/shop-01-staging/` με `sites.json`, `pilot.json` και `CONSENT.md`. Δεν αντικαθιστά ποτέ υπάρχουσα ανάθεση. Δεν δέχεται παραγωγή ως περιβάλλον ούτε `http` εκτός loopback.

## 3. Συμπλήρωση

- Στο `sites.json` αντικατάστησε όλα τα `TODO` (SKU, παραλλαγή, ποσότητα, υποσύνολο, ημερομηνία έγκρισης, selectors). Τα TODO μπλοκάρουν την εκτέλεση.
- Στο `CONSENT.md` και στο `pilot.json` (`consent`) κατέγραψε τη συναίνεση του πελάτη και το ιδιωτικό staging.
- Στοιχεία σύνδεσης μόνο ως secrets `QA_USER` και `QA_PASS`.

## 4. Έλεγχος ετοιμότητας

```sh
npm run preflight -- clients/shop-01-staging --online
```

Ελέγχει πληρότητα, συνέπεια μεταξύ `sites.json` και `pilot.json`, ότι οι υποχρεωτικές διαδρομές συμφωνούν με το `agreedJourneys`, ότι οι διαδρομές μένουν στο ίδιο origin, και (με `--online`) ότι το site απαντά. Η φραγή πρόσβασης ή η ανακατεύθυνση εκτός origin εμφανίζονται ως προειδοποίηση.

## 5. Εκτέλεση

PowerShell: `$env:QA_SITES="clients/shop-01-staging/sites.json"; npx playwright test`
Bash: `QA_SITES=clients/shop-01-staging/sites.json npx playwright test`

Μετά: αναφορά με `npm run client-report` και καταγραφή των μετρικών στο `pilot.json`, με `npm run pilot -- clients/shop-01-staging/pilot.json`.

## Όρια

Ο έλεγχος ετοιμότητας δεν αποδεικνύει ότι οι selectors είναι σωστοί. Αυτό φαίνεται στην πρώτη εκτέλεση. Δεν υποκαθιστά τη γραπτή συμφωνία με τον πελάτη.