const cash = document.querySelector("#drawer");
cash.oninput = () => {
  let diff = Math.round(cash.valueAsNumber * 100) - 4825000;
  document.querySelector("#match").textContent =
    !cash.validity.valid || !cash.value
      ? "Enter a valid count"
      : diff === 0
        ? "✓ Matches"
        : (diff > 0 ? "Over by Rs " : "Short by Rs ") + (Math.abs(diff) / 100).toFixed(2);
};

const $ = (id) => document.getElementById(id),
  beats = [...document.querySelectorAll(".beat")],
  choices = [...document.querySelectorAll(".choose button")];
const shops = [
  [
    "Amma’s Kitchen",
    "Galle",
    "Can you deliver two butter cakes on Saturday? One is for my sister.",
    "Butter cake · 1 kg",
    3500,
    "Delivery",
    250,
    2,
    "You bake from home and take orders by phone. Amaya is your first customer this morning.",
  ],
  [
    "Clay & Co.",
    "Matara",
    "Can I order two mugs with our initials on them?",
    "Handmade mug",
    1800,
    "Initials per mug",
    300,
    2,
    "You make small batches of ceramics. Personalising each mug adds Rs 300.",
  ],
  [
    "Savi’s Kitchen",
    "Galle",
    "Can you courier four jars of maasi sambal this week?",
    "Maasi sambal · 200 g",
    850,
    "Courier",
    350,
    4,
    "A regular customer is ordering for her family. The courier charges once for the parcel.",
  ],
  [
    "Nila Design",
    "Jaffna",
    "Could you design a menu and three social posts for our café?",
    "Social post",
    1500,
    "Menu design",
    6500,
    3,
    "You’re quoting your first client. The menu is a fixed fee and you charge per post.",
  ],
  [
    "Hill Country Hardware",
    "Kandy",
    "Can you put aside 20 bags of cement for pickup?",
    "Cement · 50 kg",
    1000,
    "VAT (18%)",
    0,
    20,
    "Your VAT-registered shop has a collection order. The bill shows the tax separately.",
  ],
];
let n = 2,
  paid = false,
  k = 0,
  step = 0;
const money = (v) => "Rs " + v.toLocaleString("en-US"),
  demoScreen = document.querySelector(".screen"),
  timeline = document.querySelector(".timeline");
const dots = beats.map((e, i) => {
  let d = document.createElement("button");
  d.setAttribute("aria-label", ["View order", "View bill", "View payment", "View closing summary"][i]);
  d.onclick = () => {
    e.scrollIntoView({ block: "start" });
    step = i;
    render();
  };
  timeline.append(d);
  return d;
});
function render() {
  const [name, city, request, item, rate, label, extraFee, , context] = shops[k],
    net = n * rate,
    fee = k === 4 ? net * 0.18 : k === 1 ? n * extraFee : extraFee,
    total = Math.round(net + fee),
    owed = paid ? 0 : total;
  const set = (id, v) => ($(id).textContent = v);
  set("shopTitle", name + " · " + city);
  set("requestText", "“" + request + "”");
  set("contextText", context);
  set(
    "lineHint",
    item +
      " · " +
      money(rate) +
      " each. " +
      (paid ? "Reset the payment below to change the bill." : "Change the quantity to update the total."),
  );
  set("qty", n);
  $("minus").disabled = n <= 1 || paid;
  $("plus").disabled = paid || n >= 99;
  set("price", "× " + money(rate));
  set("extra", k === 1 ? "Initials × " + n : label);
  set("fee", money(Math.round(fee)));
  set("sum", money(total));
  set(
    "message",
    "Hi Amaya, " +
      (paid
        ? "thanks for paying " + money(total) + " for invoice #0042."
        : "your total for invoice #0042 is " + money(total) + ".") +
      " — " +
      name,
  );
  set("copy", "Copy message");
  set("balance", money(owed));
  set("statusText", paid ? "Paid in full" : "Still to collect");
  set("pay", paid ? "Reset payment ↻" : "Mark as paid ✓");
  set(
    "summaryLine",
    name +
      " billed " +
      money(total) +
      " for this order. " +
      (paid ? "Payment received. There’s nothing left to collect." : money(owed) + " is still outstanding."),
  );
  set("clock", ["08:15", "10:30", "16:20", "18:00"][step]);
  dots.forEach((d, i) => d.setAttribute("aria-current", i === step));
  choices.forEach((d, i) => d.setAttribute("aria-pressed", i === k));
  const row = (l, v) => "<div class=row><span>" + l + "</span><b>" + money(v) + "</b></div>",
    big = (v) => "<strong class=big>" + money(v) + "</strong>";
  demoScreen.innerHTML = [
    "<small>WHATSAPP · 08:15</small><h4>Amaya Silva</h4><div class=chat>" +
      request +
      '</div><div class="chat reply">Yes, I’ll send over your bill shortly.</div>',
    "<small>INVOICE #0042</small><h4>" +
      name +
      "</h4><span class=sub>Amaya Silva</span>" +
      row(item + " × " + n, net) +
      row(k === 1 ? "Initials" : label, Math.round(fee)) +
      "<hr>" +
      big(total),
    "<small>PAYMENT · #0042</small><h4>Amaya Silva</h4>" +
      row("Invoice total", total) +
      row("Received", total - owed) +
      "<hr>" +
      (paid ? "<span class=seal>✓ PAID</span>" : "Outstanding" + big(owed)),
    "<small>DAY CLOSE · SAMPLE</small><h4>" +
      name +
      "</h4>" +
      row("Sales incl. charges", total) +
      row("Received", total - owed) +
      row("To collect", owed) +
      "<div class=sub>1 invoice · " +
      (paid ? "Settled" : "Awaiting payment") +
      "</div>",
  ][step];
}
function focusStage(i) {
  step = i;
  render();
  flash(demoScreen);
}
function choose(i) {
  k = i;
  n = shops[i][7];
  paid = false;
  focusStage(0);
}
choices.forEach(
  (b, i) =>
    (b.onclick = () => {
      if (i) tabs[i - 1].click();
      else choose(0);
    }),
);
$("minus").onclick = () => {
  n = Math.max(1, n - 1);
  focusStage(1);
};
$("plus").onclick = () => {
  n++;
  focusStage(1);
};
$("pay").onclick = () => {
  paid = !paid;
  focusStage(2);
  play(demoScreen.querySelector(".seal"), [{ scale: 1.5, opacity: 0 }, { scale: 0.9 }, { scale: 1 }], 400);
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("message").textContent);
    $("copy").textContent = "Copied ✓";
  } catch {
    window.prompt("Copy this message", $("message").textContent);
  }
};
render();
const examples = [
  [
    "Clay & Co. · Matara",
    "A customer wants two matching mugs with initials. Show the personalisation charge separately.",
    "Handmade mugs × 2",
    3600,
    "Initials × 2",
    600,
  ],
  [
    "Savi’s Kitchen · Galle",
    "A repeat customer orders four jars of homemade sambal for delivery.",
    "Maasi sambal · 200 g × 4",
    3400,
    "Courier",
    350,
  ],
  [
    "Nila Design · Jaffna",
    "Your first client needs artwork for a new café. List each part of the job so they know what’s included.",
    "Menu design",
    6500,
    "Social post × 3",
    4500,
  ],
  [
    "Hill Country Hardware · Kandy",
    "A contractor collects 20 bags of cement. This example shows the tax separately for a VAT-registered shop.",
    "Cement 50 kg × 20",
    20000,
    "VAT (18%)",
    3600,
  ],
];
const tabs = document.querySelectorAll(".switch button");
tabs.forEach(
  (t, i) =>
    (t.onclick = () => {
      tabs.forEach((x) => x.setAttribute("aria-pressed", x === t));
      let [shop, desc, a, b, c, d] = examples[i];
      document.querySelector("#exampleNote").textContent = desc;
      $("receipt").innerHTML =
        "<strong>" +
        shop +
        "</strong><span class=muted>Sample invoice · LKR</span>" +
        [
          [a, b],
          [c, d],
          ["Total", b + d],
        ]
          .map(
            ([label, value], j) =>
              (j === 2 ? "<hr>" : "") +
              "<div class=row><span>" +
              label +
              "</span><b>" +
              value.toLocaleString("en-US") +
              ".00</b></div>",
          )
          .join("");
    }),
);
tabs[0].click();
tabs.forEach((t, i) => t.addEventListener("click", () => choose(i + 1)));
const menu = document.querySelector(".navtoggle"),
  links = document.querySelector("#mobilelinks");
links.innerHTML = document.querySelector("nav .actions").innerHTML;
menu.onclick = () => {
  let open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
};
links.onclick = () => menu.click();
const monthSelect = document.querySelector("#month");
function report() {
  const idx = monthSelect.selectedIndex;
  const rows = (idx ? [12500, 8600, 5400] : [18500, 6200, 9400]).map((v, i) => [
    "#0" + (idx ? 101 + i : 104 + i),
    v,
    Math.round((v * 18) / 100),
  ]);
  const total = ["Total", ...[1, 2].map((k) => rows.reduce((sum, r) => sum + r[k], 0))];
  let tr = (r) => "<tr>" + r.map((v) => "<td>" + v.toLocaleString("en-US") + "</td>").join("") + "</tr>";
  document.querySelector("#sales").innerHTML = rows.map(tr).join("");
  document.querySelector("#totals").innerHTML = tr(total);
  let link = document.querySelector("#download");
  link.download = "Invoru-sample-" + monthSelect.value.replace(" ", "-") + ".csv";
  link.href =
    "data:text/csv;charset=utf-8," +
    encodeURIComponent(
      [["Invoice", "Net sales LKR", "VAT LKR"], ...rows, total].map((r) => r.join(",")).join("\r\n"),
    );
}
monthSelect.onchange = report;
report();

const root = document.documentElement,
  motion = document.querySelector(".motion"),
  scene = document.querySelector(".stage"),
  reduce = matchMedia("(prefers-reduced-motion: reduce)");
function stopMotion(off) {
  root.classList.toggle("still", off);
  motion.textContent = off ? "▶" : "Ⅱ";
  motion.title = off ? "Play motion" : "Pause motion";
  motion.setAttribute("aria-label", motion.title);
  if (off) document.getAnimations().forEach((a) => a.cancel());
}
motion.onclick = () => {
  let off = !root.classList.contains("still");
  stopMotion(off);
  try {
    localStorage.setItem("invoru-still", String(off));
  } catch {}
};
try {
  if (localStorage.getItem("invoru-still") === "true") stopMotion(true);
} catch {}
const animateOK = () => !reduce.matches && !root.classList.contains("still");
document.querySelectorAll(".intro>*").forEach((e, i) => e.style.setProperty("--i", i));
document.querySelectorAll(".abacus div").forEach((row, i) => {
  row.style.setProperty("--travel", Math.max(18, row.clientWidth - row.children.length * 16 - 5) + "px");
  [...row.children].forEach((e, j) =>
    e.style.setProperty("--lag", i * 160 + (row.children.length - j) * 38 + "ms"),
  );
});
const progress = document.querySelector(".progress");
function track() {
  progress.style.transform =
    "scaleX(" + Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)) + ")";
}
addEventListener("scroll", track, { passive: true });
addEventListener("resize", track);
track();
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("seen");
          io.unobserve(target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll("section h2,article,.sheet,.example").forEach((e) => {
    let i = [...e.parentElement.children].indexOf(e);
    e.style.setProperty("--delay", (innerWidth > 900 ? Math.min(i, 2) * 80 : 0) + "ms");
    io.observe(e);
  });
}
function play(el, frames, duration = 530, delay = 0) {
  if (!el || !animateOK() || !el.animate) return;
  el.animate(frames, { duration, delay, easing: "cubic-bezier(.18,.8,.25,1)", fill: "backwards" });
}
const riseIn = [
  { opacity: 0, translate: "0 16px" },
  { opacity: 1, translate: "0 0" },
];
function sequence(list, offset = 0) {
  [...list].forEach((e, i) => play(e, riseIn, 470, offset + i * 85));
}
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target: t, isIntersecting }) => {
        if (!isIntersecting) return;
        reveal.unobserve(t);
        if (t.matches(".slip")) {
          play(
            t,
            [
              { clipPath: "inset(-10% -12% 105% -12%)", translate: "0 -20px" },
              { clipPath: "inset(-10% -12% -15% -12%)", translate: "0 0" },
            ],
            940,
          );
          play(
            $("plus"),
            [{ scale: 1 }, { scale: 1.25, backgroundColor: "#c9ccff" }, { scale: 1 }],
            660,
            870,
          );
        } else if (t.matches(".maker figure"))
          play(
            t,
            [
              { opacity: 0.25, clipPath: "inset(0 85% 0 0)" },
              { opacity: 1, clipPath: "inset(0)" },
            ],
            950,
          );
        else if (t.matches(".taxdoc")) sequence(t.children);
        else if (t.matches("#message"))
          play(
            t,
            [
              { opacity: 0, scale: 0.88, translate: "-10px 12px" },
              { opacity: 1, scale: 1, translate: "0 0" },
            ],
            530,
          );
        else sequence(t.children);
      }),
    { threshold: 0.16 },
  );
  document
    .querySelectorAll(".maker figure,.showcase .taxdoc,#message,.plans,.facts")
    .forEach((el) => reveal.observe(el));
}
function flash(el) {
  if (animateOK())
    el.animate(
      [
        { opacity: 0.4, transform: "translateY(6px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 320, easing: "ease-out" },
    );
}
let pending = false;
function follow() {
  pending = false;
  const box = scene.getBoundingClientRect();
  if (box.bottom < 0 || box.top > innerHeight) return;
  const line = innerWidth <= 760 ? box.bottom + (innerHeight - box.bottom) * 0.4 : innerHeight * 0.55;
  let next = 0;
  beats.forEach((e, i) => {
    if (e.getBoundingClientRect().top <= line) next = i;
  });
  if (next !== step) focusStage(next);
}
addEventListener(
  "scroll",
  () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(follow);
    }
  },
  { passive: true },
);
follow();
tabs.forEach((t) =>
  t.addEventListener("click", () => {
    flash(document.querySelector("#exampleNote"));
    sequence($("receipt").children);
  }),
);
monthSelect.addEventListener("change", () =>
  sequence(document.querySelectorAll(".paper tbody tr,.paper tfoot")),
);
const viewer = document.querySelector("dialog"),
  sheetEl = document.querySelector(".sheetbox");
document.querySelector(".pan").append(sheetEl.cloneNode(true));
document.querySelector(".viewbill").onclick =
  sheetEl.onclick =
  document.querySelector(".enlarge").onclick =
    () => viewer.showModal();
