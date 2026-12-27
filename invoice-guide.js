// Shared decision for the landing pages and sample editor. These are declared
// example statuses, not a registration lookup. Limit this guide to local sales.
(() => {
  const buyers = {
    retail: "Not VAT registered",
    requested: "Registered · asked",
    business: "Registered · no request",
    public: "Covered public body",
  };
  const sellers = { no: "Not VAT registered", yes: "VAT registered" };
  const supplies = {
    standard: "Standard-rated",
    exempt: "Exempt only",
    mixed: "Standard-rated and exempt",
    zero: "Zero-rated only",
  };
  function decide(registered, buyer, rows) {
    if (!registered)
      return {
        title: "Normal invoice",
        note: "Bill the agreed price. A seller without VAT registration cannot charge VAT or issue a VAT tax invoice.",
      };
    const exempt = rows.some((row) => row.tax === "Exempt");
    const taxable = rows.some((row) => row.tax !== "Exempt");
    const standard = rows.some((row) => row.tax === "18%");
    if (!taxable)
      return {
        title: exempt ? "Exempt invoice" : "Add an item",
        note: exempt
          ? "These items are exempt. Issue a regular invoice without VAT."
          : "Choose a product to see the invoice type.",
      };
    const taxInvoice = buyer === "public" || buyer === "requested";
    const split = taxInvoice && exempt;
    const title = split
      ? "Two invoices, one payment"
      : taxInvoice
        ? "Tax invoice"
        : standard
          ? "VAT-inclusive invoice"
          : "Normal invoice · 0% VAT";
    const reason = {
      public:
        "A tax invoice is required for taxable sales to a government institution, provincial council, local government institution or public corporation, even without VAT registration.",
      requested:
        "The registered buyer requested a tax invoice. A previous request also covers later supplies to that buyer.",
      business:
        "This example assumes the buyer has never requested a tax invoice. If they ask now or have asked before, choose “Registered · asked”.",
      retail: "Give the customer a regular invoice showing the full amount, including any VAT.",
    }[buyer];
    return {
      title,
      taxInvoice,
      split,
      standard,
      note:
        reason +
        (split
          ? " Put exempt items on a separate regular invoice."
          : exempt
            ? " Only the standard-rated line attracts VAT."
            : !standard
              ? " Zero-rated supplies are taxable at 0%."
              : ""),
    };
  }
  function select(id, label, options, current) {
    return (
      "<label>" +
      label +
      '<select id="' +
      id +
      '">' +
      Object.entries(options)
        .map(
          ([key, name]) =>
            '<option value="' + key + '"' + (key === current ? " selected" : "") + ">" + name + "</option>",
        )
        .join("") +
      "</select></label>"
    );
  }
  window.invoruVAT = { decide, select, buyers, sellers };
  const guide = document.querySelector("[data-invoice-guide]");
  if (!guide) return;
  guide.innerHTML =
    '<div class="guideFields">' +
    select("guideSeller", "Seller", sellers, "no") +
    select("guideBuyer", "Customer VAT status", buyers, "retail") +
    "</div>" +
    select("guideSupply", "What’s on the bill?", supplies, "standard") +
    '<div class="guideResult" aria-live="polite"></div><button type="button" class="guideTry" aria-haspopup="dialog">Try this sale →</button><small>Local examples only. Status is selected, not verified. <a href="https://www.ird.gov.lk/en/Type%20of%20Taxes/SitePages/Value%20Added%20Tax%20(VAT).aspx">Check IRD guidance ↗</a></small>';
  function refresh() {
    const registered = guide.querySelector("#guideSeller").value === "yes";
    const buyer = guide.querySelector("#guideBuyer").value;
    const supply = guide.querySelector("#guideSupply");
    supply.closest("label").hidden = !registered;
    const kind = registered ? supply.value : "standard";
    const mixed = kind === "mixed";
    const rate = kind === "exempt" ? "Exempt" : kind === "zero" ? "Zero" : "18%";
    const rows = [{ tax: rate }, ...(mixed ? [{ tax: "Exempt" }] : [])];
    const decision = decide(registered, buyer, rows);
    const base = mixed ? 1500 : 1000,
      vat = decision.standard ? 180 : 0;
    const cash = (x) => "Rs " + x.toLocaleString("en-US");
    guide.querySelector(".guideResult").innerHTML =
      "<strong>" +
      decision.title +
      "</strong><p>" +
      decision.note +
      "</p><div><span>" +
      cash(base) +
      (vat ? " + Rs 180 VAT" : " · No VAT charged") +
      "</span><b>" +
      cash(base + vat) +
      "</b></div>";
    guide.querySelector(".guideTry").onclick = () => {
      const shop = !registered
        ? "Home bakery"
        : buyer === "retail"
          ? "Neighbourhood supermarket"
          : "Hardware supplier";
      const product = !registered
        ? "Butter cake"
        : kind === "exempt"
          ? "Exempt item"
          : kind === "zero"
            ? "Zero-rated item"
            : "Standard-rated item";
      window.invoruDemo.open(
        [
          "guide-" + registered + "-" + buyer + "-" + kind,
          shop,
          "",
          shop,
          product,
          1,
          1000,
          "Exempt item",
          mixed ? 500 : 0,
        ],
        -1,
        "retail",
        null,
        -1,
        { registered, buyer, rows },
      );
    };
  }
  guide.onchange = refresh;
  refresh();
})();
