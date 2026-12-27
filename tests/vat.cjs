const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  { pathToFileURL } = require("node:url"),
  { resolve } = require("node:path");
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    for (const [page, width] of [
      ["studio", 390],
      ["index", 1280],
      ["studio", 320],
      ["index", 390],
      ["studio", 1280],
    ]) {
      const p = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: "reduce" }),
        errors = [];
      p.setDefaultTimeout(3000);
      p.on("pageerror", (e) => errors.push(e.message));
      await p.route("https://**/*", (r) => r.abort());
      await p.goto(pathToFileURL(resolve(__dirname, "..", page + ".html")).href);
      await p.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
      const action = (a) =>
        p
          .locator('[data-a="' + a + '"]:visible')
          .first()
          .click();
      for (const [seller, buyer, kind, total, tax, parts] of [
        ["no", "requested", "standard", "1,000", false, 1],
        ["yes", "retail", "standard", "1,180", false, 1],
        ["yes", "requested", "mixed", "1,680", true, 2],
        ["yes", "public", "exempt", "1,000", false, 1],
        ["yes", "public", "standard", "1,180", true, 1],
        ["yes", "requested", "zero", "1,000", true, 1],
        ["yes", "business", "standard", "1,180", false, 1],
      ]) {
        await p.selectOption("#guideSeller", seller);
        await p.selectOption("#guideBuyer", buyer);
        if (seller === "yes") await p.selectOption("#guideSupply", kind);
        assert.equal(await p.innerText(".guideResult b"), "Rs " + total);
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await p.click(".guideTry");
        await p.locator("#sellerName").waitFor();
        assert.equal(await p.locator(".foot strong").last().innerText(), "Rs " + total + ".00");
        await action("issue");
        await action("view:1");
        const receipt = await p.locator(".receipt:visible").innerText();
        assert.equal(receipt.includes("TAX INVOICE"), tax);
        assert.equal((receipt.match(/DEMO-00/g) || []).length, parts);
        assert(receipt.includes("Rs " + total + ".00"));
        await p.keyboard.press("Escape");
        await p.locator(".receipt").waitFor({ state: "detached" });
      }
      await p.click(".guideTry");
      await action("profile");
      await p.selectOption("#buyerVAT", "requested");
      await action("applyProfile");
      assert.equal(await p.locator('[data-a="issue"]').innerText(), "Issue tax invoice");
      await action("profile");
      await p.selectOption("#sellerVAT", "no");
      await action("applyProfile");
      assert.equal(await p.locator('[data-a="issue"]').innerText(), "Issue invoice");
      assert.deepEqual(errors, []);
      console.log(page, width, "passed");
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
