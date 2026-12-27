document.querySelector('.examplesNote a').addEventListener('click', () => {
  document.getElementById('photoInfo').open = true;
});
const el = id => document.getElementById(id),
  rail = document.querySelector('#examples .rail'),
  reduced = matchMedia('(prefers-reduced-motion: reduce)');
const lighter = matchMedia('(any-pointer:coarse), (max-width:1024px)').matches || navigator.maxTouchPoints > 0;
const strandsCount = lighter ? 62 : 124;
if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => el('strands').style.animationPlayState = e.isIntersecting ? 'running' : 'paused').observe(el('strands').ownerSVGElement);
for (let i = 0; i < strandsCount; i++) {
  const t = i / (strandsCount - 1),
    path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M-60 ' + (380 + 260 * t) + ' C235 ' + (750 - 420 * t) + ' 435 ' + (-110 + 820 * t) + ' 910 ' + (70 + 260 * t));
  path.setAttribute('stroke-width', 1.7);
  path.setAttribute('opacity', .38 + .54 * Math.sin(Math.PI * t));
  el('strands').append(path);
}
// Balance examples reserve their photos before the six invoice cards are drawn.
const situations = [
    ['Wedding', 'kandyan', 'A bride in Kandyan wedding attire with two bridesmaids', '', 'The bride paid a deposit when she booked. Add the agreed travel fee and deduct the deposit once.', ['Dressing (Rs)', 'Travel (Rs)', 'Deposit (Rs)'],
    [25000, 2500, 10000], (a, b, c) => a + b - c],
    ['Furniture', 'photo-1753185234794-e3b41b94a352', 'A carpenter cutting timber', '', 'The quote covers timber and labour. Enter the amount paid for materials at the start of the job.', ['Timber (Rs)', 'Labour (Rs)', 'Paid (Rs)'],
    [32000, 18000, 20000], (a, b, c) => a + b - c],
    ['Wholesale', 'bags', 'Packets of spices on display', '', 'A retailer is collecting the order. Apply the agreed discount to the full order before collecting payment.', ['Packs', 'Per pack (Rs)', 'Discount (%)'],
    [30, 450, 10], (a, b, c) => a * b * (1 - c / 100)],
    ['Building work', 'photo-1777919407084-7cfe99f8461e', 'Workers on a building site', '', 'The owner approved extra work after the first payment. Count only work completed so far and deduct payments already received.', ['Work (Rs)', 'Extras (Rs)', 'Paid (Rs)'],
    [85000, 12500, 60000], (a, b, c) => a + b - c],
    ['Shop sale', 'photo-1759200165738-6366977a73c6', 'Tools displayed in a shop', '', 'This example adds 18% only to the standard-rated amount. Enter it before VAT. Add the exempt amount once and deduct the payment from the whole sale.', ['Before VAT (Rs)', 'Exempt (Rs)', 'Paid (Rs)'],
    [10000, 3500, 5000], (a, b, c) => a + Math.round(a * 18) / 100 + b - c]
  ];
const photo = id => id === 'osari' ? 'photos/kandyan-couple.jpg' : id === 'kandyan' ? 'photos/kandyan-bride.jpg' : String(id).startsWith('photo-') ? 'https://images.unsplash.com/' + id + '?auto=format&w=900&fit=crop&q=72' : typeof id === 'string' ? 'photos/local-' + id + '.svg' : 'photos/' + id + '.webp';
// A missing photo gets its own trade illustration, never a photo from another card.
document.addEventListener('error', e => {
  const im = e.target;
  if (im.tagName !== 'IMG' || !im.closest('#cases,#examples') || im.src.startsWith('data:')) return;
  const story = situations.find(row => new URL(photo(row[1]), document.baseURI).href === im.src);
  const job = catalogue.find(row => new URL(photo(row[0]), document.baseURI).href === im.src);
  if (!story && !job) return;
  const title = story ? story[0] : job[1];
  const initials = title.split(' ').map(w => w[0]).join('').toUpperCase().replace(/[^A-Z]/g, '');
  const hue = story ? 175 + situations.indexOf(story) * 22 : catalogue.indexOf(job) * 47 % 360;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 540"><rect width="900" height="540" fill="hsl(' + hue + ',42%,26%)"/><circle cx="450" cy="265" r="185" fill="none" stroke="white" opacity=".24"/><text x="450" y="313" text-anchor="middle" font-family="Georgia,serif" font-size="145" fill="white">' + initials + '</text></svg>';
  im.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  if (story && im.alt) im.alt = title + ' example';
}, true);
// [photo, trade, story, shop, item, quantity, unit price, charge label, charge]
const catalogue = [
    ['sapphire', 'Gem cutting', 'Cut and polish a customer’s sapphire', 'Kandy Lapidary', 'Cutting · 1 stone', 1, 6000, 'Polishing', 1500],
    ['kok', 'Home baking', 'Two boxes of kokis for Avurudu', 'Amma’s Kitchen', 'Kokis · box of 12', 2, 900, 'Delivery', 250],
    ['loom', 'Handloom', 'Six metres of handwoven cotton', 'Handloom Studio', 'Cotton · 1 metre', 6, 1250, 'Delivery', 350],
    ['spices', 'Spice shop', 'Three spice packs to send abroad', 'Hill Country Spices', 'Spice pack', 3, 1650, 'Gift wrapping', 200],
    ['batik', 'Batik', 'Two scarves with a hand-painted border', 'Nila Batik', 'Batik scarf', 2, 2800, 'Gift wrapping', 200],
    ['fisher', 'Fresh fish', 'Four kilos of fish for a café', 'Lagoon Fish', 'Fish · 1 kg', 4, 1800, 'Ice and packing', 300],
    ['packet', 'Lunch orders', 'Twelve lamprais packets for the office', 'Bay Kitchen', 'Lamprais packet', 12, 950, 'Delivery', 450],
    ['wood', 'Wood carving', 'Two carved elephants for a guesthouse', 'Carving Workshop', 'Wooden elephant', 2, 4500, 'Packing', 600],
    ['pot', 'Pottery', 'Four clay pots for a small restaurant', 'Clay & Co.', 'Clay cooking pot', 4, 1200, 'Packing', 300],
    ['tea1', 'Tea', 'Eight packs of loose leaf tea', 'Hill Country Tea', 'Black tea · 250 g', 8, 850, 'Postage', 400],
    ['market', 'Fresh produce', 'Three vegetable baskets for delivery', 'Pettah Produce', 'Vegetable basket', 3, 1450, 'Delivery', 350],
    ['rope', 'Coir', 'Three coils of coir rope for a nursery', 'Coir Works', 'Rope · 20 m coil', 3, 1200, 'Delivery', 500],
    ['lunch', 'Home cooking', 'Rice and curry for eight people', 'Lunch at Home', 'Rice and curry', 8, 850, 'Delivery', 300],
    ['egg', 'Breakfast', 'Ten egg hoppers for a family breakfast', 'Morning Hoppers', 'Egg hopper', 10, 200, 'Delivery', 250],
    [23, 'VAT-registered café', 'Coffee for a morning meeting', 'Corner Coffee', 'Flat white', 6, 750, 'VAT (18%)', 0.18],
    [1, 'Home bakery', 'Two birthday cakes for Saturday', 'Buttercup Cakes', 'Butter cake · 1 kg', 2, 3500, 'Delivery', 250],
    [21, 'Freelance photography', 'A product shoot for a new café', 'Light Room', 'Studio hour', 2, 6500, 'Editing', 3000],
    [13, 'Tailoring', 'Three blouses with alterations', 'Nila Studio', 'Cotton blouse', 3, 2400, 'Alterations', 800],
    [10, 'Handmade jewellery', 'A pair of custom bracelets', 'Thread & Bead', 'Beaded bracelet', 2, 1800, 'Gift box', 300]
  ];
const firstReserveSlot = catalogue.length;
const reserve = [
    [0, "Bread orders", "Supply six loaves to a neighbourhood café", "Oven Door", "Sandwich loaf", 6, 360, "Transport", 200, "Bread roll", 90, "Bun", 120, "food", 3],
    [3, "Skin care", "Pack ten small jars for a gift shop", "Lake Road Naturals", "Body butter", 10, 780, "Labels", 350, "Lip balm", 350, "Hand cream", 550, "craft", 5],
    ["osari", "Bridal dressing", "Dress a bride and two attendants", "Nimali Bridal", "Bridesmaid dressing", 2, 5500, "Bridal dressing", 18000, "Hair styling", 2500, "Travel", 1200, "service", 2],
    [7, "Office catering", "Send lunch boxes to a training session", "Lunch Break", "Lunch box", 18, 680, "Delivery", 500, "Fruit cup", 180, "Juice", 150, "food", 3],
    [9, "Pottery classes", "Reserve three places at a wheel workshop", "Clay Room", "Workshop seat", 3, 2800, "Kiln firing", 900, "Extra clay", 600, "Glazing", 400, "service", 5],
    [12, "Secondhand books", "Post four used novels to a reader", "Old Pages", "Paperback", 4, 550, "Postage", 420, "Hardback", 950, "Bookmark", 70, "retail", 7],
    [14, "School uniforms", "Sew two uniforms from supplied fabric", "Needle House", "Uniform stitching", 2, 1650, "Buttons and zip", 280, "Hemming", 250, "Pocket", 180, "textile", 2],
    [15, "Private tuition", "Bill for four individual maths lessons", "Study Desk", "One-hour lesson", 4, 1500, "Printed papers", 300, "Revision lesson", 1200, "Workbook", 450, "service", 7],
    [17, "Embroidery", "Personalise six towels for a guesthouse", "Stitch Works", "Monogram", 6, 450, "Design setup", 700, "Extra colour", 100, "Towel", 900, "textile", 2],
    [19, "Bookkeeping", "Reconcile two accounts and prepare a sales report", "Ledger Desk", "Bank reconciliation", 2, 3500, "Sales report", 2500, "Payroll summary", 3000, "Expense review", 1500, "service", 7],
    [20, "Illustration", "Draw three labels for a small tea brand", "Paper Studio", "Label illustration", 3, 4000, "Print-ready files", 1500, "Revision", 750, "Box design", 6000, "service", 7],
    [22, "Art commissions", "Paint two portraits for a family", "Brush Studio", "Watercolour portrait", 2, 5500, "Framing", 2800, "Extra figure", 1200, "Gift wrap", 300, "craft", 7],
    [25, "Evening catering", "Prepare kottu for a night shift", "Night Kitchen", "Chicken kottu", 8, 920, "Delivery", 450, "Vegetable kottu", 650, "Extra egg", 90, "food", 3],
    [26, "Workshop repairs", "Repair loose joints on four dining chairs", "Timber Care", "Chair repair", 4, 1250, "Collection", 800, "Polishing", 700, "Seat board", 1500, "service", 7],
    [27, "Dessert cups", "Supply chilled desserts for a birthday", "Sweet Table", "Dessert cup", 24, 260, "Cold delivery", 600, "Pudding", 220, "Fruit cup", 180, "food", 0],
    [28, "Cane products", "Weave six gift baskets for a shop", "Cane House", "Small cane basket", 6, 1200, "Transport", 500, "Large basket", 2100, "Fabric lining", 320, "craft", 5],
    [29, "Crochet", "Make three baby hats to order", "Soft Loops", "Crochet hat", 3, 950, "Postage", 350, "Booties", 850, "Blanket", 4800, "textile", 2],
    ["photo-1760020498267-48b8cf62fc71", "Lagoon tours", "Book a morning boat trip for four", "Lagoon Trips", "Passenger", 4, 2200, "Hotel pickup", 1000, "Lunch", 900, "Extra hour", 1600, "travel", 3],
    ["photo-1757439828721-5466c86dbbb8", "Tuk-tuk hire", "Collect guests twice from the station", "Station Rides", "Station transfer", 2, 750, "Waiting time", 300, "Town trip", 500, "Additional stop", 200, "travel", 7],
    ["photo-1742874220123-491cb2239559", "Surf lessons", "Teach two beginners on the south coast", "South Coast Surf", "Beginner lesson", 2, 4500, "Board hire", 2000, "Extra hour", 1800, "Photo pack", 1200, "travel", 7],
    ["photo-1754557178022-a6333073ac07", "Tea walks", "Guide three visitors around a tea garden", "Hatton Walks", "Guided walk", 3, 1800, "Tea tasting", 1200, "Pickup", 900, "Snack pack", 350, "travel", 6],
    ["photo-1783255166301-e32964e553ed", "Fresh coconuts", "Drop off thirty coconuts at a café", "Garden Supply", "Coconut", 30, 155, "Transport", 450, "Husking", 25, "Coconut oil", 980, "farm", 5],
    ["photo-1666289085822-44a3c40ca558", "Bike rental", "Hire out two bicycles for the day", "Cycle Stop", "Day hire", 2, 1600, "Drop-off", 600, "Child seat", 300, "Extra hour", 250, "travel", 7],
    ["photo-1723661585939-d4c92865675d", "Guesthouse", "Host a couple for two nights in Ella", "Bridge View Rooms", "Double room per night", 2, 8500, "Breakfast for two", 1800, "Laundry", 700, "Station pickup", 850, "travel", 7],
    ["photo-1786468539077-c4687cbc16a0", "Souvenir shop", "Pack three painted masks for a visitor", "Island Crafts", "Painted mask", 3, 2500, "Protective packing", 450, "Carved elephant", 1800, "Key ring", 350, "retail", 7],
    ["photo-1783309240089-38b91f551079", "Homemade sambal", "Send twelve jars of maasi sambal to a shop", "Kitchen Batch", "Maasi sambal · 200 g", 12, 650, "Delivery", 450, "Lime pickle", 480, "Chilli paste", 590, "food", 5]
  ];
catalogue.push(...reserve.map(row => row.slice(0, 9)));
const sectors = ['craft', 'food', 'textile', 'retail', 'textile', 'farm', 'food', 'craft', 'craft', 'farm', 'farm', 'craft', 'food', 'food', 'food', 'food', 'service', 'textile', 'craft', ...reserve.map(r => r[13])];
// Keep a shuffled queue across visits. The phone preview wrapper does not consume a draw.
const deckKey = 'invoru.examples.v2';
// Keep catalogue indexes intact for invoice pricing and product lists.
const imageKey = id => new URL(photo(id), document.baseURI).pathname;
const reservedImages = new Set(situations.map(row => imageKey(row[1])));
const ids = catalogue.map(row => row[0]);
const slots = new Map(ids.map((id, index) => [id, index]));
const eligible = id => slots.has(id) && !reservedImages.has(imageKey(id));
let queue = [],
  previous = [],
  previousImages = new Set();
try {
  const state = JSON.parse(localStorage.getItem(deckKey) || '{}');
  if (Array.isArray(state.last)) previous = state.last.filter(id => slots.has(id)).slice(0, 6);
  previousImages = new Set(previous.map(imageKey));
  if (Array.isArray(state.left)) queue = [...new Set(state.left.filter(id => eligible(id) && !previousImages.has(imageKey(id))))];
} catch {}
if (new Set(queue.map(id => sectors[slots.get(id)])).size < 6 || new Set(queue.map(imageKey)).size < 6) {
  const pool = ids.filter(id => eligible(id) && !previousImages.has(imageKey(id)) && !queue.includes(id));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  queue.push(...pool);
}
if (new Set(queue.map(imageKey)).size < 6) queue.push(...previous.filter(eligible));
const draw = [],
  seenSectors = new Set(),
  usedImages = new Set(reservedImages);
for (const distinct of [true, false]) {
  for (const id of queue) {
    if (draw.length === 6) break;
    const sector = sectors[slots.get(id)];
    if (usedImages.has(imageKey(id)) || distinct && seenSectors.has(sector)) continue;
    draw.push(id);
    usedImages.add(imageKey(id));
    seenSectors.add(sector);
  }
}
queue = queue.filter(id => !draw.includes(id));
if (!isPhonePreview) {
  try {
    localStorage.setItem(deckKey, JSON.stringify({
      last: draw,
      left: queue
    }));
  } catch {}
}
const jobs = draw.map(id => catalogue[slots.get(id)]);
const money = v => v.toLocaleString('en-US'),
  set = (id, v) => el(id).textContent = v;
const featured = jobs[0];
let n = featured[5],
  paid = false;
function render() {
  const [,,, name, item,, price, label, rate] = featured,
    base = price * n,
    fees = rate < 1 ? Math.round(base * rate) : rate,
    amount = 'Rs ' + money(base + fees);
  set('miniImg', n + ' × ' + item);
  set('miniTotal', amount);
  set('miniShop', name);
  set('miniLine', item + ' × ' + n + ' · ' + money(base));
  set('miniFee', label + ' · ' + money(fees));
  set('miniDue', 'Total · ' + amount);
  set('miniStatus', paid ? 'Paid' : 'Awaiting payment');
  set('miniBalance', paid ? 'Balance · Rs 0' : 'Due · ' + amount);
  set('miniText', paid ? 'We’ve received ' + amount + ' for invoice #0042. Thank you!' : 'Invoice #0042 comes to ' + amount + '. Thank you!');
  set('thumb', name.split(' ').map(w => w[0]).join('').slice(0, 2));
  set('shop', name);
  set('item', item);
  set('qty', n);
  set('cost', money(base));
  set('unit', '× Rs ' + money(price));
  set('feeName', label);
  set('fee', money(fees));
  set('total', amount);
  set('caption', paid ? 'Amount received' : 'Amount due');
  set('state', paid ? 'Paid' : 'Unpaid');
  el('state').classList.toggle('paid', paid);
  set('pay', paid ? 'Reset example' : 'Mark as paid');
  el('minus').disabled = paid || n === 1;
  el('plus').disabled = paid || n >= 99;
  set('notice', paid ? 'Payment recorded' : 'Ready to share');
  set('note', paid ? 'Outstanding balance · Rs 0' : 'Invoice PDF · ' + amount);
}
function pop(node) {
  if (!reduced.matches) node.animate([{
    transform: 'translateY(12px)',
    opacity: .3
  }, {
    transform: 'translateY(0)',
    opacity: 1
  }], {
    duration: 370,
    easing: 'ease-out'
  });
}
el('plus').onclick = () => {
  n++;
  render();
  pop(el('total'));
};
el('minus').onclick = () => {
  n--;
  render();
  pop(el('total'));
};
el('pay').onclick = () => {
  paid = !paid;
  if (!paid) n = featured[5];
  render();
  pop(document.querySelector('.notify'));
};
render();
let active = 0;
const picker = el("tradeChoice");
jobs.forEach((j, i) => picker.add(new Option(j[1], i)));
function selectExample(i) {
  active = (i + jobs.length) % jobs.length;
  picker.value = String(active);
  Array.from(rail.children).forEach((btn, j) => {
    const distance = Math.abs(j - active);
    btn.style.setProperty('--w', distance === 0 ? 66 : Math.max(1, 15 * Math.pow(.51, distance - 1)));
    btn.setAttribute('aria-pressed', j === active);
    btn.setAttribute('aria-label', (j === active ? 'Try invoice for ' : 'Show ') + jobs[j][1]);
  });
  const [,, desc,,, quantity, rate, label, fee] = jobs[active];
  el('storyCopy').innerHTML = '<b>' + desc + '.</b> ' + quantity + ' × Rs ' + money(rate) + (fee < 1 ? ' plus VAT.' : ' + Rs ' + money(fee) + ' for ' + label.toLowerCase() + '.');
  pop(el('storyCopy'));
}
function use(i, custom) {
  const job = custom || jobs[i],
    slot = catalogue.indexOf(job);
  window.invoruDemo.open(job, slot, sectors[slot], reserve[slot - firstReserveSlot]?.slice(9, 13));
}
let startX = 0,
  swiped = false;
jobs.forEach(([img, category], i) => {
  const btn = document.createElement('button');
  btn.className = 'slice';
  btn.innerHTML = '<img draggable=false loading="lazy" decoding="async" src="' + photo(img) + '" alt=""><span>' + category + '</span>';
  btn.onclick = e => {
    if (swiped && e.detail) return;
    if (i === active) use(i);else selectExample(i);
  };
  rail.append(btn);
});
let dragId = null;
rail.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return;
  dragId = e.pointerId;
  startX = e.clientX;
  swiped = false;
  e.target.closest('.slice')?.setPointerCapture(dragId);
};
rail.onpointercancel = () => {
  dragId = null;
  swiped = false;
};
rail.onpointerup = e => {
  if (e.pointerId !== dragId) return;
  dragId = null;
  const dx = e.clientX - startX;
  swiped = Math.abs(dx) > 10;
  if (Math.abs(dx) > 35) selectExample(active - Math.sign(dx));
};
el('back').onclick = () => selectExample(active - 1);
el('next').onclick = () => selectExample(active + 1);
el('tryIt').onclick = () => use(active);
rail.onkeydown = e => {
  if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault();
    selectExample(active + (e.key === 'ArrowRight' ? 1 : -1));
    rail.children[active].focus({
      preventScroll: true
    });
  }
};
selectExample(0);
const smallScreen = matchMedia('(max-width:700px)');
function whenNear(element, run) {
  if (!('IntersectionObserver' in window)) return run();
  const watcher = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      watcher.disconnect();
      run();
    }
  }, {
    rootMargin: '550px 0px'
  });
  watcher.observe(element);
}
whenNear(el('cases'), () => {
  for (const img of el('cases').querySelectorAll('img[data-photo]')) img.src = img.dataset.photo;
});
const folios = [];
let selectedCase = 0;
function openCase(index) {
  selectedCase = index;
  folios.forEach(({
    toggle,
    panel,
    edit
  }, j) => {
    const on = smallScreen.matches || j === index;
    toggle.disabled = smallScreen.matches;
    toggle.setAttribute('aria-expanded', String(on));
    panel.inert = !on;
    panel.classList.toggle('open', on);
    edit.tabIndex = on ? 0 : -1;
  });
}
const billHeads = ['A bride has already paid a booking deposit', 'A customer paid for the timber upfront', 'A shop gets a wholesale discount', 'The owner added work after the first payment', 'One payment covers taxable and exempt items'];
const billUnits = [
    ['Bridal dressing', 'Travel', 'Deposit received'],
    ['Timber', 'Labour', 'Advance received'],
    ['Packs', 'Per pack', 'Trade discount'],
    ['Work completed', 'Approved extras', 'Payments received'],
    ['Before VAT at 18%', 'Exempt sales', 'Payment received']
  ];
// Keep the entire bill reachable before the following story covers it.
const storySizes = new ResizeObserver(entries => {
  for (const {
    target
  } of entries) target.style.setProperty('--story-height', target.offsetHeight + 'px');
});
const panelSizes = new ResizeObserver(entries => {
  for (const {
    target
  } of entries) target.parentElement.style.setProperty('--panel-height', target.offsetHeight + 'px');
});
situations.forEach(([tag, pic, alt, title, body, labels, initial, formula], i) => {
  const card = document.createElement('article'),
    src = photo(pic);
  card.className = 'folio';
  card.style.setProperty('--order', i);
  card.innerHTML = '<div class=folioHead><button type=button class=folioToggle id="case' + i + '" aria-controls="detail' + i + '" aria-expanded="false"><img decoding="async" data-photo="' + src + '" alt="">' + billHeads[i] + '</button><button class="billLink editTop" type=button>Edit amounts →</button></div>' + '<div role=region aria-labelledby="case' + i + '" id="detail' + i + '" class=folioPanel><div class=inside><img decoding="async" data-photo="' + src + '" alt="' + alt + '">' + '<div class=tradeDesk><div class=figures></div><div class=tradeInputs hidden>' + labels.map((label, j) => '<label>' + label + '<input type=number min=0 step="' + (j === 0 && i === 2 ? '1' : '0.01') + '" ' + (i === 2 && j === 2 ? 'max=100' : '') + ' required value="' + initial[j] + '"></label>').join('') + '</div>' + '<div class=tradeResult><output aria-live=polite></output><button class=resetTrade type=button hidden>Reset</button></div></div><p class=settlement></p><p class=calcHint hidden>' + body + '</p><button type=button class="billLink editPhone">Edit amounts →</button></div></div>';
  const toggle = card.querySelector('.folioToggle'),
    panel = card.querySelector('.folioPanel'),
    desk = card.querySelector('.tradeDesk'),
    edit = card.querySelector('.editTop'),
    phone = card.querySelector('.editPhone');
  toggle.onclick = () => openCase(i);
  folios.push({
    toggle,
    panel,
    edit
  });
  el('cases').append(card);
  const inside = panel.firstElementChild;
  panelSizes.observe(inside);
  storySizes.observe(card, {
    box: "border-box"
  });
  const inputs = Array.from(desk.querySelectorAll('input')),
    out = desk.querySelector('output'),
    stats = desk.querySelector('.figures'),
    fields = desk.querySelector('.tradeInputs'),
    reset = desk.querySelector('.resetTrade'),
    hint = card.querySelector('.calcHint');
  const summary = card.querySelector('.settlement');
  inputs.forEach(e => e.max = e.max || '10000000');
  const valid = () => inputs.every(e => e.validity.valid);
  function refresh() {
    if (!valid()) {
      summary.textContent = '';
      out.textContent = 'Check the amounts above';
      return;
    }
    const values = inputs.map(input => input.valueAsNumber);
    const due = Math.round(formula(...values) * 100) / 100;
    stats.innerHTML = values.map((v, j) => '<span><b>' + (labels[j].includes('(Rs)') ? 'Rs ' : '') + money(v) + (labels[j].includes('(kg)') ? ' kg' : labels[j].includes('(%)') ? '%' : '') + '</b> ' + billUnits[i][j] + '</span>').join('');
    const [a, b, c] = values,
      vat = i === 4 ? Math.round(a * 18) / 100 : 0;
    const total = i === 2 ? a * b : a + b + vat;
    const rs = v => 'Rs ' + money(Math.round(v * 100) / 100);
    const deduction = i === 2 ? total - due : c;
    const action = ['deposit', 'advance', 'discount', 'paid', 'paid'][i];
    summary.innerHTML = (i === 4 ? 'VAT ' + rs(vat) + ' included · ' : '') + rs(total) + (i === 2 ? ' at list price' : ' billed') + ' − ' + rs(deduction) + ' ' + action + ' = <b>' + rs(Math.abs(due)) + (due < 0 ? ' credit' : due === 0 ? ' due' : i === 2 ? ' to collect' : ' left to pay') + '</b>';
    out.textContent = (due < 0 ? 'Overpaid' : due === 0 ? 'Nothing due' : 'Balance due') + ' · Rs ' + money(Math.abs(due));
  }
  function switchEdit() {
    const editing = fields.hidden;
    if (!editing && !valid()) {
      inputs.find(input => !input.validity.valid)?.reportValidity();
      return;
    }
    stats.hidden = editing;
    fields.hidden = reset.hidden = hint.hidden = !editing;
    card.classList.toggle('editing', editing);
    for (const b of [edit, phone]) {
      b.textContent = editing ? 'Done ✓' : 'Edit amounts →';
      b.setAttribute('aria-expanded', String(editing));
    }
    if (editing) {
      inputs[0].focus({
        preventScroll: true
      });
      if (fields.getBoundingClientRect().bottom > innerHeight - 40 || fields.getBoundingClientRect().top < 85) fields.scrollIntoView({
        block: 'center'
      });
    }
  }
  edit.onclick = phone.onclick = switchEdit;
  inputs.forEach(input => input.oninput = refresh);
  reset.onclick = () => {
    inputs.forEach((input, j) => input.value = initial[j]);
    refresh();
  };
  refresh();
  panel.style.setProperty('--panel-height', inside.offsetHeight + 'px');
});
openCase(0);
smallScreen.addEventListener('change', () => {
  openCase(selectedCase);
  if (smallScreen.matches) picker.onchange();
});
const phoneRail = document.querySelector('.phoneCards');
const originalMarks = ['M18 68V46Q28 53 38 46T58 46T82 46V68ZM12 75H88M32 44V32H68V44M50 32V20M50 14Q43 9 50 3Q57 9 50 14', 'M50 10L83 38L50 88L17 38ZM17 38H83M50 10L36 38L50 88L64 38Z', 'M50 45V35C32 26 51 10 59 24Q62 32 50 35M50 45L10 73H90ZM27 73L27 63M73 73V63', 'M12 62H88M18 61C18 20 82 20 82 61M50 29V21M38 75H62M16 70H84', 'M10 34H30L36 24H64L70 34H90V79H10ZM66 55A16 16 0 1 0 34 55A16 16 0 1 0 66 55ZM78 42H79', 'M34 14H66L60 33C103 68 58 85 58 85H42C42 85 -3 68 40 33ZM25 55H75M27 66H73', 'M15 38H68V55Q68 77 42 77Q15 77 15 55ZM68 41H76Q94 51 69 61M10 84H82M34 27Q24 18 34 8M52 27Q42 18 52 8', 'M16 16H84V84H16ZM16 68L40 42L60 65L70 54L84 70M69 33A7 7 0 1 0 55 33A7 7 0 1 0 69 33'];
const m = originalMarks,
  icons = ['M50 50C-1 22 59-15 50 50C78-1 115 59 50 50C101 78 41 115 50 50C22 101-15 41 50 50Z', 'M12 41H88L76 81H24ZM28 41L45 16M72 41L55 16M40 54V68M60 54V68', m[2], m[3], m[4], m[5], m[6], m[3], m[0], m[2], m[1]];
const marks = [m[1], icons[0], m[2], icons[1], m[2], 'M14 52Q45 9 75 44L90 30V70L75 56Q45 89 14 52ZM30 47H31', m[3], m[7], m[5], m[6], icons[1], 'M18 52A32 32 0 1 0 82 52A32 32 0 1 0 18 52M33 52A17 17 0 1 0 67 52A17 17 0 1 0 33 52', m[3], m[3], m[6], m[0], m[4], m[2], m[1]];
marks.push(...reserve.map(row => m[row[14]]));
jobs.forEach(([img, category, desc, name], i) => {
  const card = document.createElement('div');
  card.className = 'mobileCard';
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', i + 1 + ' of ' + jobs.length);
  card.innerHTML = '<button class=visual aria-label="Try ' + category + ' invoice"><img loading="lazy" decoding="async" src="' + photo(img) + '" alt=""><svg aria-hidden=true viewBox="0 0 100 100"><path fill="none" stroke="white" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" d="' + marks[ids.indexOf(img)] + '"/></svg><b>' + name + '</b></button><p>' + desc + '.</p><button class=go aria-haspopup=dialog>Try this invoice</button>';
  card.querySelectorAll('button').forEach(btn => btn.onclick = () => {
    selectExample(i);
    use(i);
  });
  phoneRail.append(card);
});
picker.onchange = () => {
  const i = Number(picker.value);
  selectExample(i);
  if (smallScreen.matches) phoneRail.scrollTo({
    left: phoneRail.children[i].offsetLeft - phoneRail.children[0].offsetLeft,
    behavior: 'instant'
  });
};
phoneRail.addEventListener('scroll', () => {
  if (!smallScreen.matches) return;
  const stride = phoneRail.children[1].offsetLeft - phoneRail.children[0].offsetLeft;
  if (stride) {
    const i = Math.min(jobs.length - 1, Math.max(0, Math.round(phoneRail.scrollLeft / stride)));
    if (i !== active) selectExample(i);
  }
}, {
  passive: true
});
// Native scroll snapping handles touch. Older browsers get static, fully visible cards.
phoneRail.onkeydown = e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  let dir = e.key === 'ArrowRight' ? 1 : -1;
  phoneRail.scrollBy({
    left: dir * (phoneRail.firstElementChild.offsetWidth + 9),
    behavior: reduced.matches ? 'instant' : 'smooth'
  });
};
for (let i = 0; i < 28; i++) {
  let v = document.createElement('em');
  v.style.height = 20 + i * 19 % 41 + i + '%';
  el('columns').append(v);
}
;
(() => {
  const root = el('day'),
    records = [["Sales", "Rs 11,800 billed", "The December sales list shows the full invoice amount, even while part of the bill is unpaid."], ["Payments", "Rs 5,000 received", "On 14 December, Nimal Stores paid by bank transfer. The printer recorded the payment against this invoice."], ["Balance", "Rs 6,800 still due", "Nimal Stores paid Rs 5,000 of the Rs 11,800 bill. They still owe Rs 6,800."], ["VAT report", "Rs 1,800 in VAT", "This invoice contributes Rs 10,000 in taxable sales and Rs 1,800 in output VAT to the December report."]],
    tabs = root.querySelectorAll('.flowTabs button'),
    lines = root.querySelectorAll('.flowLines path'),
    pulse = root.querySelector('.pulse');
  const track = root.closest('#flowTrack');
  let index = -1,
    frame = 0,
    pin = 0,
    distance = 0,
    active = true;
  function selectRecord(i) {
    if (i === index) return;
    index = (i + records.length) % records.length;
    tabs.forEach((button, k) => {
      button.classList.toggle('reached', k <= index);
      button.setAttribute('aria-pressed', k === index);
      lines[k].classList.toggle('current', k === index);
    });
    pulse.setAttribute('d', lines[index].getAttribute('d'));
    root.querySelector('strong').textContent = records[index][1];
    root.querySelector('#flowInfo p').textContent = records[index][2];
  }
  function update() {
    frame = 0;
    if (!distance) return;
    const progress = (pin - track.getBoundingClientRect().top) / distance;
    // Allow a small reversal without repeatedly crossing a record boundary.
    const next = Math.max(0, Math.min(3, Math.floor(progress * 4)));
    const margin = 14 / distance;
    if (progress < index / 4 - margin || progress > (index + 1) / 4 + margin) selectRecord(next);
  }
  function requestUpdate() {
    if (active && distance && !frame) frame = requestAnimationFrame(update);
  }
  let lastWidth = 0,
    lastHeight = 0;
  function measure(force = false) {
    const width = document.documentElement.clientWidth;
    const gauge = document.createElement('div');
    gauge.style.cssText = 'position:absolute;visibility:hidden;height:100svh;pointer-events:none';
    track.append(gauge);
    const height = gauge.offsetHeight || document.documentElement.clientHeight;
    gauge.remove();
    // Mobile browser chrome can resize the viewport during a gesture.
    if (!force && width === lastWidth && (height === lastHeight || matchMedia('(pointer: coarse)').matches && Math.abs(height - lastHeight) < 150)) return;
    lastWidth = width;
    lastHeight = height;
    pin = document.querySelector('.glass').offsetHeight;
    for (const h of [610, 780, 1020]) track.classList.toggle('short' + h, height <= h);
    track.style.setProperty('--line-height', (height <= 680 ? 48 : Math.max(54, Math.min(140, height * .22 - 96))) + 'px');
    track.style.setProperty('--travel', Math.round(Math.min(1320, Math.max(660, height * 1.28))) + 'px');
    track.style.setProperty('--pin', pin + 'px');

    // Reserve space for the longest copy before enabling sticky positioning.
    const paragraph = root.querySelector('#flowInfo p');
    const probe = paragraph.cloneNode(false);
    probe.style.cssText = 'position:absolute;visibility:hidden;width:100%;left:0;top:0';
    paragraph.after(probe);
    let linesHeight = 0;
    for (const record of records) {
      probe.textContent = record[2];
      linesHeight = Math.max(linesHeight, probe.offsetHeight);
    }
    probe.remove();
    paragraph.style.minHeight = linesHeight + 'px';
    track.classList.remove('tracking');
    const enabled = !reduced.matches && root.offsetHeight + 45 <= height - pin;
    track.classList.toggle('tracking', enabled);
    distance = enabled ? parseFloat(track.style.getPropertyValue('--travel')) : 0;
    track.style.setProperty('--screen', height - pin + 'px');
    if (distance) update();
  }
  function choose(i) {
    i = (i + 4) % 4;
    if (distance) {
      const y = track.getBoundingClientRect().top - pin + distance * (i + .5) / 4;
      window.scrollBy({
        top: y,
        behavior: 'instant'
      });
    }
    selectRecord(i);
  }
  tabs.forEach((btn, i) => btn.onclick = () => choose(i));
  root.querySelectorAll('.flowArrows button').forEach((btn, i) => btn.onclick = () => choose(index + (i ? 1 : -1)));
  selectRecord(0);
  measure();
  window.addEventListener('resize', () => measure());
  reduced.addEventListener('change', () => measure(true));
  document.fonts.ready.then(() => measure(true));
  window.addEventListener('scroll', requestUpdate, {
    passive: true
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => {
    active = e.isIntersecting;
    root.classList.toggle('asleep', !active);
    if (active) requestUpdate();
  }).observe(track);
})();
function tool(title, body) {
  set('toolTitle', title);
  el('toolBody').innerHTML = body;
  el('tool').showModal();
  el('tool').scrollTop = 0;
}
function calculate() {
  tool('Check the cash drawer', '<label class=row>Expected cash<input type=number min=0 step=.01 id=first value=48250></label><label class=row>Counted cash<input type=number min=0 step=.01 id=second value=48250></label><output aria-live=polite id=result></output><small>Sample amounts in Sri Lankan rupees</small>');
  function update() {
    const a = el('first').valueAsNumber,
      b = el('second').valueAsNumber,
      d = Math.round((b - a) * 100) / 100;
    set('result', !Number.isFinite(d) || a < 0 || b < 0 ? 'Enter two valid amounts' : (d < 0 ? 'Short' : d > 0 ? 'Over' : 'Matches') + ' · Rs ' + money(Math.abs(d)));
  }
  el('first').oninput = el('second').oninput = update;
  update();
}
function costing() {
  // Purchase price, purchased quantity and amount used share a row's unit.
  const templates = [
    ['Homemade food', 'Maasi sambal', 'jar', [['Maldive fish', 4000, 1000, 500, 'g'],
    ['Onions', 300, 1000, 2000, 'g'],
    ['Chilli flakes', 1800, 1000, 250, 'g'],
    ['Lime, salt and oil', 350, 1, 1, 'lot'],
    ['Jars and labels', 60, 1, 20, 'pc']],
    [3, 500, 400, 0, 30000, 20, 21, 1, 500, 20]],
    ['Home bakery', 'Butter cake', 'cake', [['Butter', 1300, 250, 500, 'g'],
    ['Flour and sugar', 600, 1, 1, 'lot'],
    ['Eggs', 50, 1, 12, 'pc'],
    ['Boxes', 150, 1, 2, 'pc']],
    [3, 500, 300, 0, 10000, 20, 2, 0, 4500, 20]],
    ['Tailoring', 'Cotton blouse', 'blouse', [['Cotton fabric', 900, 1, 3, 'm'],
    ['Buttons', 25, 1, 12, 'pc'],
    ['Thread', 150, 1, 1, 'lot']],
    [5, 600, 100, 250, 12000, 24, 2, 0, 4500, 25]],
    ['Handmade pottery', 'Glazed mug', 'mug', [['Clay', 300, 1, 5, 'kg'],
    ['Glaze', 1200, 1, .5, 'L'],
    ['Boxes', 60, 1, 10, 'pc']],
    [5, 500, 900, 300, 9000, 15, 12, 2, 950, 25]],
    ['Retail', 'Tea packet', 'packet', [['Tea packets', 12000, 50, 50, 'pc'],
    ['Carry bags', 10, 1, 50, 'pc']],
    [1, 400, 0, 300, 20000, 40, 50, 0, 350, 20]],
    ['Photography', 'Studio session', 'session', [['Prints', 80, 1, 5, 'pc'],
    ['Studio hire', 2000, 1, 1, 'lot']],
    [4, 1500, 300, 1200, 24000, 12, 1, 0, 15000, 30]]
  ];
  const fmt = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const rs = x => 'Rs ' + fmt.format(x),
    round = x => Math.round((x + 1e-9) * 100) / 100;
  tool('How much should you charge?', `<div id="costing"><label>Example<select id="industry">${templates.map(([name], i) => '<option value="' + i + '">' + name + '</option>').join('')}</select></label><div id="workbench"></div></div>`);
  const root = el('workbench');
  function load() {
    const index = +el('industry').value,
      [label, item, unit, rows, defaults] = templates[index];
    const service = index === 5;
    const field = (id, title, value, step = '.01', min = 0, max = 9999999) => `<label>${title}<input type="number" id="${id}" min="${min}" max="${max}" step="${step}" required inputmode="${step === '1' ? 'numeric' : 'decimal'}" value="${value}"></label>`;
    const names = ['Hours worked', 'Pay per hour', 'Energy', 'Transport', 'Monthly overheads', service ? 'Jobs per month' : 'Batches per month', service ? 'Sessions booked' : index === 4 ? 'Stock received' : 'Units made', service ? 'Cancelled' : 'Units lost', 'Selling price per ' + unit, 'Target margin (%)'];
    const entry = i => field('cv' + i, names[i], defaults[i], i >= 5 && i <= 7 ? '1' : '.01', i === 5 || i === 6 ? 1 : 0, i === 9 ? 99 : i >= 5 && i <= 7 ? 9999 : 9999999);
    root.innerHTML = `<p>Sample figures in rupees, before VAT. Change them to match your ${service ? 'booking' : 'batch'}.</p>
 <div class="cwGrid"><div>
 <details open><summary>${index < 2 ? 'Ingredients and packaging' : service ? 'Direct expenses' : 'Materials and supplies'} <b id="matSum"></b></summary>
 <p>Enter the price you paid and how much you used. Use the same unit for both quantities.</p>
 <div id="materialRows"></div><button class="go" id="addMat">+ Add a cost</button></details>
 <details><summary>Time and overheads <b id="otherSum"></b></summary><p>Enter costs for this order. Split monthly costs across similar ${service ? 'jobs' : 'batches'}. Count each expense once.</p><div class="cwFields">${[0, 1, 2, 3, 4, 5].map(entry).join('')}</div></details>
 <details open><summary>${service ? 'Bookings' : 'Quantity'} and losses</summary><div class="cwFields">${entry(6) + entry(7)}</div></details>
 </div><div>
 <div class="cwFields">${entry(8) + entry(9)}</div>
 <input id="slidePrice" type="range" aria-label="Adjust selling price" min="0" step="1" max="${defaults[8] * 2}" value="${defaults[8]}">
 <h4>What if…</h4>
 ${[['Costs rise', 10, '%'], [index === 5 ? 'Client discount' : 'Retailer discount', 15, '%'], [service ? 'Unbilled sessions' : 'Unsold units', Math.min(3, Math.max(1, defaults[6] - defaults[7] - 1)), ''], [service ? 'I cover travel' : 'I cover delivery', 350, 'Rs']].map(([title, value, suffix], i) => `<div class="cwScenario"><label><input type="checkbox" id="apply${i}">${title}</label>${field('change' + i, suffix, value, i === 2 ? '1' : '.01', 0, [999, 100, 9999, 9999999][i])}</div>`).join('')}
 <p>Cost increases apply to the itemised list. Extra delivery or travel is added once. Unsold stock earns nothing in this estimate and keeps its share of costs.</p>
 <div id="costSummary" aria-live="polite"></div>
 <div id="costBar" aria-hidden="true"><i></i><i></i><i></i></div><div id="legend"></div>
 <div id="costOut"></div><button id="targetPrice" class="go">Use target price</button>
 <button id="quote" class="btn">Try this price in an invoice →</button>
 <button id="costReset" class="go">Reset example</button>
 </div></div>`;
    const list = el('materialRows');
    let seq = 0;
    function add([name, price, bought, used, measure]) {
      const r = document.createElement('div'),
        key = 'mat' + seq++;
      r.className = 'cwMaterial';
      r.innerHTML = `<div><input aria-label="Cost name" placeholder="Cost name"><select aria-label="Quantity unit">${['g', 'kg', 'ml', 'L', 'm', 'pc', 'lot', 'hr'].map(u => '<option>' + u + '</option>').join('')}</select><b></b><button aria-label="Remove cost">×</button></div><div class="cwFields">${field(key + 'p', 'Price paid', price) + field(key + 'b', 'Bought', bought, '.001', .001) + field(key + 'u', 'Used', used, '.001')}</div>`;
      r.querySelector('input').value = name;
      r.querySelector('select').value = measure;
      r.querySelector('button').onclick = () => {
        r.remove();
        update();
      };
      list.append(r);
      return r;
    }
    rows.forEach(add);
    el('addMat').onclick = () => {
      add(['', 0, 1, 1, 'pc']).querySelector('input').focus();
      update();
    };
    if (innerWidth < 791) root.querySelector('details').open = false;
    const slide = el('slidePrice'),
      price = el('cv8'),
      quote = el('quote'),
      target = el('targetPrice');
    const value = id => el(id).valueAsNumber;
    function update() {
      const changes = [0, 1, 2, 3].map(i => {
        const input = el('change' + i);
        input.disabled = !el('apply' + i).checked;
        return input.disabled ? 0 : input.valueAsNumber;
      });
      const [rise, discount, unsold, delivery] = changes;
      let materials = 0;
      for (const r of list.children) {
        const inputs = [...r.querySelectorAll('input[type=number]')];
        const [p, b, u] = inputs.map(x => x.valueAsNumber);
        const cost = inputs.every(x => x.validity.valid) ? round(p * u / b) : NaN;
        r.querySelector('b').textContent = Number.isFinite(cost) ? rs(cost) : '—';
        materials += cost;
      }
      const [hours, wage, power, travel, month, runs, made, lost, sell, margin] = defaults.map((_, i) => value('cv' + i));
      const overhead = round(month / runs),
        other = round(hours * wage + power + travel + overhead);
      set('matSum', Number.isFinite(materials) ? rs(materials) : '—');
      set('otherSum', Number.isFinite(other) ? rs(other) : '—');
      const units = made - lost,
        sold = units - unsold;
      const invalid = root.querySelector('input:invalid');
      if (invalid?.closest('details')) invalid.closest('details').open = true;
      quote.disabled = target.disabled = true;
      quote.textContent = 'Check your figures';
      if (invalid || units <= 0 || sold < 0) {
        set('costSummary', invalid ? 'Check ' + (invalid.closest('label')?.textContent.trim() || 'the highlighted amount') + '.' : units <= 0 ? 'Leave at least one usable unit.' : 'Unsold units exceed the available quantity.');
        for (const id of ['costOut', 'legend']) set(id, '');
        el('costBar').hidden = true;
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
      const needed = sold ? Math.ceil(total * 100 / sold - 1e-7) / 100 : null;
      const suggested = sold && discount < 100 ? Math.ceil(total / sold / (1 - margin / 100) / (1 - discount / 100) - 1e-8) : null;
      const pct = x => x.toFixed(1) + '%';
      set('costSummary', (profit < 0 ? 'Estimated loss' : profit > 0 ? 'Estimated profit' : 'Break-even') + ' · ' + rs(Math.abs(profit)) + (delta ? ' (' + rs(Math.abs(delta)) + (delta > 0 ? ' more' : ' less') + ' than the original estimate)' : ''));
      const bar = el('costBar');
      bar.hidden = false;
      const parts = [direct, other + delivery, Math.max(0, profit)];
      [...bar.children].forEach((node, i) => node.style.width = 100 * parts[i] / (Math.max(total, sales) || 1) + '%');
      set('legend', 'Itemised costs ' + rs(direct) + ' · Other costs ' + rs(other + delivery) + (profit > 0 ? ' · Profit ' + rs(profit) : ''));
      el('costOut').innerHTML = [['Total cost', rs(total)], ['Cost per usable ' + unit, rs(total / units)], ['Sold at ' + rs(net), sold + ' of ' + units], ['Revenue', rs(sales)], ['Profit per sold ' + unit, sold ? rs(profit / sold) : '—'], ['Profit margin', sales ? pct(profit * 100 / sales) : '—'], ['Markup on cost', total ? pct(profit * 100 / total) : '—'], ['Break-even per sale', sold ? rs(needed) : '—'], ['List price for ' + margin + '% margin', suggested === null ? '—' : rs(suggested)]].map(([k, v]) => '<div class="row"><span>' + k + '</span><b>' + v + '</b></div>').join('');
      target.disabled = !suggested || suggested > 9999999;
      target.onclick = () => {
        price.value = suggested;
        update();
      };
      quote.disabled = !sold || !net;
      quote.textContent = quote.disabled ? 'Enter a positive sale to try an invoice' : 'Try ' + sold + ' × ' + rs(net) + ' in an invoice →';
      quote.onclick = () => {
        el('tool').close();
        use(0, ['cost-' + index, label, item, 'Sample · ' + label, item, sold, net, '', 0]);
      };
    }
    root.oninput = e => {
      if (e.target === slide) price.value = slide.value;
      update();
    };
    el('costReset').onclick = load;
    update();
  }
  el('industry').onchange = load;
  load();
}
el('calc').onclick = costing;
document.querySelectorAll('.tile').forEach(t => t.onclick = () => {
  switch (t.dataset.action) {
    case 'tax':
      el('sample').click();
      break;
    case 'close':
      calculate();
      break;
    case 'share':
      tool('WhatsApp message preview', '<p id=notePreview></p><button class=btn id=copyMsg>Copy message</button>');
      set('notePreview', el('miniText').textContent + ' — ' + featured[3]);
      el('copyMsg').onclick = async () => {
        try {
          await navigator.clipboard.writeText(el('notePreview').textContent);
          set('copyMsg', 'Copied');
        } catch {
          window.prompt('Copy this message', el('notePreview').textContent);
        }
      };
      break;
    case 'report':
      tool('November · Sample sales', '<p>Four weekly totals in Sri Lankan rupees.</p>' + [18750, 21000, 19400, 25100].map((v, i) => '<div class="row lineitem">Week ' + (i + 1) + '<b>' + money(v) + '</b></div>').join('') + '<p>Total · Rs 84,250</p><a class=go download="Invoru-November.csv" href="data:text/csv,Week%2CLKR%0A1%2C18750%0A2%2C21000%0A3%2C19400%0A4%2C25100%0ATotal%2C84250">Download CSV</a>');
      break;
    default:
      el('product').scrollIntoView({
        block: 'center'
      });
      el(t.dataset.action === 'bill' ? 'plus' : 'pay').focus({
        preventScroll: true
      });
      pop(document.querySelector('.bill'));
  }
});
const menu = document.querySelector('.menu'),
  links = document.querySelector('.links');
menu.onclick = () => {
  const on = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', on);
  menu.textContent = on ? '×' : '☰';
};
links.onclick = () => {
  if (links.classList.contains('open')) menu.click();
};
el('sample').onclick = () => el('taxExample').showModal();

// A narrow, same-page preview for reviewing the responsive design on desktop.
if (isPhonePreview) {
  const frame = document.createElement('iframe');
  frame.title = 'Invoru phone layout';
  frame.src = location.pathname + '?build=studio45' + location.hash;
  frame.style.cssText = 'width:' + (Number(new URLSearchParams(location.search).get('phone')) || 390) + 'px;max-width:100%;height:100dvh;border:0;background:white;display:block;margin:auto';
  if (['?phone=366', '?phone=368'].includes(location.search)) frame.style.height = '736px';
  document.body.replaceChildren(frame);
  document.body.style.background = '#e8edf5';
}
