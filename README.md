# Invoru marketing site

This repository serves two static pages. The invoicing app and its sign-in service are separate deployments. The demos use illustrative figures and do not submit invoices.

## Run locally

From the repository root run `python3 -m http.server 8080 --bind 127.0.0.1`. Open [the homepage](http://127.0.0.1:8080/) and [Studio](http://127.0.0.1:8080/studio.html). No bundler or package installation is required. Keep the relative paths intact when publishing.

## Where to edit

| Change | Files and dependencies |
| --- | --- |
| Homepage | index.html, index.css and index.js. photos.js sets the hero image, copy and credit together. |
| Studio | studio.html, studio.css and studio.js. The pricing calculator starts in costing(). The balance examples use situations and billUnits. Studio has a noindex tag. |
| Sample invoice | invoice-demo.js contains the shared sample document and the interactive editor. sample.css styles the document. The editor uses its own shadow DOM styles. |
| City illustrations | cities.js owns rotation, loading, pause and teardown. cities.css controls masking, animation and reduced motion. |
| Company links | Check both HTML pages when changing the external sign-in, privacy or terms URLs. |

Keep the deferred script order. invoice-demo.js provides window.invoruDemo and mounts the sample before index.js clones it. cities.js supplies isPhonePreview to studio.js. The Studio desktop preview should never consume an extra photo draw.

### Photos and examples

Use photo() for Studio paths. Six invoice cards draw from catalogue and reserve. The picker excludes images used in situations and avoids the previous draw when possible. Preserve unique IDs, including numeric types. Keep sectors, marks and the initial product extras aligned with catalogue positions. Reserve rows carry their own extras. Add the credit in studio.html. Storage keys are invoru.examples.v2, invoru.home.photos.v1 and invoru.footer.city.v1.

### Adding a city

Append to places and orders in the same position. Existing invoice numbers use 42 plus the city index. Update the alt text, sales and scenery arrays. Hatton and Galle have dedicated scenes, so later sales and scenery use the city index minus two. Add footers/slug-sale.webp, footers/slug-small.webp and a static fallback. The first seven use SVG fallbacks, including footer-bridge.svg for Ella and footer-road.svg for Colombo. Keep wash.png for the feathered edges. Update the expected city count in tests/check.cjs.

### Financial examples

Prices are entered in rupees. gross() converts a line to cents. calc() applies line discounts and allocates the invoice discount cumulatively to avoid losing cents. Change the separate sample document, figures and amount in words together. Treat these examples as demonstrations.

## Checks before publishing

Run `node tests/check.cjs` with Node 18 or later. The check reads the shipped source and tests selected functions. If a function is renamed, update the source markers in the test.

- Check both pages at 390, 768 and 1440 pixels. On desktop also try [the phone preview](http://127.0.0.1:8080/studio.html?phone=390). Check menu focus, keyboard navigation, clipping and console errors.
- Visit [Ella](http://127.0.0.1:8080/studio.html?city=ella#illustration). Cycle through all cities, pause, change cities rapidly and open each invoice. Check reduced motion, a failed image request and a slow connection.
- On Studio, compare the six invoice images to the five balance cases. Change quantity, enter a partial payment, reset the cost calculator and open an invoice from the quote.
- On the homepage, change the example, mark it paid, change the report month and enlarge the sample. Close dialogs with Escape and check that scrolling resumes.
- Deploy HTML, CSS and scripts together. Check remote photos and fonts on the deployed preview. If a release fails, revert the whole change so the HTML and assets stay in sync.
