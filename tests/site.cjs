// Run from the project root with Playwright installed for development.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
  });
  try {
    for (const width of [390, 768, 1280]) {
      const page = await browser.newPage({
        viewport: { width, height: 820 },
        reducedMotion: "reduce",
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      // Keep the regression test offline, including web fonts and external photos.
      await page.route("https://**/*", (r) => r.abort());
      page.setDefaultTimeout(5000);
      const click = (a) =>
        page
          .locator('[data-a="' + a + '"]:visible')
          .first()
          .click();
      for (const file of ["index", "studio"]) {
        await page.goto(
          pathToFileURL(resolve(__dirname, "..", file + ".html")).href +
            "?city=hatton",
        );
        await page.addStyleTag({
          content: "html{scroll-behavior:auto!important}",
        });
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        if (file === "index") {
          await page.locator("#plus").click();
          await page.locator(".switch button").last().click();
          await page.locator("#drawer").fill("48250");
          assert.match(await page.innerText("#match"), /Matches/);
        } else {
          const previous = new Set();
          for (let visit = 0; visit < 4; visit++) {
            const sources = await page
              .locator("#examples .slice img")
              .evaluateAll((images) =>
                images.map((i) => i.getAttribute("src")),
              );
            assert.equal(new Set(sources).size, 6);
            const reserved = await page
              .locator("#cases .inside>img")
              .evaluateAll((images) => images.map((i) => i.dataset.photo));
            assert(
              !sources.some(
                (src) => previous.has(src) || reserved.includes(src),
              ),
            );
            previous.clear();
            sources.forEach((src) => previous.add(src));
            if (visit < 3) await page.reload();
          }
          await page.click("#calc");
          await page.getByText("Retailer discount", { exact: true }).click();
          await page.getByText("Unsold units", { exact: true }).click();
          assert.match(await page.innerText("#costSummary"), /loss.*775\.00/i);
          await page.click("#quote");
          await page.locator("#sellerName").waitFor();
          assert.match(await page.innerText("#demo"), /7,225\.00/);
          await page.keyboard.press("Escape");
          await page.locator("#sellerName").waitFor({ state: "detached" });
        }
        await page.click("#cityNext");
        await page.click("#cityNext");
        await page.click("#cityInvoice");
        await page.locator("#sellerName").fill("Sample & Co");
        await click("issue");
        await click("view:1");
        const receipt = await page.locator(".receipt:visible").innerText();
        assert.match(receipt, /Sample & Co/);
        assert.match(receipt, /3,000\.00/);
        await page.keyboard.press("Escape");
        await page.locator(".receipt").waitFor({ state: "detached" });
      }
      assert.deepEqual(errors, []);
      await page.close();
      console.log(width, "passed");
    }
  } finally {
    await browser.close();
  }
})();
