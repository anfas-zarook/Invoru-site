# Maintaining Invoru’s public website

This repository serves static pages through GitHub Pages. The invoicing application lives elsewhere. The invoice demo never issues a real invoice or sends a message.

## Find the right file

| Change | Files |
| --- | --- |
| Main website preview, navigation, feature tiles, prices and FAQs | [studio.html](studio.html), [studio.css](studio.css), [studio.js](studio.js) |
| Original landing page at the site root | [index.html](index.html), [index.css](index.css), [index.js](index.js) |
| Root page hero rotation, captions and photo credits | [photos.js](photos.js) |
| Shared city animation, selection and controls | [cities.js](cities.js), [shared.css](shared.css) |
| Sample tax document and dialog styles | [shared.css](shared.css) |
| Pricing calculator and six example templates | [costing.js](costing.js), studio.css |
| Invoice editor, customer preview, payments and sample messages | [invoice-demo.js](invoice-demo.js) |

Keep the classic deferred scripts in document order. Load invoice-guide.js before invoice-demo.js on both pages. The demo provides window.invoruDemo before the city and page scripts run. The studio page loads setupCosting before calling it. The root page deliberately starts photos.js early to preload its hero. The invoice editor uses a shadow root, so its styles live inside invoice-demo.js.

## Common edits

- **Add an invoice example.** Append to reserve in studio.js. The fields in order are photo ID, trade, description, business, item, quantity, unit price, fee label, fee or rate, two extra item and price pairs, sector and icon index. Keep the original 19 catalogue slots aligned with the sector, icon and demo product arrays. A positive rate below 1 selects tax mode. Zero is a normal invoice without an extra fee.
- **Change an image.** Use photo() for the URL mapping. Numbered photos use WebP. Named local photos use SVG except for the two wedding JPEGs. Keep the credit, license and crop notes in photoInfo up to date. Use one canonical path per photo. The rotation checks paths, so two different filenames containing the same photo can still clash. The situations array reserves the five balance images. Keep at least 12 eligible photos for two disjoint six-card visits.
- **Change a city.** Keep places and orders in the same order in cities.js and invoice-demo.js. The first two scenes are Hatton and Galle. The sales and scenery arrays start at Kandy. Check Kandy’s deposit, Colombo’s discount and Batticaloa’s extra line when updating prices. Check the caption, receipt, amount due and demo together.
- **Replace artwork.** Keep four equal frames stacked vertically in each sale WebP. Use the same base name for the small variant where available. Keep wash.png for the edges. The standalone city SVGs and plain city WebPs are fallbacks. Test studio.html?city=nuwara-eliya#illustration, then check normal rotation without a query. Do not preload every city.
- **Change costing.** Purchase and usage quantities share a unit. Enter costs before VAT. Profit includes the whole batch cost, even for unsold goods. The invoice gets the sold quantity and price after discount, without a second discount. The calculator uses rupees while the invoice totals use cents.
- **Protect demo privacy.** Keep business names and drafts in memory. Only rotation choices need persistent storage. Escape user text before rendering HTML. Keep sample actions separate from the live app.

## Run and test

Serve the repository root with Python or another static server. No production install or build is required.

```sh
python3 -m http.server 8080
```

Open both / and /studio.html. For the optional offline browser checks, install Playwright in a development checkout and run the following.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/site.cjs
node tests/vat.cjs
```

The test runs at 390, 768 and 1280 pixels. It checks both pages, photo rotation, the calculator, the invoice handoff and a city order. Set CHROMIUM_PATH to use an existing Chromium executable. The test blocks external requests. Also check real images and fonts online.

Before publishing, try keyboard navigation, a swipe, reduced motion, scrolling through the four invoice records, the mobile story stack, closing nested dialogs, and switching cities. A default 20-jar batch at Rs 500 produces Rs 2,000 profit. With 15% off and three jars unsold, the demo should bill Rs 7,225.

Publish related HTML, CSS, scripts and assets together on main. Check the Pages workflow and both URLs after deployment. To undo this cleanup, revert the cleanup commit in Git. The pre-cleanup snapshot is de3786567917ce5e0ad550bdcefac3e37af655ad.

## VAT examples

Both pages and the invoice editor use decide() in invoice-guide.js. Seller registration controls tax calculation. The buyer category and taxable lines determine the document. Keep those decisions separate. The demo assumes local sales with prices entered before VAT, and uses sample declarations only. It does not validate registrations or file returns.

Review section 20 of the Sri Lankan VAT Act and the current IRD invoice specifications before changing these examples. The VAT test covers both pages, buyer changes, mixed bills and totals. For a mixed example, the taxable part is Rs 1,180 including VAT and the exempt part is Rs 500. The combined amount stays Rs 1,680.
