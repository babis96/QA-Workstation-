# QA Autopilot

Αυτόματος έλεγχος ποιότητας για eShop και ιστοσελίδες, χωρίς χειροκίνητη δουλειά.

## Τι ελέγχει
- **smoke**: αρχική χωρίς σφάλματα, σύνδεσμοι, εικόνες, αναζήτηση, προϊόν → καλάθι
- **checkout**: φτάνει μέχρι τη φόρμα και ελέγχει τη δομή της (δεν υποβάλλει ποτέ παραγγελία)
- **seo**: τίτλος, meta description, h1, canonical, lang, alt, robots.txt, sitemap.xml
- **accessibility**: σοβαρές παραβιάσεις WCAG A/AA (axe-core)
- **performance**: LCP, CLS, TTFB με ελαστικά όρια
- **security**: κεφαλίδες ασφαλείας, http→https, mixed content (μόνο παθητικοί έλεγχοι)
- **responsive**: καμία οριζόντια υπερχείλιση σε 375 / 768 / 1280px
Τρέχουν σε desktop και σε κινητό (Pixel 7).

## Ρύθμιση
Όλα ορίζονται στο `sites.json`. Κάθε site έχει δικά του selectors και μπορεί να παραλείπει ομάδες τεστ:

```json
{ "sites": [
  { "name": "myshop", "baseURL": "https://myshop.gr",
    "product": ".product-card a", "addToCart": "#add",
    "skip": ["security"],
    "thresholds": { "lcp": 3000 } }
] }
```

## Πού τρέχει
- **GitHub Actions** (`.github/workflows/qa.yml`): σε κάθε push, κάθε βράδυ 03:00, και χειροκίνητα με επιλογή URL.
- **Docker** (σε οποιοδήποτε PC ή VPS):
  `docker build -t qa . && docker run --rm -v "$PWD/out:/app/playwright-report" -e SITE_URL=https://example.com qa`
- **Τοπικά**: `npm install && npx playwright install chromium && npx playwright test`

## Αναφορά αποτυχιών
Τρέχει το `triage.mjs`, που φτιάχνει `report.md` και το περίληψη στη σελίδα του run. Αν οριστεί το secret `ANTHROPIC_API_KEY`, το Claude διαχωρίζει πραγματικά bugs από ασταθή τεστ και γράφει έτοιμο bug report. Η αυτόματη ανάλυση έχει κόστος API και στέλνει στο Claude μόνο τα μηνύματα σφάλματος των τεστ.
Οι αποτυχίες ανοίγουν **ένα** issue με την ετικέτα `qa-autopilot`, και οι επόμενες προστίθενται ως σχόλια.

## Σημαντικό
Έλεγχε μόνο sites που ανήκουν σε εσένα ή σε πελάτη που σου έχει δώσει άδεια.
