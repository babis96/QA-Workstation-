# QA Autopilot

Αυτόματος έλεγχος ποιότητας για eShop και ιστοσελίδες. Τρέχει μόνος του, κρατά ιστορικό και δημοσιεύει dashboard.

## Τι ελέγχει
- **smoke**: αρχική, σύνδεσμοι, εικόνες, αναζήτηση, προϊόν → καλάθι
- **crawl**: ανίχνευση όλου του site (BFS, μέχρι `crawl.max` σελίδες) με έλεγχο κάθε σελίδας
- **checkout**: φτάνει μέχρι τη φόρμα, δεν υποβάλλει ποτέ παραγγελία
- **api**: endpoints που ορίζεις στο `sites.json` (μόνο GET/HEAD): status, χρόνος, πεδία JSON
- **seo**, **accessibility** (axe-core), **performance** (LCP, CLS, TTFB), **security** (παθητικοί έλεγχοι), **responsive**
Όλα σε desktop και σε κινητό (Pixel 7). Οι 401/403/429 μετράνε ως προειδοποίηση και όχι ως αποτυχία.

## Ρύθμιση (`sites.json`)
```json
{ "sites": [
  { "name": "myshop", "baseURL": "https://myshop.gr",
    "product": ".product-card a", "addToCart": "#add",
    "crawl": { "max": 40 },
    "api": [ { "path": "/api/products", "status": 200, "maxMs": 1500, "json": ["data"] } ],
    "skip": ["security"],
    "thresholds": { "lcp": 3000 } }
] }
```

## Αποτελέσματα
- **Dashboard** (GitHub Pages, από τον φάκελο `docs`): ποσοστό επιτυχίας, τάση ταχύτητας, αποτυχίες, επαναλαμβανόμενα προβλήματα. Το ιστορικό αποθηκεύεται στο `docs/history.json`.
- **Issue** με ετικέτα `qa-autopilot`: ένα ανοιχτό, και οι επόμενες αποτυχίες προστίθενται ως σχόλια.
- **Ειδοποιήσεις** (προαιρετικά, secrets στο repo): `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`, ή `DISCORD_WEBHOOK`.
- **Ανάλυση με Claude** (προαιρετικά): secret `ANTHROPIC_API_KEY`. Έχει κόστος API και στέλνει μόνο τα μηνύματα σφάλματος.

## Πού τρέχει
- GitHub Actions: σε κάθε push, κάθε βράδυ 03:00, και χειροκίνητα με επιλογή URL.
- Docker: `docker build -t qa . && docker run --rm -e SITE_URL=https://example.com qa`
- Τοπικά: `npm install && npx playwright install chromium firefox webkit && npx playwright test`

## Σημαντικό
- Έλεγχε μόνο sites που ανήκουν σε εσένα ή σε πελάτη που σου έχει δώσει άδεια.
- Σε δημόσιο repo το dashboard και τα issues είναι ορατά σε όλους. Για πελάτες χρησιμοποίησε ιδιωτικό repo.

## Επίπεδο 2
- **Οπτικός έλεγχος (`visual`)**: συγκρίνει στιγμιότυπα με «βάση» που αποθηκεύεται στο repo. Η πρώτη φορά δημιουργεί τη βάση. Σκόπιμη αλλαγή εγκρίνεται από Actions → Run workflow με `update_baselines`. Ρύθμιση: `"visual": { "paths": ["/", "/cart"], "mask": [".banner"], "tolerance": 0.02 }`.
- **Σύνδεση χρήστη (`login`)**: ορίζεται στο `sites.json` (`"login": { "path": "/login", "user": "#email", "pass": "#password", "submit": "button[type=submit]", "success": "#logout", "negative": false }`). Τα στοιχεία μπαίνουν ΜΟΝΟ ως secrets `QA_USER` και `QA_PASS` (ή `QA_USER_<ΟΝΟΜΑ>`), ποτέ στον κώδικα. Χρησιμοποίησε ειδικό λογαριασμό δοκιμών.
- **Νέες αποτυχίες**: το dashboard ξεχωρίζει όσες είναι ΝΕΕΣ από το προηγούμενο τρέξιμο και δείχνει πόσες διορθώθηκαν. Οι ειδοποιήσεις στέλνονται μόνο για νέες.
- **Αναφορά PDF**: `docs/report.pdf`, έτοιμο για αποστολή σε πελάτη (σύνδεσμος στο dashboard).
- **Αυτόματο κλείσιμο issue** όταν περάσουν όλοι οι έλεγχοι.

## Πρώτη παράδοση σε πελάτη

Σε ιδιωτικό checkout, ρύθμισε ένα site στο `sites.json`, τις συμφωνημένες σελίδες και το τελευταίο επιτρεπόμενο βήμα checkout. Εκτέλεσε `npm test` και εξέτασε τα ευρήματα στο Playwright report. Για ανεξάρτητο HTML και PDF της ίδιας εκτέλεσης:

```sh
npm run client-report -- results.json "όνομα όπως στο sites.json" first-delivery
```

Ο φάκελος παράδοσης πρέπει να είναι νέος. Περιέχει μόνο index.html και report.pdf. Το εργαλείο ελέγχει το όνομα του site σε όλες τις περιπτώσεις και απορρίπτει κενά ή μικτά αποτελέσματα. Η εξαγωγή λειτουργεί τοπικά χωρίς GitHub Pages ή κοινό ιστορικό. Πριν παραδώσεις έλεγξε τα μηνύματα σφάλματος για προσωπικά στοιχεία. Η εξομοίωση κινητού, οι παραλείψεις και η κάλυψη μέχρι τη φόρμα checkout αναγράφονται στο συμφωνημένο πεδίο εργασίας. Για τον πρώτο έλεγχο συμφωνήστε URL, περιβάλλον, επιτρεπόμενες ενέργειες και τρόπο επανελέγχου.

## Συμφωνημένη διαδρομή checkout (ΤΒ-001–005)

Στο αντικείμενο του site στο `sites.json` πρόσθεσε `checkoutScope`. Παράδειγμα για δοκιμαστικό κατάστημα (προσάρμοσε τους selectors στο πραγματικό DOM):

```json
{
  "checkoutScope": {
    "clientId": "shop-01",
    "environment": "staging",
    "revision": "v1",
    "journeys": [
      {
        "id": "guest-checkout",
        "required": true,
        "path": "/shop",
        "sku": "T42",
        "variant": "M",
        "quantity": 2,
        "subtotal": "24.00",
        "currency": "EUR",
        "approvedOn": "2026-12-18",
        "selectors": {
          "search": "#search",
          "product": "#product",
          "variant": "#variant",
          "quantity": "#quantity",
          "add": "#add",
          "cart": "#cart",
          "sku": "#sku",
          "cartVariant": "#cartVariant",
          "cartQuantity": "#cartQuantity",
          "subtotal": "#subtotal",
          "currency": "#currency",
          "checkout": "#checkout",
          "form": "#form"
        }
      }
    ]
  }
}
```
Η διαδρομή αναζητά με Enter, επιλέγει παραλλαγή σε select και ποσότητα σε input, προσθέτει στο καλάθι και διαβάζει τις ορατές τιμές της συγκεκριμένης γραμμής. Το υποσύνολο δηλώνεται όπως πρέπει να εμφανίζεται στην οθόνη. Η δοκιμή σταματά στην ορατή φόρμα checkout. Για εξαίρεση δήλωσε required=false. Διατήρησε σταθερά clientId, environment και id και αύξησε το revision όταν αλλάζει η ανάθεση. Για εξατομικευμένο έλεγχο χρησιμοποίησε το προφίλ, χωρίς SITE_URL override.

## Χειροκίνητα ευρήματα και PDF παράδοσης

Άνοιξε το HTML μίας εκτέλεσης για ένα site και επίλεξε **Καταχώριση χειροκίνητου ευρήματος**. Συμπλήρωσε τίτλο, βήματα, αναμενόμενο, πραγματικό και επίπτωση. Το προαιρετικό screenshot αποθηκεύεται μέσα στην αναφορά. Τα ευρήματα μένουν στον συγκεκριμένο browser και στην ίδια εκτέλεση. Για άμεσο PDF χρησιμοποίησε **Εκτύπωση / PDF**. Για φορητή παράδοση κατέβασε τις σημειώσεις και εκτέλεσε:

```sh
npm run client-report -- results.json "όνομα όπως στο sites.json" delivery-with-review manual-qa.json
```

Το HTML και το PDF της παράδοσης περιλαμβάνουν τα χειροκίνητα και τα αυτόματα ευρήματα. Χρησιμοποίησε το αρχικό results.json, καθώς το αρχείο σημειώσεων συνδέεται με τον πελάτη και το αποτύπωμα της συγκεκριμένης εκτέλεσης.

## Cross-browser checkout και πρόοδος eShop

Η ίδια checkout.spec.ts εκτελείται σε Chromium desktop, Chromium με εξομοίωση Pixel 7, Firefox desktop και WebKit desktop. Τα πρόσθετα projects περιορίζονται στο checkout. Για τοπική επαλήθευση: `npx playwright install --with-deps chromium firefox webkit` και `node scripts/check-checkout.mjs` με διαθέσιμα pdftotext και pdfimages.

Ο εσωτερικός δείκτης eShop μετρά ισόβαρα τα 14 ορόσημα του σχεδίου 001–013 και 015, συν την επαλήθευση cross-browser. Το 014 αφορά φόρμες CRM. Μερική παράδοση δεν λαμβάνει βαθμό. Η κατάσταση των οροσήμων αναθεωρείται στο dashboard.mjs όταν υπάρχει απόδειξη αποδοχής. Το ποσοστό επιτυχίας της κάθε εκτέλεσης υπολογίζεται ανεξάρτητα.

## ΤΒ-010 · Σύγκριση τιμολόγησης UI και API

Προαιρετικό `pricing` ανά site. Το `rule` περιγράφει το συμφωνημένο καθεστώς ΦΠΑ/αποστολής. Κάθε στοιχείο του `cases` δηλώνει id, sku, quantity, coupon, page, api και εγκεκριμένες τιμές `expected` σε ακέραια λεπτά EUR για subtotal, discount (θετικό ποσό), net, vat, shipping και total. Οι `selectors` με τα ίδια έξι ονόματα εντοπίζουν τα ορατά ποσά (δύο δεκαδικά, τελεία ή κόμμα, χωρίς διαχωριστικά χιλιάδων). Τα quantity, coupon και apply χειρίζονται τη φόρμα και το ready πρέπει να γίνεται ορατό μόλις εφαρμοστεί η νέα τιμολόγηση. Το GET API λαμβάνει sku, quantity και coupon και επιστρέφει currency=EUR και τα έξι ποσά σε λεπτά. Προσαρμόστε τα δεδομένα στο εγκεκριμένο προφίλ κάθε καταστήματος.

Το scripts/check-pricing.mjs περιέχει πλήρες προφίλ οκτώ περιπτώσεων και εκτελεί δύο γύρους σε τέσσερα προφίλ browser. Ο ΦΠΑ 24% και οι υπόλοιποι κανόνες αποτελούν παραδοχές του fixture.

- **Προσβασιμότητα διαδρομών (ΤΒ-011, `journey-a11y`)**: τα βασικά κουμπιά δεν καλύπτονται, η φόρμα checkout δουλεύει με πληκτρολόγιο με ορατό focus και τα πεδία έχουν όνομα. Δεν υποβάλλει ποτέ φόρμα.

Το `scripts/check-journey-a11y.mjs` αποδεικνύει ότι οι έλεγχοι ΤΒ-011 και ΤΒ-012 πιάνουν ελεγχόμενες βλάβες (κάλυμμα μόνο στο κινητό, παγίδα πληκτρολογίου, έλλειψη focus και ετικετών, μόνιμη καθυστέρηση) και δεν αποτυγχάνουν από μία αργή φόρτωση. Τρέχει σε κάθε pull request και χειροκίνητα από Actions → Client report regression.


### Deliveries and privacy (TB-005–009)

Client exports are staged in a private directory on the destination filesystem, checked, and atomically published with `receipt.json` (SHA-256 of input and files). Existing packages are never overwritten by another exporter. If a process is killed, inspect and remove its `.qa-lock` and private `.qa-export-*` staging directory only after confirming the process ended. Use a uniquely named report per client/environment; mixed checkout scopes are rejected. Screenshot publication requires an explicit approval checkbox. Review/redact evidence before handing it to the client. The public workflow accepts only the existing demo shop, does not use customer credentials or paid AI, and must not be used for client data. Private customer runs are local or in a private repository; delete temporary reports and raw evidence according to the agreed retention policy. Paid triage is off unless explicitly enabled locally with `QA_ENABLE_PAID_TRIAGE=1`.

### Read-only API and loopback sandbox (TB-013/014)

API contracts support expected status, headers, JSON field types and exact values, and latency. GET/HEAD only, approved origin only, no redirect following. `node scripts/check-sandbox.mjs` tests a real local HTTP service and Chromium with success, decline, cancellation, duplicate submit, order total/currency and CRM receipt. It deliberately injects wrong API types, duplicate orders, and a false CRM thank-you response. The sandbox contract is expressly restricted to approved `http://127.0.0.1` targets; no live payment or messages. A real external payment/CRM test provider and actual customer pilot are not certified by these fixtures.


### Technical acceptance and release readiness

See [QA_WORKSTATION_ACCEPTANCE.md](design/QA_WORKSTATION_ACCEPTANCE.md) for the verified technical gates and the exact GitHub Actions evidence. The eShop roadmap now distinguishes fixture-based technical certification (14/15 milestones) from a real customer pilot (TB-015). The local CRM and API extension is separately verified. Manual findings can link a failure from the same run; the exporter rejects unknown references. Validation-focus tests are limited to explicitly approved loopback fixtures, and product-level latency is tested separately from homepage performance. Real customer evidence belongs in a private environment, not this public demo workflow.

## Πιλότος πελάτη (ΤΒ-015)

Το `design/QA_PILOT_PROTOCOL.md` ορίζει συναίνεση, ροή και πύλη αποδοχής. Συμπλήρωσε το `pilot/pilot.json` (από το `pilot/pilot.template.json`) και τρέξε `node scripts/pilot-metrics.mjs pilot/pilot.json`. Το `node scripts/check-pilot.mjs` αποδεικνύει ότι η πύλη δεν περνά χωρίς πραγματικά στοιχεία. Δεν αλλάζει το 14/15 του dashboard.


## Ανάθεση πελάτη

`npm run new-engagement -- --client shop-01 --url https://staging.shop.gr --env staging` δημιουργεί ιδιωτικό φάκελο στο `clients/` (εκτός git). Το `npm run preflight -- clients/<φάκελος> --online` ελέγχει ετοιμότητα πριν το τρέξιμο, και η εκτέλεση γίνεται με `QA_SITES`. Οδηγός: `design/QA_ENGAGEMENT_RUNBOOK.md`.

## Ανακάλυψη selectors σε ιδιωτικό repository

`bash ~/qa-add.sh https://shop.gr` ξεκινά το workflow **discover**, που ανακαλύπτει μόνο του τα selectors (αναζήτηση, προϊόν, καλάθι, checkout), με ενεργό `apply` προσθέτει το site στο `sites.json` για το QA. Δεν πατά ποτέ «αγορά». Αν το site έχει bot protection, το δηλώνει και σταματά.


## Επιπλέον έλεγχοι

Suites `http`, `content`, `forms`, `privacy`, `a11y-pages`, `weight`, `nojs` (και opt-in `exposure`, `external`) για κεφαλίδες και ανακατευθύνσεις, 404/soft-404, robots και sitemap, TLS, placeholders και κωδικοποίηση, JSON-LD προϊόντος, φόρμες, trackers πριν από συναίνεση, προσβασιμότητα σε πολλές σελίδες και βάρος σελίδας. Οι προειδοποιήσεις δεν αποτυγχάνουν εκτός αν το suite μπει στο `strict`. Λεπτομέρειες και ρυθμίσεις: `design/QA_EXTRA_CHECKS.md`.

## Αυτόματη ανακάλυψη selectors (ιδιωτικά)
Μέσα σε ανάθεση (ιδιωτικό repo ή τοπικά, με καταγεγραμμένη συναίνεση στο `pilot.json`): `node scripts/discover-site.mjs https://staging.shop.gr --engagement clients/<πελάτης>-<περιβάλλον>`. Ανοίγει το site μόνο για ανάγνωση (δεν πατά αγορά), βρίσκει αναζήτηση, προϊόν, προσθήκη, καλάθι και checkout, και γεμίζει **μόνο τα πεδία που είναι ακόμα TODO** στο `sites.json` της ανάθεσης. SKU, παραλλαγή, ποσά, ημερομηνία έγκρισης και τα υπόλοιπα selectors μένουν για ανθρώπινη επιβεβαίωση. Δεν αγγίζει ποτέ το δημόσιο `sites.json`. Χωρίς `--engagement` δουλεύει μόνο σε loopback (fixture).

## Εργαλεία λειτουργίας

Εργαλεία γραμμής εντολών για σταθερότητα ελέγχων, προέλεγχο εκτέλεσης, σύγκριση εκδόσεων με πρόταση go/no-go, ειδοποιήσεις, διαγραφή τεκμηρίων, σάρωση μυστικών και έλεγχο feed προϊόντων: `design/QA_OPERATIONS.md`. Τι καλύπτει και τι δεν καλύπτει το εργαλείο: `design/QA_COVERAGE_MAP.md`.
