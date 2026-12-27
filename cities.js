(() => {
  if (
    window.self === window.top &&
    /^\?phone(?:=(320|360|366|368|390|430))?$/.test(location.search) &&
    innerWidth > 700
  )
    return;
  // City index also identifies the sample order in invoice-demo.js.
  const places = [
      "Hatton",
      "Galle",
      "Kandy",
      "Ella",
      "Colombo",
      "Jaffna",
      "Negombo",
      "Nuwara Eliya",
      "Anuradhapura",
      "Trincomalee",
      "Batticaloa",
      "Ratnapura",
      "Matara",
      "Sigiriya",
      "Badulla",
    ],
    key = "invoru.footer.city.v1";
  let n = 0;
  const preview = places.findIndex(
    (p) => p.toLowerCase().replaceAll(" ", "-") === new URLSearchParams(location.search).get("city"),
  );
  if (preview >= 0) n = preview;
  else
    try {
      n = (places.indexOf(localStorage.getItem(key)) + 1) % places.length;
      localStorage.setItem(key, places[n]);
    } catch {
      n = Math.floor(Math.random() * places.length);
    }
  document
    .getElementById("illustration")
    .insertAdjacentHTML(
      "afterend",
      '<div class="postmark"><button type="button" id="cityPrev" aria-label="Previous city">←</button><span aria-live="polite"></span><button type="button" id="cityNext" aria-label="Next city">→</button><button id="cityPause" type="button">Pause animation</button></div>\n<button type="button" aria-haspopup="dialog" id="cityInvoice">Try this business’s invoice →</button>\n',
    );
  const pause = document.querySelector("#cityPause");
  let cleanup = () => {},
    paused = false;
  function renderCity(n) {
    cleanup();
    const city = places[n],
      town = document.querySelector(".town"),
      img = town.querySelector("img"),
      btn = pause;
    const h = [333, 371, 371, 371, 405, 400, 400][n] || 356;
    town.classList.toggle("paused", paused);
    town.classList.add("teaTown");
    town.style.aspectRatio = "1000 / " + h;
    if (n < 7)
      img.alt = [
        "Highlands College and Adam’s Peak above a roadside tea stall",
        "Galle lighthouse and a café by the fort",
        "A flower stall by Kandy Lake",
        "A train crossing Nine Arch Bridge",
        "A Colombo bakery overlooking the Lotus Tower",
        "A Jaffna fruit stall near Nallur Kandaswamy Kovil",
        "A fish stall and an outrigger canoe on Negombo Lagoon",
      ][n];
    const artURL =
      n === 3
        ? "footer-bridge.svg"
        : n === 4
          ? "footer-road.svg"
          : n < 7
            ? city.toLowerCase() + "-footer.svg"
            : "footers/" + city.toLowerCase().replaceAll(" ", "-") + ".webp";
    img.decoding = "async";
    if (n >= 7)
      img.alt =
        city +
        " · " +
        [
          "Tea stall and tea gardens beside the clock tower",
          "Lotus stall by a white stupa",
          "Fishing boats beneath the cliffside temple",
          "Tea stall and bridge across the lagoon",
          "Gem cutting workshop and mine",
          "Beach cart and lighthouse",
          "Bicycles by the lake facing Lion Rock",
          "Train arriving at the hill country station",
        ][n - 7];
    document.querySelector(".postmark span").textContent = city + ", Sri Lanka";
    const mist =
      '<g stroke="none" class="air" fill="url(#fog)"><ellipse cx="655" cy="154" rx="202" ry="23"/><ellipse cx="730" cy="132" rx="132" ry="14"/></g>';
    const steam = (x, y) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')" fill="none" stroke="white" stroke-linecap="round" stroke-width="4"><path class="steam" d="M0 0q-13-8 0-16t0-16"/><path class="steam" style="animation-delay:-1.6s" d="M3 0q12-9 1-15t2-15"/></g>';
    const water = (x, y) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')" stroke="white" stroke-width="3" stroke-linecap="round"><path class="water" d="M0 0h46m12 0h10m10 6h45m-84 4h30"/><path class="water" style="animation-delay:-3s" d="M90 -6h44m-124 20h26m74 1h40"/></g>';
    const birds =
      '<path class="birds" d="M620 58q8-3 13 4q3-7 12-6m19-15q7-2 11 4q3-6 10-5m-34 34q6-2 9 3q3-5 9-4" fill="none" stroke="#514b94" stroke-width="2" stroke-linecap="round"/>';
    const beam =
      '<linearGradient id="shaft"><stop stop-color="#ffbb56"/><stop offset="1" stop-color="#ffdf92" stop-opacity="0"/></linearGradient><path class="beam" d="M659 60L999 12V110L659 66Z" fill="url(#shaft)"/><circle class="light" cx="659" cy="63" r="23" fill="url(#warm)"/>';
    const waves =
      '<g fill="none" stroke="white" stroke-width="3" stroke-linecap="round"><path class="swell" d="M856 293q29-10 63 1t62-4"/><path class="swell" style="animation-delay:-2s" d="M785 314q25-9 52-2t96 1"/></g>';
    const shopLight = (x, y) =>
      '<ellipse class="light" fill="url(#warm)" cx="' + x + '" cy="' + y + '" rx="44" ry="40"/>';
    const cloud = '<ellipse class="air" cx="637" cy="88" rx="157" ry="24" fill="url(#fog)"/>';
    const shine = (x, y) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')"><path class="spark" fill="white" d="M0-8L1-1L6 0L1 1L0 8L-1 1L-6 0L-1-1Z"/></g>';
    if (navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2)
      town.classList.add("lite");
    function drawTown() {
      const wash = new Image();
      wash.onload = () => town.classList.add("hasWash");

      const galle = n === 1;
      const sales = [
        [
          "A florist by Kandy Lake checks a bouquet deposit and collects the balance.",
          "A bouquet by Kandy Lake.",
          "Rose bouquet",
          "Bouquet · Rs 4,500",
          "Deposit · Rs 1,500",
          "Rs 3,000 due",
          "Balance paid ✓",
          "Balance",
          "3,000",
        ],
        [
          "A homestay owner in Ella adds breakfast to a guest’s bill at checkout.",
          "Checking out in Ella.",
          "Room + breakfast",
          "One night · Rs 8,000",
          "Breakfast · Rs 1,200",
          "Total · Rs 9,200",
          "Invoice shared ✓",
          "Total",
          "9,200",
        ],
        [
          "A Colombo baker gives a café owner a wholesale discount on bread.",
          "A morning bread run in Colombo.",
          "20 loaves × Rs 300",
          "20 loaves · Rs 6,000",
          "Wholesale discount · 10%",
          "Rs 600 off",
          "Invoice · Rs 5,400",
          "Total",
          "5,400",
        ],
        [
          "A Jaffna fruit seller weighs mangoes and records the sale.",
          "Mangoes from Jaffna.",
          "Mangoes · 3 kg",
          "3 kg of mangoes",
          "Rs 450 per kg",
          "Total · Rs 1,350",
          "Paid in cash ✓",
          "Total",
          "1,350",
        ],
        [
          "A fish seller in Negombo bills a restaurant for tuna and prawns.",
          "The morning catch in Negombo.",
          "Tuna + prawns",
          "Tuna · Rs 3,200",
          "Prawns · Rs 2,400",
          "Total · Rs 5,600",
          "Invoice shared ✓",
          "Total",
          "5,600",
        ],
        [
          "A stallholder in Nuwara Eliya sells fresh strawberries and homemade jam.",
          "Fresh from Nuwara Eliya.",
          "Strawberries + jam",
          "Strawberries · Rs 850",
          "Jam · Rs 650",
          "Total · Rs 1,500",
          "Payment recorded ✓",
          "Total",
          "1,500",
        ],
        [
          "A flower seller in Anuradhapura records a cash sale of lotus buds.",
          "Lotus flowers in Anuradhapura.",
          "Lotus · 3 bunches",
          "Three bunches of lotus",
          "Quick sale · 3 × Rs 200",
          "Rs 600 received",
          "Sale recorded ✓",
          "Total",
          "600",
        ],
        [
          "A boat operator in Trincomalee issues an invoice for two passengers.",
          "A boat trip from Trincomalee.",
          "2 seats × Rs 2,500",
          "Two passengers",
          "Rs 2,500 each",
          "Total · Rs 5,000",
          "Invoice shared ✓",
          "Total",
          "5,000",
        ],
        [
          "A Batticaloa tea shop owner records a rider’s takeaway order.",
          "A tea break in Batticaloa.",
          "Tea, roll and bun",
          "Tea · Rs 100",
          "Roll and bun · Rs 300",
          "Total · Rs 400",
          "Paid in cash ✓",
          "Total",
          "400",
        ],
        [
          "A Ratnapura gem cutter bills a customer for cutting and polishing a stone.",
          "A stone polished in Ratnapura.",
          "Cutting + polishing",
          "Cutting · Rs 6,000",
          "Polishing · Rs 1,500",
          "Total · Rs 7,500",
          "Invoice shared ✓",
          "Total",
          "7,500",
        ],
        [
          "A seaside restaurant in Matara records a bank transfer for lunch.",
          "Lunch by the sea in Matara.",
          "Lunch + drinks",
          "Seafood lunch · Rs 3,600",
          "Drinks · Rs 600",
          "Bank transfer · Rs 4,200",
          "Receipt sent ✓",
          "Total",
          "4,200",
        ],
        [
          "A bicycle rental operator in Sigiriya bills a visitor for three hours.",
          "A ride around Sigiriya.",
          "3 hours × Rs 500",
          "One bicycle · 3 hours",
          "Rs 500 per hour",
          "Total · Rs 1,500",
          "Invoice shared ✓",
          "Total",
          "1,500",
        ],
        [
          "A home business in Badulla adds delivery to a spice order and shares the invoice before dispatch.",
          "Packed at home in Badulla.",
          "Spices + delivery",
          "Spices · Rs 2,400",
          "Delivery · Rs 350",
          "Rs 2,750 via WhatsApp",
          "Order dispatched ✓",
          "Total",
          "2,750",
        ],
      ];
      const sale = sales[n - 2],
        slug = city.toLowerCase().replaceAll(" ", "-");
      const invoice = "Invoice #" + String(42 + n).padStart(4, "0");
      const scenery = [
        water(650, 219) + water(860, 284),
        shopLight(338, 53) + '<g transform="translate(120 -86)">' + mist + "</g>",
        water(825, 264),
        cloud,
        water(725, 270) + water(854, 312) + shopLight(110, 54),
        '<g transform="translate(140 -85)">' + mist + "</g>",
        cloud,
        water(815, 280),
        water(750, 249) + steam(105, 223),
        shine(202, 281) + shine(290, 274),
        '<g transform="translate(170 -20)">' + beam + "</g>" + water(812, 280) + waves,
        water(793, 280) + water(620, 300),
        cloud,
      ];
      const ambient = sale ? scenery[n - 2] + '<g transform="translate(-30 -15)">' + birds + "</g>" : "";

      const stillAlt = img.alt;
      const scene = document.createElement("div");
      scene.className = n !== 0 ? "hattonScene fortCafe" : "hattonScene";
      if (n === 13) scene.classList.add("lionRock");
      town.append(scene);
      scene.setAttribute("aria-hidden", "true");
      img.alt = sale
        ? sale[0]
        : galle
          ? "At a café by Galle Fort lighthouse, the owner bills a couple for two breakfasts using Invoru. They check the receipt and walk along the ramparts."
          : "At a tea shop near Highlands College in Hatton, a merchant uses Invoru to send a customer an invoice for two packets of tea. Adam’s Peak rises behind them.";
      scene.append(img);
      const strip = document.createElement("div");
      strip.className = "teaSlip";
      strip.innerHTML =
        '<div class="teaBrand"></div><div class="teaSteps"><span>Ceylon tea · 2 × Rs 650</span><span>Invoice #0042 · Rs 1,300</span><span>Invoice sent ✓</span><span>Two packets to go</span></div>';
      if (galle)
        strip.querySelector(".teaSteps").innerHTML =
          "<span>Two hopper breakfasts</span><span>Invoice #0043 · Rs 1,800</span><span>Rs 1,800 paid ✓</span><span>Receipt sent ✓</span>";
      if (sale)
        strip.querySelectorAll(".teaSteps span").forEach((step, i) => (step.textContent = sale[i + 3]));
      strip.setAttribute("aria-hidden", "true");
      if (sale) img.alt += " Sample " + invoice + ", " + sale[7].toLowerCase() + " Rs " + sale[8] + ".";
      const logo = document.querySelector(".brand svg").cloneNode(true);
      strip.firstElementChild.append(logo);
      town.append(strip);
      const receipt = document.createElement("div");
      receipt.className = "teaReceipt";
      receipt.setAttribute("aria-hidden", "true");
      receipt.innerHTML =
        "<b>Invoice #0042</b><span>Ceylon tea · 2 × Rs 650</span><b>Total &nbsp; Rs 1,300</b>";
      if (galle)
        receipt.innerHTML =
          "<b>Invoice #0043</b><span>Breakfast · 2 × Rs 900</span><b>Total &nbsp; Rs 1,800</b>";
      if (sale)
        receipt.innerHTML =
          "<b>" +
          invoice +
          "</b><span>" +
          sale[2] +
          "</span><b>" +
          sale[7] +
          " &nbsp; Rs " +
          sale[8] +
          "</b>";
      receipt.prepend(logo.cloneNode(true));
      scene.append(receipt);
      town.insertAdjacentHTML(
        "afterend",
        '<p class="hattonLine">' +
          (sale
            ? sale[1] + " Invoiced with Invoru."
            : galle
              ? "Breakfast by the fort, invoiced with Invoru."
              : "From the hills of Hatton, invoiced with Invoru.") +
          "</p>",
      );
      img.onload = () => {
        for (let j = 1; j < 4; j++) {
          const frame = document.createElement("img");
          frame.decoding = "async";
          frame.src = img.currentSrc || img.src;
          frame.alt = "";
          frame.className = "street";
          frame.style.setProperty("--row", j);
          scene.insertBefore(frame, receipt);
        }
        scene.removeAttribute("aria-hidden");
        scene.insertAdjacentHTML(
          "beforeend",
          '<svg aria-hidden="true" viewBox="0 0 1000 333"><defs><radialGradient id="warm"><stop stop-color="#ffe793"/><stop offset="1" stop-color="#ffb14a" stop-opacity="0"/></radialGradient><radialGradient id="fog"><stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient></defs>' +
            (sale
              ? ambient
              : galle
                ? water(848, 284) +
                  water(890, 302) +
                  shopLight(91, 107) +
                  steam(524, 288) +
                  '<g transform="translate(-70 -22)">' +
                  birds +
                  '</g><circle class="teaPing" cx="353" cy="231" r="16" stroke="#5140cb" stroke-width="3" fill="none"/>'
                : '<g transform="translate(-110 -38)">' +
                  mist +
                  "</g>" +
                  steam(770, 146) +
                  shopLight(899, 81) +
                  '<g transform="translate(-150 -26)">' +
                  birds +
                  '</g><circle class="teaPing" cx="650" cy="191" r="18" stroke="#5140cb" stroke-width="3" fill="none"/>') +
            "</svg>",
        );
        if (n === 13)
          scene
            .querySelector('svg[aria-hidden="true"][viewBox="0 0 1000 333"]')
            ?.setAttribute("preserveAspectRatio", "none");
        town.classList.add("teaReady");
        syncTown();
      };
      img.onerror = () => {
        img.onerror = null;
        img.onload = null;
        img.classList.remove("street");
        scene.replaceWith(img);
        strip.remove();
        town.classList.remove("teaTown");
        img.className = "street";
        img.alt = stillAlt;
        img.src = artURL;
      };
      const compact =
        sale &&
        (navigator.connection?.saveData || (innerWidth <= 600 && innerWidth * devicePixelRatio <= 1100));
      const source = "footers/" + slug + (compact ? "-small" : "-sale") + ".webp";
      let requested = false;
      function loadArt() {
        if (requested || !town.isConnected) return;
        requested = true;
        start?.disconnect();
        img.loading = "eager";
        img.fetchPriority = town.getBoundingClientRect().top < innerHeight ? "high" : "low";
        img.src = source;
        wash.src = "wash.png";
      }
      // Reserve the full scene immediately. Fetch just this city, ahead of the scroll.
      if ("IntersectionObserver" in window) {
        start = new IntersectionObserver(
          ([e]) => {
            if (e.isIntersecting) loadArt();
          },
          { rootMargin: navigator.connection?.saveData ? "900px" : "2600px 0px" },
        );
        start.observe(town);
      } else loadArt();
      if (!navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType || "")) {
        const schedule = () =>
          window.requestIdleCallback
            ? requestIdleCallback(loadArt, { timeout: 2200 })
            : setTimeout(loadArt, 800);
        if (document.readyState === "complete") schedule();
        else window.addEventListener("load", schedule, { once: true });
      }
    }
    let start, visibility;
    drawTown();
    btn.onclick = () => {
      paused = town.classList.toggle("paused");
      btn.textContent = paused ? "Play animation" : "Pause animation";
    };
    function syncTown() {
      const box = town.getBoundingClientRect();
      town.classList.toggle("offscreen", box.bottom <= 0 || box.top >= innerHeight);
    }
    if ("IntersectionObserver" in window) {
      visibility = new IntersectionObserver(syncTown);
      visibility.observe(town);
    }
    window.addEventListener("pageshow", syncTown);
    window.addEventListener("scrollend", syncTown);
    img.addEventListener("load", syncTown);
    cleanup = () => {
      start?.disconnect();
      visibility?.disconnect();
      window.removeEventListener("pageshow", syncTown);
      window.removeEventListener("scrollend", syncTown);
      img.onload = img.onerror = null;
      img.removeEventListener("load", syncTown);
      town.parentElement.querySelector(".hattonLine")?.remove();
      const next = document.createElement("div");
      next.className = "town";
      next.id = "illustration";
      next.innerHTML = '<img class="street" alt="">';
      town.replaceWith(next);
    };
  }
  function moveCity(step) {
    n = (n + step + places.length) % places.length;
    renderCity(n);
    if (preview < 0) {
      try {
        localStorage.setItem(key, places[n]);
      } catch {}
      return;
    }
    const url = new URL(location.href);
    url.searchParams.set("city", places[n].toLowerCase().replaceAll(" ", "-"));
    url.hash = "illustration";
    history.replaceState(history.state, "", url);
  }
  document.querySelector("#cityPrev").onclick = () => moveCity(-1);
  document.querySelector("#cityNext").onclick = () => moveCity(1);
  document.querySelector("#cityInvoice").onclick = () => window.invoruDemo.city(n);
  renderCity(n);
})();
