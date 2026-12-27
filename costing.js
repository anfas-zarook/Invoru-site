// Calculator inputs stay in this dialog. Hand off sold units and net price only.
function setupCosting(el, set, tool, use) {
  function costing() {
    // Purchase price, purchased quantity and amount used share a row's unit.
    const templates = [
      [
        "Homemade food",
        "Maasi sambal",
        "jar",
        [
          ["Maldive fish", 4000, 1000, 500, "g"],
          ["Onions", 300, 1000, 2000, "g"],
          ["Chilli flakes", 1800, 1000, 250, "g"],
          ["Lime, salt and oil", 350, 1, 1, "lot"],
          ["Jars and labels", 60, 1, 20, "pc"],
        ],
        [3, 500, 400, 0, 30000, 20, 21, 1, 500, 20],
      ],
      [
        "Home bakery",
        "Butter cake",
        "cake",
        [
          ["Butter", 1300, 250, 500, "g"],
          ["Flour and sugar", 600, 1, 1, "lot"],
          ["Eggs", 50, 1, 12, "pc"],
          ["Boxes", 150, 1, 2, "pc"],
        ],
        [3, 500, 300, 0, 10000, 20, 2, 0, 4500, 20],
      ],
      [
        "Tailoring",
        "Cotton blouse",
        "blouse",
        [
          ["Cotton fabric", 900, 1, 3, "m"],
          ["Buttons", 25, 1, 12, "pc"],
          ["Thread", 150, 1, 1, "lot"],
        ],
        [5, 600, 100, 250, 12000, 24, 2, 0, 4500, 25],
      ],
      [
        "Handmade pottery",
        "Glazed mug",
        "mug",
        [
          ["Clay", 300, 1, 5, "kg"],
          ["Glaze", 1200, 1, 0.5, "L"],
          ["Boxes", 60, 1, 10, "pc"],
        ],
        [5, 500, 900, 300, 9000, 15, 12, 2, 950, 25],
      ],
      [
        "Retail",
        "Tea packet",
        "packet",
        [
          ["Tea packets", 12000, 50, 50, "pc"],
          ["Carry bags", 10, 1, 50, "pc"],
        ],
        [1, 400, 0, 300, 20000, 40, 50, 0, 350, 20],
      ],
      [
        "Photography",
        "Studio session",
        "session",
        [
          ["Prints", 80, 1, 5, "pc"],
          ["Studio hire", 2000, 1, 1, "lot"],
        ],
        [4, 1500, 300, 1200, 24000, 12, 1, 0, 15000, 30],
      ],
    ];
    const rs = (x) => "Rs " + window.invoruDemo.formatAmount(x),
      round = (x) => Math.round((x + 1e-9) * 100) / 100;
    tool(
      "How much should you charge?",
      `<div id="costing"><label>Example<select id="industry">${templates.map(([name], i) => '<option value="' + i + '">' + name + "</option>").join("")}</select></label><div id="workbench"></div></div>`,
    );
    const root = el("workbench");
    function load() {
      const index = +el("industry").value,
        [label, item, unit, rows, defaults] = templates[index];
      const service = index === 5;
      const field = (id, title, value, step = ".01", min = 0, max = 9999999) =>
        `<label>${title}<input type="number" id="${id}" min="${min}" max="${max}" step="${step}" required inputmode="${step === "1" ? "numeric" : "decimal"}" value="${value}"></label>`;
      const names = [
        "Hours worked",
        "Pay per hour",
        "Energy",
        "Transport",
        "Monthly overheads",
        service ? "Jobs per month" : "Batches per month",
        service ? "Sessions booked" : index === 4 ? "Stock received" : "Units made",
        service ? "Cancelled" : "Units lost",
        "Selling price per " + unit,
        "Target margin (%)",
      ];
      const entry = (i) =>
        field(
          "cv" + i,
          names[i],
          defaults[i],
          i >= 5 && i <= 7 ? "1" : ".01",
          i === 5 || i === 6 ? 1 : 0,
          i === 9 ? 99 : i >= 5 && i <= 7 ? 9999 : 9999999,
        );
      root.innerHTML = `<p>Sample figures in rupees, before VAT. Change them to match your ${service ? "booking" : "batch"}.</p>
 <div class="cwGrid"><div>
 <details open><summary>${index < 2 ? "Ingredients and packaging" : service ? "Direct expenses" : "Materials and supplies"} <b id="matSum"></b></summary>
 <p>Enter the price you paid and how much you used. Use the same unit for both quantities.</p>
 <div id="materialRows"></div><button class="go" id="addMat">+ Add a cost</button></details>
 <details><summary>Time and overheads <b id="otherSum"></b></summary><p>Enter costs for this order. Split monthly costs across similar ${service ? "jobs" : "batches"}. Count each expense once.</p><div class="cwFields">${[0, 1, 2, 3, 4, 5].map(entry).join("")}</div></details>
 <details open><summary>${service ? "Bookings" : "Quantity"} and losses</summary><div class="cwFields">${entry(6) + entry(7)}</div></details>
 </div><div>
 <div class="cwFields">${entry(8) + entry(9)}</div>
 <input id="slidePrice" type="range" aria-label="Adjust selling price" min="0" step="1" max="${defaults[8] * 2}" value="${defaults[8]}">
 <h4>What if…</h4>
 ${[
   ["Costs rise", 10, "%"],
   [index === 5 ? "Client discount" : "Retailer discount", 15, "%"],
   [
     service ? "Unbilled sessions" : "Unsold units",
     Math.min(3, Math.max(1, defaults[6] - defaults[7] - 1)),
     "",
   ],
   [service ? "I cover travel" : "I cover delivery", 350, "Rs"],
 ]
   .map(
     ([title, value, suffix], i) =>
       `<div class="cwScenario"><label><input type="checkbox" id="apply${i}">${title}</label>${field("change" + i, suffix, value, i === 2 ? "1" : ".01", 0, [999, 100, 9999, 9999999][i])}</div>`,
   )
   .join("")}
 <p>Cost increases apply to the itemised list. Extra delivery or travel is added once. Unsold stock earns nothing in this estimate and keeps its share of costs.</p>
 <div id="costSummary" aria-live="polite"></div>
 <div id="costBar" aria-hidden="true"><i></i><i></i><i></i></div><div id="legend"></div>
 <div id="costOut"></div><button id="targetPrice" class="go">Use target price</button>
 <button id="quote" class="btn">Try this price in an invoice →</button>
 <button id="costReset" class="go">Reset example</button>
 </div></div>`;
      const list = el("materialRows");
      let seq = 0;
      function add([name, price, bought, used, measure]) {
        const r = document.createElement("div"),
          key = "mat" + seq++;
        r.className = "cwMaterial";
        r.innerHTML = `<div><input aria-label="Cost name" placeholder="Cost name"><select aria-label="Quantity unit">${["g", "kg", "ml", "L", "m", "pc", "lot", "hr"].map((u) => "<option>" + u + "</option>").join("")}</select><b></b><button aria-label="Remove cost">×</button></div><div class="cwFields">${field(key + "p", "Price paid", price) + field(key + "b", "Bought", bought, ".001", 0.001) + field(key + "u", "Used", used, ".001")}</div>`;
        r.querySelector("input").value = name;
        r.querySelector("select").value = measure;
        r.querySelector("button").onclick = () => {
          r.remove();
          update();
        };
        list.append(r);
        return r;
      }
      rows.forEach(add);
      el("addMat").onclick = () => {
        add(["", 0, 1, 1, "pc"]).querySelector("input").focus();
        update();
      };
      if (innerWidth < 791) root.querySelector("details").open = false;
      const slide = el("slidePrice"),
        price = el("cv8"),
        quote = el("quote"),
        target = el("targetPrice");
      const value = (id) => el(id).valueAsNumber;
      function update() {
        const changes = [0, 1, 2, 3].map((i) => {
          const input = el("change" + i);
          input.disabled = !el("apply" + i).checked;
          return input.disabled ? 0 : input.valueAsNumber;
        });
        const [rise, discount, unsold, delivery] = changes;
        let materials = 0;
        for (const r of list.children) {
          const inputs = [...r.querySelectorAll("input[type=number]")];
          const [p, b, u] = inputs.map((x) => x.valueAsNumber);
          const cost = inputs.every((x) => x.validity.valid) ? round((p * u) / b) : NaN;
          r.querySelector("b").textContent = Number.isFinite(cost) ? rs(cost) : "—";
          materials += cost;
        }
        const [hours, wage, power, travel, month, runs, made, lost, sell, margin] = defaults.map((_, i) =>
          value("cv" + i),
        );
        const overhead = round(month / runs),
          other = round(hours * wage + power + travel + overhead);
        set("matSum", Number.isFinite(materials) ? rs(materials) : "—");
        set("otherSum", Number.isFinite(other) ? rs(other) : "—");
        const units = made - lost,
          sold = units - unsold;
        const invalid = root.querySelector("input:invalid");
        if (invalid?.closest("details")) invalid.closest("details").open = true;
        quote.disabled = target.disabled = true;
        quote.textContent = "Check your figures";
        if (invalid || units <= 0 || sold < 0) {
          set(
            "costSummary",
            invalid
              ? "Check " + (invalid.closest("label")?.textContent.trim() || "the highlighted amount") + "."
              : units <= 0
                ? "Leave at least one usable unit."
                : "Unsold units exceed the available quantity.",
          );
          for (const id of ["costOut", "legend"]) set(id, "");
          el("costBar").hidden = true;
          return;
        }
        if (document.activeElement !== slide) {
          slide.max = Math.max(defaults[8] * 2, Math.ceil(sell));
          slide.value = sell;
        }
        const direct = round(materials * (1 + rise / 100)),
          total = round(direct + other + delivery);
        const net = round(sell * (1 - discount / 100)),
          sales = round(net * sold),
          profit = round(sales - total);
        const base = round(sell * units - materials - other),
          delta = round(profit - base);
        const needed = sold ? Math.ceil((total * 100) / sold - 1e-7) / 100 : null;
        const suggested =
          sold && discount < 100
            ? Math.ceil(total / sold / (1 - margin / 100) / (1 - discount / 100) - 1e-8)
            : null;
        const pct = (x) => x.toFixed(1) + "%";
        set(
          "costSummary",
          (profit < 0 ? "Estimated loss" : profit > 0 ? "Estimated profit" : "Break-even") +
            " · " +
            rs(Math.abs(profit)) +
            (delta
              ? " (" + rs(Math.abs(delta)) + (delta > 0 ? " more" : " less") + " than the original estimate)"
              : ""),
        );
        const bar = el("costBar");
        bar.hidden = false;
        const parts = [direct, other + delivery, Math.max(0, profit)];
        [...bar.children].forEach(
          (node, i) => (node.style.width = (100 * parts[i]) / (Math.max(total, sales) || 1) + "%"),
        );
        set(
          "legend",
          "Itemised costs " +
            rs(direct) +
            " · Other costs " +
            rs(other + delivery) +
            (profit > 0 ? " · Profit " + rs(profit) : ""),
        );
        el("costOut").innerHTML = [
          ["Total cost", rs(total)],
          ["Cost per usable " + unit, rs(total / units)],
          ["Sold at " + rs(net), sold + " of " + units],
          ["Revenue", rs(sales)],
          ["Profit per sold " + unit, sold ? rs(profit / sold) : "—"],
          ["Profit margin", sales ? pct((profit * 100) / sales) : "—"],
          ["Markup on cost", total ? pct((profit * 100) / total) : "—"],
          ["Break-even per sale", sold ? rs(needed) : "—"],
          ["List price for " + margin + "% margin", suggested === null ? "—" : rs(suggested)],
        ]
          .map(([k, v]) => '<div class="row"><span>' + k + "</span><b>" + v + "</b></div>")
          .join("");
        target.disabled = !suggested || suggested > 9999999;
        target.onclick = () => {
          price.value = suggested;
          update();
        };
        quote.disabled = !sold || !net;
        quote.textContent = quote.disabled
          ? "Enter a positive sale to try an invoice"
          : "Try " + sold + " × " + rs(net) + " in an invoice →";
        quote.onclick = () => {
          el("tool").close();
          use(0, ["cost-" + index, label, item, "Sample · " + label, item, sold, net, "", 0]);
        };
      }
      root.oninput = (e) => {
        if (e.target === slide) price.value = slide.value;
        update();
      };
      el("costReset").onclick = load;
      update();
    }
    el("industry").onchange = load;
    load();
  }
  el("calc").onclick = costing;
}
