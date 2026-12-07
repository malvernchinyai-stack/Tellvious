# Tellvious Docs

Offline quotations, invoices, bills of quantities (BOQ) and receipts for
**Tellvious Paving & Construction**, 16934 Sunningdale 2, Harare · +263 77 457 8040 / +263 77 103 3116.

The app runs entirely on the phone. There is **no server and no login**: every quotation, invoice,
client and price is stored on the device (IndexedDB), and it works with no internet at all once it
has been opened one time. It is a Progressive Web App, so it installs from Chrome and can be packaged
as an Android app (APK / Play Store) with **PWABuilder**.

## What it does

| Area | What you can do |
|---|---|
| **Quotations** | Create, edit, duplicate, share as PDF, mark sent / accepted / declined, **convert to invoice** in one tap |
| **Invoices** | Create directly or from a quotation or BOQ, record full or part payments, automatic *Part paid / Paid / Overdue* |
| **Receipts** | Made automatically when you record a payment (Cash, EcoCash, InnBucks, bank transfer …) |
| **BOQs** | Items grouped under section headings with subtotals and a summary of sections; turn a BOQ into a quotation or invoice |
| **Paving calculator** | Enter length × width (or the area) and kerb length: it works out clearing, excavation, cart away, G5 sub-base, compaction, sand bedding, pavers with wastage, laying, joint sand, kerbs and haunching, priced from your price list |
| **Price list** | Your own rates by group (sample rates are loaded at first: **change them to your real prices**) |
| **Clients** | Saved automatically from documents; see each client's documents and what they owe |
| **Reports** | Quoted / invoiced / received by month, unpaid invoices, totals by client, CSV export for Excel |
| **PDF** | Branded A4 PDF with the Tellvious logo, orange and charcoal design, bank details, terms, acceptance block on quotations. *Share PDF* sends straight to WhatsApp, email or Drive |
| **Backup** | Save or share a backup file; restore it on any phone (add to or replace what is there) |
| **Currencies** | USD, ZiG and Rand, per document. VAT optional (off by default, rate set in Settings) |

Numbers run per year: `QT-2026-0001`, `INV-2026-0001`, `BOQ-2026-0001`, `RCT-2026-0001`.
A number is given when the document is first saved, so there are no gaps.

## First-time setup on the phone

1. Open the app link in **Chrome** on the Android phone (or install the APK, below).
2. Chrome menu → **Add to Home screen / Install app**.
3. In the app: **More → Settings** → add email, bank details, TIN / VAT number if any → **Save**.
4. **More → Price list** → set your real rates (the calculator uses them).
5. Make a test quotation, tap **Share PDF** and check it.

## ⚠ Backups: important

All data lives only on that phone. If the phone is lost, reset, or the app's data is cleared, the
data is gone unless there is a backup.

- **More → Backup & restore → Share backup file** → send it to Google Drive or to your own WhatsApp / email.
- Do this **at least once a week**. The home screen shows a reminder when a backup is due.
- To move to a new phone: install the app, **Backup & restore → Choose backup file…**.
- Restoring always first downloads a safety copy of what was on the phone.

Each phone keeps its own data. If two people use the app on two phones, their documents are separate
(and may use the same numbers). For one shared set of numbers, use one phone, or give the second
phone different prefixes in Settings (for example `QT2`).

## Put it online with GitHub Pages (free HTTPS link)

PWABuilder and "Install app" need the app at an **https://** address. GitHub Pages gives one for free.

1. On GitHub open this repository → **Settings → Pages**.
2. *Source*: **Deploy from a branch** → Branch **main**, folder **/ (root)** → **Save**.
3. After a minute the address appears, for example `https://malvernchinyai-stack.github.io/tellvious-docs/`.
   Open it on the phone to check.

> GitHub Pages on a **private** repository needs a paid GitHub plan (Pro / Team). On a free account,
> either make the repository public (it holds only the app's code and logos; no client data is ever
> stored in it), or host the same files free on Netlify or Cloudflare Pages connected to the private repository.

## Make the Android app with PWABuilder

1. Go to **https://www.pwabuilder.com** → paste the app address from above → **Start**.
2. It should find the manifest (name *Tellvious Docs*, icons, screenshots) and the service worker, with offline support.
3. **Package for stores → Android → Generate package**. Suggested options:
   - Package ID: `zw.co.tellvious.docs`
   - App name: `Tellvious Docs`, Launcher name: `Tellvious`
   - Theme colour `#2E3841`, background `#FFFFFF`
   - Signing key: **New**. **Download and keep the signing key file and its passwords safe.**
     The same key is needed for every future update of the app.
4. The downloaded zip contains:
   - an **`.apk`**: copy to staff phones and install (allow "Install unknown apps"), or
   - an **`.aab`**: upload to Google Play Console for the Play Store.
5. **Remove the browser address bar inside the app:** the zip also has `assetlinks.json`.
   Put it in this repository at `.well-known/assetlinks.json`, commit, and check that
   `https://<your-pages-address>/.well-known/assetlinks.json` opens.
   (For a GitHub Pages *project* site such as `…github.io/tellvious-docs/`, Android looks for the file at
   the root of the domain, `…github.io/.well-known/assetlinks.json`. To get that, create a repository named
   `malvernchinyai-stack.github.io` holding just `.well-known/assetlinks.json` (plus an empty `.nojekyll`
   file), or use a custom domain such as `app.tellvious.co.zw`.)

The APK loads the app from the web address the first time and then keeps working offline. Changes you
push to GitHub reach the phones on their next open with a connection. Rebuild the APK only if the name,
icon or web address changes.

## Updating the app

Whenever you change any file, raise the version in **`sw.js`** (`const VERSION = 'tellvious-v1.0.1'`)
and in `js/app.js` (`APP_VERSION`), then commit and push. Phones pick up the new version the next time the
app is opened online, and show "App updated. Close and reopen".

## Files

```
index.html            App shell
manifest.json         Install details (name, icons, colours, shortcuts, screenshots)
sw.js                 Service worker: stores the whole app on the phone for offline use
css/app.css           Styles (orange #F7931E, charcoal #2E3841)
js/db.js              Device storage (IndexedDB)
js/defaults.js        Company details, default terms, units, sample price list, paving calculator links
js/app.js             Screens and logic
js/pdf.js             Branded PDF output
js/vendor/            jsPDF and jsPDF-AutoTable (MIT licence), bundled so PDFs work offline
img/                  Logos, app icons, store screenshots
```

To try it on a computer: run `python3 -m http.server 8080` in this folder and open `http://localhost:8080`.
