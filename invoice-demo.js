(() => {
  let businessName = "";
  const sampleDrafts = new Map();
  const demoCurrency = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function showInvoice(job, slot = -1, sector, extraProducts, city = -1, scenario = null) {
    const rules = window.invoruVAT;
    const [id, , , defaultShop, item, count, price, fee, extra] = job;
    const shop = () => businessName || defaultShop;
    let customerView = false;
    const buyer =
      {
        farm: "Nimal Stores",
        retail: "Kavindi Perera",
        service: "Dilan Fernando",
        textile: "Ayesha Iqbal",
        travel: "Maya Joseph",
        craft: "Nisha Kumar",
        food: "Amaya Silva",
      }[sector] || "Amaya Silva";
    const extras = [
      ["Stone inspection", 800, "Re-cutting", 3200],
      ["Aluwa · box of 10", 750, "Kavum · dozen", 1200],
      ["Table runner", 1900, "Cotton shawl", 2500],
      ["Cinnamon · 100 g", 850, "Pepper · 100 g", 450],
      ["Batik sarong", 3900, "Cotton wrap", 2200],
      ["Prawns · kg", 3200, "Squid · kg", 2300],
      ["Watalappan", 250, "Vegetable packet", 650],
      ["Carved bowl", 2100, "Wooden mask", 3800],
      ["Clay mug", 950, "Serving bowl", 1600],
      ["Green tea · 100 g", 600, "Tea tin", 450],
      ["Bananas · kg", 320, "Limes · kg", 620],
      ["Coir pot", 160, "Husk chips · bag", 450],
      ["Fish curry", 350, "Dhal", 180],
      ["Plain hopper", 80, "Lunu miris", 150],
      ["Americano", 550, "Cappuccino", 700],
      ["Ribbon cake", 4200, "Cupcake", 250],
      ["Retouching", 850, "Extra print", 400],
      ["Hemming", 450, "Lining", 600],
      ["Beaded necklace", 3400, "Earrings", 850],
    ][slot] ||
      extraProducts || ["Packaging", 100, "Local delivery", 350];
    const products =
      city >= 0
        ? [[item, price], ...(extra ? [[fee, extra]] : []), [job[9], job[10]]]
        : [
            [item, price],
            ...(extra >= 1 ? [[fee, extra]] : []),
            [extras[0], extras[1]],
            [extras[2], extras[3]],
            ...(extra >= 1 && /delivery|postage|transport|drop-off/i.test(fee) ? [] : [["Courier", 450]]),
          ];
    const customers = [
      buyer,
      "Little Stars Day Care",
      buyer === "Nimal Stores" ? "Lake Road Café" : "Nimal Stores",
      "Sea Breeze Guest House (Pvt) Ltd",
      "Cash customer",
    ];
    const line = (j, q = 1) => ({
      j,
      q,
      p: products[j][1],
      tax: scenario?.rows[j]?.tax ?? "18%",
      d: 0,
      unit: "%",
    });
    let state = {
      rows: [line(0, count), ...(extra >= 1 ? [line(1)] : [])],
      tax: scenario?.registered ?? (extra > 0 && extra < 1),
      buyerType: scenario?.buyer ?? (extra > 0 && extra < 1 ? "requested" : "retail"),
      customer: extra > 0 && extra < 1 ? customers[3] : customers[0],
      discount: 0,
    };
    if (city >= 0) {
      state.tax = false;
      state.customer = buyer;
      if (city === 4) state.discount = 10;
      if (city === 10) state.rows.push(line(2));
    }
    if (scenario)
      state.customer =
        { public: "Sample Provincial Council", retail: "Cash customer" }[scenario.buyer] || customers[3];
    let issued = false,
      paidAmount = 0,
      history = [],
      saved = false;
    const numberLabel = city >= 0 ? "#" + String(42 + city).padStart(4, "0") : "DEMO-001";
    const host = document.createElement("div"),
      root = host.attachShadow({ mode: "open" });

    root.innerHTML = `<style>
* {
  box-sizing: border-box;
}
dialog {
  font:
    15px/1.4 Inter,
    system-ui,
    sans-serif;
  color: #171e32;
  border: 0;
  padding: 0;
  width: min(1150px, 95vw);
  height: min(810px, 92dvh);
  max-width: none;
  max-height: none;
  border-radius: 16px;
  background: #f8fafc;
  overflow: hidden;
  box-shadow: 0 20px 80px #0c173642;
  --v: #4338ca;
  --b: 1px solid #e1e6ed;
}
dialog::backdrop {
  background: #0f183565;
  backdrop-filter: blur(5px);
}
button,
input,
select,
a {
  font: inherit;
  min-width: 0;
  min-height: 42px;
  padding: 9px 12px;
  border: var(--b);
  border-radius: 10px;
  background: white;
  color: inherit;
}
button,
a {
  cursor: pointer;
  font-weight: 600;
  text-decoration: none;
  text-align: center;
}
.row,
.box,
.amount {
  overflow-wrap: anywhere;
}
#sheet [hidden] {
  display: none !important;
}
:focus-visible {
  outline: 3px solid #7467e1;
  outline-offset: 2px;
}
button:hover {
  border-color: var(--v);
}
button:disabled {
  opacity: 0.48;
  cursor: default;
}
input,
select {
  width: 100%;
  border-color: #8894a6;
  font-size: 16px;
}
.primary {
  background: var(--v);
  color: white;
  border: 0;
}
.text {
  border: none;
  background: none;
  color: var(--v);
  padding: 5px;
}
.row,
header,
.step,
.tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
}
.fill {
  flex: 1;
  min-width: 0;
}
.stack {
  display: grid;
  gap: 12px;
  align-content: start;
  grid-template-columns: 100%;
}
header,
.foot {
  background: white;
  border-bottom: var(--b);
  padding: 9px 18px;
}
.demoExit {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  flex: none;
  background: #f1f3fb;
  color: #36415d;
  font: 26px/1 system-ui;
  border: none;
}
.demoExit:hover {
  color: var(--v);
  background: #e6e6ff;
}
header svg {
  width: 103px;
  display: block;
}
small,
label {
  display: block;
  color: #526073;
  font-size: 13px;
  font-weight: 400;
}
strong {
  font-size: 19px;
}
b,
button {
  overflow-wrap: anywhere;
}
#screen {
  height: 100%;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
}
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 410px;
  min-height: 0;
}
.scroll {
  overflow: auto;
  overscroll-behavior: contain;
  padding: 22px;
  min-width: 0;
}
.right {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  background: white;
  border-left: var(--b);
  min-height: 0;
}
.foot {
  padding: 15px 20px;
  border-top: var(--b);
  gap: 6px;
}
.box {
  border: var(--b);
  padding: 14px;
  background: white;
  border-radius: 11px;
}
.tabs {
  padding: 3px;
  background: #e3e9f1;
  border-radius: 10px;
  gap: 2px;
}
.tabs button {
  flex: 1;
  background: none;
  border: none;
  color: #495569;
  padding: 7px;
}
.tabs .on {
  background: white;
  color: var(--v);
  box-shadow: 0 1px 4px #161a3910;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(138px, 1fr));
  gap: 10px;
}
.grid button {
  text-align: left;
  min-height: 96px;
  align-content: start;
}
.chosen,
.tint {
  background: #eef2ff;
}
.chosen {
  border-color: var(--v);
}
.step {
  gap: 0;
  border: var(--b);
  border-radius: 9px;
}
.step button {
  width: 34px;
}
.step input {
  padding: 0;
  text-align: center;
  border: 0;
}
.billrow {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 7px;
  padding: 8px 0;
  font-size: 14px;
}
.billrow + .billrow,
.rule {
  border-top: var(--b);
}
.billrow > button {
  text-align: left;
  color: inherit;
}
.amount {
  min-width: 70px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.badge {
  font-size: 12px;
  color: var(--v);
  background: #eef2ff;
  padding: 4px 9px;
  border-radius: 20px;
  white-space: nowrap;
}
#sheet {
  width: min(680px, 100%);
  height: fit-content;
  min-height: 0;
  top: auto;
  bottom: 0;
  max-height: 92dvh;
  margin: auto auto 0;
  border-radius: 16px 16px 0 0;
  overflow: auto;
  padding: 12px 18px 24px;
  background: white;
}
#sheet::before {
  content: "";
  display: block;
  margin: 0 auto 12px;
  height: 4px;
  width: 34px;
  border-radius: 5px;
  background: #e2e8f0;
}
.mobile {
  display: none;
}
.success {
  color: #047857;
  background: #d1fae5;
}
@media (max-width: 780px) {
  #demo {
    width: 100%;
    height: 100dvh;
    border-radius: 0;
    font-size: 14px;
  }
  header {
    padding: 5px 12px;
  }
  .desktop {
    display: none !important;
  }
  .mobile {
    display: block;
  }
  .layout {
    display: block;
    overflow: auto;
  }
  .layout:not(.preview) {
    overflow: hidden;
  }
  .right {
    height: 100%;
    border: 0;
    background: transparent;
  }
  .scroll {
    padding: 13px;
  }
  .preview .scroll {
    overflow: visible;
  }
  .grid {
    display: flex;
    overflow: auto;
    scrollbar-width: none;
    gap: 7px;
  }
  .grid button {
    min-height: 40px;
    white-space: nowrap;
    border-radius: 30px;
    flex: none;
  }
  .grid button:before {
    content: "+ ";
  }
  .grid small {
    display: none;
  }
  .box {
    padding: 12px;
  }
  .foot {
    padding: 10px 13px calc(10px + env(safe-area-inset-bottom));
  }
  .billrow {
    font-size: 13px;
    gap: 4px;
  }
  .step button {
    width: 31px;
  }
  .amount {
    min-width: 60px;
  }
}
@media (max-width: 365px) {
  .billrow {
    grid-template-columns: 1fr auto;
  }
  .billrow .step {
    grid-row: 2;
    grid-column: 1/-1;
  }
  .badge {
    font-size: 11px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  dialog[open],
  .success {
    animation: up 0.24s ease-out;
  }
  @keyframes up {
    from {
      opacity: 0;
      transform: translateY(26px);
    }
  }
}
@media (min-width: 781px) {
  dialog::backdrop {
    background: rgba(15, 24, 53, 0.52);
    backdrop-filter: none;
  }
  #demo {
    box-shadow: 0 10px 30px #0c173632;
  }
  #sheet {
    inset: 0;
    margin: auto;
    width: min(540px, 92vw);
    border-radius: 16px;
    padding: 18px 22px 24px;
  }
  #sheet::before {
    display: none;
  }
  #sheet .success {
    overflow-wrap: anywhere;
  }
  button {
    touch-action: manipulation;
  }
}
@media (min-width: 781px) and (prefers-reduced-motion: no-preference) {
  #demo[open] {
    animation: invoiceEnter 120ms ease-out;
  }
  @keyframes invoiceEnter {
    from {
      transform: translateY(5px);
      opacity: 0.85;
    }
  }
}
.paper {
  max-width: 620px;
  margin: auto;
  overflow-wrap: anywhere;
}
.receipt {
  padding: clamp(12px, 3vw, 28px);
  box-shadow: 0 10px 34px #1023420c;
}
.mark {
  display: grid;
  place-items: center;
  min-width: 44px;
  height: 44px;
  background: var(--v);
  color: white;
  border-radius: 11px;
  font-weight: 650;
}
.customerPage,
.preview {
  overflow-wrap: anywhere;
}
.views button {
  font-size: 14px;
  padding-inline: 4px;
}
#sellerName {
  margin-top: 5px;
}
#seller {
  overflow-wrap: anywhere;
}
@media (prefers-reduced-motion: no-preference) {
  .receipt {
    animation: invoicePaper 0.2s ease-out;
  }
  @keyframes invoicePaper {
    from {
      opacity: 0.5;
      transform: translateY(4px);
    }
  }
}
</style><dialog id="demo" aria-label="Invoru invoice demo"><div id="screen"></div><dialog id="sheet" aria-label="Invoice options"></dialog></dialog>`;
    const $ = (s) => root.querySelector(s),
      demo = $("#demo"),
      sheet = $("#sheet"),
      screen = $("#screen"),
      mobile = matchMedia("(max-width:780px)");
    demo.addEventListener("cancel", (e) => {
      if (sheet.open) {
        e.preventDefault();
        sheet.close();
      }
    });
    const prev = document.documentElement.style.overflow;

    demo.onclose = () => {
      document.documentElement.classList.remove("invoice-open");
      document.documentElement.style.overflow = prev;
      mobile.removeEventListener("change", draw);
      host.remove();
    };
    const esc = (v) =>
      String(v)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    const fmt = (c) => demoCurrency.format(c / 100),
      rs = (c) => "Rs " + fmt(c);
    const net = (r) => {
      const base = Math.round((Math.round(r.p * 100) * Math.round(r.q * 100)) / 100);
      return base - Math.round(r.unit === "%" ? (base * r.d) / 100 : r.d * 100);
    };
    function calc() {
      let total = 0,
        vat = 0,
        base = 0,
        off = 0;
      const lines = state.rows.map((r) => {
        const n = net(r);
        base += n;
        const disc = Math.round((base * Math.round(state.discount * 100)) / 10000) - off;
        off += disc;
        const value = n - disc,
          tax = state.tax && r.tax === "18%" ? Math.round((value * 18) / 100) : 0;
        total += value + tax;
        vat += tax;
        return { ...r, value, taxAmount: tax };
      });
      return {
        total,
        vat,
        lines,
        off:
          state.rows.reduce(
            (a, r) => a + Math.round((Math.round(r.p * 100) * Math.round(r.q * 100)) / 100),
            0,
          ) -
          total +
          vat,
      };
    }
    const btn = (action, label, cls = "") =>
      `<button type="button" class="${cls}" ${/^(plus:|minus:|less|more)/.test(action) ? 'aria-label="' + (/^(plus:|more)/.test(action) ? "Increase" : "Decrease") + ' quantity"' : ""} ${action === "exit" ? 'aria-label="Close demo"' : ""} data-a="${action}">${label}</button>`;
    const pair = (a, b) => `<div class="row"><span>${a}</span><b>${b}</b></div>`;
    const tabs = (opts, val, key) =>
      '<div class="tabs">' +
      opts.map((x) => btn(key + ":" + x, x, x === val ? "on" : "")).join("") +
      "</div>";
    const name = (r) => esc(products[r.j][0]);
    const number = (key, v, min, max, step = ".01") =>
      `<input type="number" inputmode="decimal" id="${key}" aria-label="${{ qty: "Quantity", price: "Price each in rupees", disc: "Line discount", amount: "Amount received", pct: "Bill discount percent" }[key]}" required min="${min}" max="${max}" step="${step}" value="${v}">`;
    const open = (title, body) => {
      sheet.innerHTML =
        '<div class="stack"><div class="row"><strong>' +
        title +
        "</strong>" +
        btn("cancel", "Close ×", "text") +
        "</div>" +
        body +
        "</div>";
      sheet.showModal();
    };
    const close = () => {
      if (sheet.open) sheet.close();
    };
    const catalog = () =>
      `<div class="stack"><div class="row"><b>Items (${state.rows.length})</b><small>Tap a line to change it</small></div><input id="findItem" type="search" aria-label="Find an item" placeholder="Add item by name"><div class="grid">${products
        .map(([p, v], j) => {
          const row = state.rows.find((r) => r.j === j);
          return btn(
            "add:" + j,
            esc(p) + "<small>" + rs((row?.p ?? v) * 100) + (row ? " · × " + row.q : "") + "</small>",
            row ? "chosen" : "",
          );
        })
        .join("")}</div></div>`;
    function draw() {
      const { total, vat, lines, off } = calc(),
        due = total - paidAmount;
      const decision = rules.decide(state.tax, state.buyerType, lines);
      const scroll = $(".right .scroll")?.scrollTop || 0;
      const head = `<header><span class="desktop">${document.querySelector(".brand svg").outerHTML}</span>${btn("exit", "←", "text")}<b class="fill">${issued ? "Invoice" : "New invoice"}</b><span class="badge">Demo mode</span>${issued ? btn("exit", "Close", "text mobile") : btn("save", saved ? "Saved ✓" : "Save draft", "text")}${btn("exit", "×", "desktop demoExit")}</header>`;
      if (issued) {
        const groups = [
          lines.filter((r) => decision.taxInvoice && r.tax !== "Exempt"),
          lines.filter((r) => !decision.taxInvoice || r.tax === "Exempt"),
        ].filter((g) => g.length);
        const bill = `${groups
          .map((g, j) => {
            let t = g.reduce((a, r) => a + r.taxAmount, 0),
              v = g.reduce((a, r) => a + r.value, 0);
            return (
              '<div class="box stack"><small>' +
              (city >= 0 ? numberLabel + (groups.length > 1 ? "-" + (j + 1) : "") : "DEMO-00" + (j + 1)) +
              " · " +
              (decision.taxInvoice && g[0].tax !== "Exempt"
                ? "TAX INVOICE"
                : state.tax && g.every((r) => r.tax === "Exempt")
                  ? "EXEMPT INVOICE"
                  : decision.standard && !decision.taxInvoice
                    ? "INVOICE · VAT INCLUDED"
                    : "INVOICE") +
              "</small>" +
              g
                .map((r) =>
                  pair(
                    name(r) +
                      "<small>" +
                      r.q +
                      " × " +
                      rs(r.p * 100) +
                      (state.tax ? " · VAT " + r.tax : "") +
                      "</small>",
                    fmt(r.value + r.taxAmount),
                  ),
                )
                .join("") +
              (t ? pair("VAT included", rs(t)) : "") +
              (groups.length > 1 ? pair("Part total", rs(v + t)) : "") +
              "</div>"
            );
          })
          .join("")}
 <div class="box tint stack">${off ? pair("Discount included", rs(off)) : ""}${pair("Sale total", rs(total))}${history.map((h) => pair(h.method === "Deposit" ? "Deposit received" : "Paid by " + h.method, rs(h.amount))).join("")}${pair("Balance due", rs(due))}</div>`;
        const switcher =
          '<div class="tabs views" role="group" aria-label="Invoice view">' +
          ["Business", "Customer"]
            .map(
              (v, k) =>
                '<button data-a="view:' +
                k +
                '" aria-pressed="' +
                (customerView === !!k) +
                '" class="' +
                (customerView === !!k ? "on" : "") +
                '">' +
                v +
                " view</button>",
            )
            .join("") +
          "</div>";
        if (customerView) {
          const initials = shop()
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((w) => Array.from(w)[0])
            .join("")
            .toUpperCase();
          screen.innerHTML =
            head +
            `<div class="scroll customerPage"><div class="stack paper">${switcher}<div class="box stack receipt">
 <div class="row"><span class="mark">${esc(initials)}</span><strong class="fill">${esc(shop())}</strong><b class="badge ${due ? "" : "success"}">${due ? (paidAmount ? "Part paid" : "Unpaid") : "Paid ✓"}</b></div>
 <small>Sample invoice · ${new Date().toLocaleDateString("en-GB")}</small>
 <div>Bill to <b>${esc(state.customer)}</b></div>${bill}
 <small>Made with Invoru · Sample only</small></div>
 ${btn("share", "Preview WhatsApp message", "primary")}</div></div>`;
          return;
        }
        screen.innerHTML =
          head +
          `<div class="layout preview"><div class="scroll stack">${switcher}
 <div class="row"><strong>${esc(state.customer)}</strong><b class="badge ${due ? "" : "success"}">${due ? (paidAmount ? "Part paid" : "Unpaid") : "Paid ✓"}</b></div>
 <small>${esc(shop())} · ${new Date().toLocaleDateString("en-GB")} · Sample only</small>
 ${bill}</div>
 <div class="scroll stack">${due ? btn("pay", "Record payment", "primary") : ""}${btn("share", "Preview WhatsApp message")}${btn("again", "Restart this sample")}<small>This sample stays in your browser. No payment or message is sent.</small><a class="primary" href="${document.querySelector('a[href*="mode=sign-up"]').href}">Start free with Invoru →</a></div></div>`;
        return;
      }
      screen.innerHTML =
        head +
        `<div class="layout"><div class="scroll desktop stack"><strong id="seller">${esc(shop())}</strong>${catalog()}<small>Select a product to add it. Select it again to increase the quantity.</small></div>
 <div class="right"><div class="scroll stack">${city === 2 ? "<small>Sample deposit of Rs 1,500 applied on issue for bills of Rs 1,500 or more.</small>" : ""}
 <div class="box stack"><div class="row"><strong>${decision.title}</strong>${btn("profile", "VAT settings", "text")}</div><small>${state.tax ? "VAT-registered seller · Prices before VAT" : "Seller not VAT registered · No VAT charged"}</small>${state.tax ? "<small>" + decision.note + "</small>" : ""}</div>
 <label>Business name<input id="sellerName" autocomplete="off" maxlength="55" placeholder="${esc(defaultShop)}" value="${esc(businessName)}"></label>
 <div class="box row"><div><small>Customer</small><b>${esc(state.customer)}</b></div>${btn("customer", "Change", "text")}</div>
 ${mobile.matches ? catalog() : ""}
 <div class="box">${state.rows.map((r, j) => `<div class="billrow">${btn("edit:" + j, name(r) + "<small>" + rs(r.p * 100) + (state.tax ? " · " + r.tax : "") + (r.d ? " · Discount applied" : "") + "</small>", "text")}<div class="step">${btn("minus:" + j, "−", "text")}${r.q}${btn("plus:" + j, "+", "text")}</div><b class="amount">${fmt(net(r))}</b></div>`).join("") || "Choose an item above to start your bill."}</div>
 <div class="box stack">${pair("Paid by", "Not paid yet")}${pair("Supplied", "Today")}<div class="row rule">Discount on the whole bill${btn("discount", state.discount ? state.discount + "%" : "Add", "text")}</div></div>
 <small>Issue a sample to try recording a payment. Nothing is sent to Invoru.</small>${sampleDrafts.has(id) ? btn("restore", "Restore saved draft") : ""}
 </div><div class="foot stack">${off ? pair(state.tax ? "Discount before VAT" : "Discount", "−" + rs(off)) : ""}${decision.standard ? pair("VAT", rs(vat)) : ""}
 <div class="row"><div aria-live="polite"><small>Total${decision.standard ? " incl. VAT" : ""}</small><strong>${rs(total)}</strong></div>${btn("issue", decision.split ? "Issue both" : decision.taxInvoice ? "Issue tax invoice" : "Issue invoice", "primary")}</div></div></div></div>`;
      $("#sellerName").oninput = (e) => {
        businessName = e.target.value.trim();
        $("#seller").textContent = shop();
      };
      $('[data-a="issue"]').disabled = !lines.length;
      if (scroll) $(".right .scroll").scrollTop = scroll;
      $("#findItem").oninput = (e) =>
        root
          .querySelectorAll(".grid button")
          .forEach(
            (b, j) => (b.hidden = !products[j][0].toLowerCase().includes(e.target.value.toLowerCase())),
          );
    }
    let editing, temp;
    function editor(j) {
      editing = j;
      temp = { ...state.rows[j] };
      open(
        name(temp),
        `<div class="row"><label class="fill">Quantity<div class="step">${btn("less", "−", "text")}${number("qty", temp.q, 0.01, 9999)}${btn("more", "+", "text")}</div></label><label class="fill">Price each, Rs${number("price", temp.p, 0, 9999999)}</label></div>
 ${state.tax ? "<small>VAT</small>" + tabs(["18%", "Zero", "Exempt"], temp.tax, "tax") : ""}
 <small>Discount on this line</small><div class="row">${tabs(["Rs", "%"], temp.unit, "unit")}${number("disc", temp.d, 0, 99999999)}</div>
 ${pair(state.tax ? "Line before VAT" : "Line total", "<output></output>")}<div class="row">${btn("remove", "Remove", "text")}${btn("done", "Done", "primary fill")}</div>`,
      );
      sheet.oninput = updateLine;
      updateLine();
    }
    function updateLine() {
      temp.q = +$("#qty").value;
      temp.p = +$("#price").value;
      temp.d = +$("#disc").value;
      const ok =
        [...sheet.querySelectorAll("input")].every((e) => e.validity.valid) &&
        net(temp) >= 0 &&
        (temp.unit !== "%" || temp.d <= 100);
      $("output").textContent = ok ? rs(net(temp)) : "Check values";
      $('[data-a="done"]').disabled = !ok;
    }
    function change() {
      close();
      saved = false;
      draw();
    }
    // Dismiss only the top dialog when the entire click is on its backdrop.
    let pressedOutside = null;
    function backdrop(e) {
      if (mobile.matches) return null;
      const top = sheet.open ? sheet : demo;
      if (e.target !== top) return null;
      const box = top.getBoundingClientRect();
      return e.clientX < box.left || e.clientX >= box.right || e.clientY < box.top || e.clientY >= box.bottom
        ? top
        : null;
    }
    demo.onpointerdown = (e) => {
      pressedOutside = e.button === 0 ? backdrop(e) : null;
    };
    demo.onpointercancel = () => {
      pressedOutside = null;
    };
    demo.onclick = (e) => {
      const start = pressedOutside;
      pressedOutside = null;
      if (start && e.detail && backdrop(e) === start) return start.close();
      const b = e.target.closest("[data-a]");
      if (!b) return;
      const [a, x] = b.dataset.a.split(":"),
        j = Number(x),
        r = state.rows[j];
      switch (a) {
        case "cancel":
          return close();
        case "exit":
          return demo.close();
        case "profile": {
          open(
            "Sample VAT settings",
            rules.select("sellerVAT", "Seller", rules.sellers, state.tax ? "yes" : "no") +
              rules.select("buyerVAT", "Customer VAT status", rules.buyers, state.buyerType) +
              '<small>Select “Registered · asked” for earlier requests too. Covered public bodies include government institutions, provincial councils, local government institutions and public corporations.</small><small>Example only. Registration isn’t verified. Registered prices are before VAT. Edit individual items to set 18%, zero or exempt.</small><div class="box" id="recommend" aria-live="polite"></div>' +
              btn("applyProfile", "Apply settings", "primary"),
          );
          const preview = () => {
            const d = rules.decide($("#sellerVAT").value === "yes", $("#buyerVAT").value, state.rows);
            $("#recommend").textContent = d.title + " · " + d.note;
          };
          $("#sellerVAT").onchange = $("#buyerVAT").onchange = preview;
          preview();
          return;
        }
        case "applyProfile":
          state.tax = $("#sellerVAT").value === "yes";
          if (state.buyerType !== $("#buyerVAT").value) {
            state.buyerType = $("#buyerVAT").value;
            // Keep a named customer when changing their declared status.
            if (state.customer === "Cash customer" && state.buyerType !== "retail") {
              state.customer = state.buyerType === "public" ? "Sample Provincial Council" : customers[3];
            } else if (state.customer === "Sample Provincial Council" && state.buyerType !== "public") {
              state.customer = state.buyerType === "retail" ? buyer : customers[3];
            }
          }
          break;
        case "save":
          sampleDrafts.set(id, structuredClone(state));
          saved = true;
          return draw();
        case "restore":
          state = structuredClone(sampleDrafts.get(id));
          break;
        case "customer":
          open(
            "Customer",
            '<small>Check VAT settings after changing the customer. A previous request belongs to that buyer only.</small><input id="who"  aria-label="Sample customer name" maxlength="60" placeholder="Search or enter a sample name">' +
              customers.map((c, l) => btn("pick:" + l, c)).join("") +
              btn("custom", "Use this name", "primary"),
          );
          $("#who").oninput = (e) =>
            sheet
              .querySelectorAll('[data-a^="pick"]')
              .forEach(
                (t) => (t.hidden = !t.textContent.toLowerCase().includes(e.target.value.toLowerCase())),
              );
          return;
        case "pick":
          if (state.customer !== customers[j]) state.buyerType = j === 3 ? "business" : "retail";
          state.customer = customers[j];
          break;
        case "custom":
          if (!$("#who").value.trim()) return;
          state.customer = $("#who").value.trim();
          state.buyerType = "retail";
          break;
        case "add": {
          let row = state.rows.find((v) => v.j === j);
          if (row) row.q = Math.min(9999, +(row.q + 1).toFixed(2));
          else state.rows.push(line(j));
          break;
        }
        case "minus":
          if (r.q <= 1) state.rows.splice(j, 1);
          else r.q = +(r.q - 1).toFixed(2);
          break;
        case "plus":
          r.q = Math.min(9999, +(r.q + 1).toFixed(2));
          break;
        case "edit":
          return editor(j);

        case "tax":
        case "unit":
          temp[a] = x;
          for (const t of b.parentNode.children) t.classList.toggle("on", t === b);
          return updateLine();
        case "less":
        case "more":
          $("#qty").value = Math.max(0.01, +$("#qty").value + (a === "less" ? -1 : 1)).toFixed(2);
          return updateLine();
        case "done":
          state.rows[editing] = temp;
          break;
        case "remove":
          state.rows.splice(editing, 1);
          break;
        case "discount":
          open("Bill discount (%)", number("pct", state.discount, 0, 100) + btn("apply", "Apply", "primary"));
          return;
        case "apply":
          if (!$("#pct").reportValidity()) return;
          state.discount = +$("#pct").value;
          break;
        case "view":
          customerView = x === "1";
          draw();
          $('[data-a="view:' + x + '"]').focus({ preventScroll: true });
          return;
        case "issue":
          if (city === 2 && calc().total >= 150000) {
            paidAmount = 150000;
            history = [{ method: "Deposit", amount: paidAmount }];
          }
          issued = true;
          break;
        case "again":
          demo.addEventListener(
            "close",
            () => showInvoice(job, slot, sector, extraProducts, city, scenario),
            {
              once: true,
            },
          );
          demo.close();
          return;
        case "pay": {
          const due = (calc().total - paidAmount) / 100;
          open(
            "Record payment",
            "<strong>" +
              esc(shop()) +
              "</strong><label>Amount received (Rs)" +
              number("amount", due, 0.01, due) +
              '</label><label>Paid by<select id="method"><option>Cash</option><option>Card</option><option>Bank transfer</option><option>Other</option></select></label>' +
              btn("record", "Save payment", "primary"),
          );
          return;
        }
        case "record":
          if (!$("#amount").reportValidity()) return;
          {
            let amount = Math.round(+$("#amount").value * 100);
            paidAmount += amount;
            history.push({ amount, method: $("#method").value });
          }
          break;
        case "share":
          return open(
            "WhatsApp preview",
            '<div class="box success">Hi ' +
              esc(state.customer) +
              ", your invoice " +
              numberLabel +
              " from " +
              esc(shop()) +
              " totals " +
              rs(calc().total) +
              ". " +
              (paidAmount === calc().total
                ? "Thank you for your payment."
                : "Balance due is " + rs(calc().total - paidAmount) + ".") +
              "</div><small>Sample message only. Nothing was sent.</small>",
          );
      }
      change();
    };
    sheet.onclose = () => (sheet.oninput = null);
    // Compose the initial editor off-document before locking page scroll.
    draw();
    document.body.append(host);
    document.documentElement.classList.add("invoice-open");
    document.documentElement.style.overflow = "hidden";
    mobile.addEventListener("change", draw);
    demo.showModal();
  }
  const orders = [
    ["Hatton Tea Corner", "Ceylon tea", 2, 650, "", 0, "Tea tin", 450],
    ["Fort Café", "Hopper breakfast", 2, 900, "", 0, "Black coffee", 350],
    ["Lake Road Flowers", "Rose bouquet", 1, 4500, "", 0, "Gift wrap", 250],
    ["Ella Hills Homestay", "Room · night", 1, 8000, "Breakfast", 1200, "Laundry", 500],
    ["City Loaf", "Bread loaf", 20, 300, "", 0, "Bread roll", 80],
    ["Jaffna Fruit Stall", "Mangoes · kg", 3, 450, "", 0, "Bananas · kg", 320],
    ["Lagoon Fish Stall", "Tuna · kg", 2, 1600, "Prawns · kg", 2400, "Squid · kg", 2100],
    ["Hilltop Berries", "Strawberries · punnet", 1, 850, "Jam", 650, "Berry juice", 400],
    ["Lotus Stall", "Lotus bunch", 3, 200, "", 0, "Jasmine garland", 500],
    ["Trinco Boat Trips", "Boat trip · passenger", 2, 2500, "", 0, "Snorkel hire", 650],
    ["Lagoon Tea Shop", "Tea", 1, 100, "Roll", 180, "Bun", 120],
    ["Ratnapura Lapidary", "Gem cutting", 1, 6000, "Polishing", 1500, "Stone inspection", 800],
    ["Coast Kitchen", "Seafood lunch", 2, 1800, "Drinks", 600, "Ice cream", 450],
    ["Lion Rock Cycles", "Bicycle hire · hour", 3, 500, "", 0, "Guide · hour", 900],
    ["Hill Country Spices", "Spice pack", 4, 600, "Delivery", 350, "Cinnamon · 100 g", 450],
  ];
  window.invoruDemo = {
    open: showInvoice,
    formatAmount: (value) => demoCurrency.format(value),
    city(n) {
      const [store, item, count, price, fee, extra, more, rate] = orders[n];
      showInvoice(
        ["city-" + n, store, "", store, item, count, price, fee, extra, more, rate],
        -1,
        "food",
        null,
        n,
      );
    },
  };
})();
