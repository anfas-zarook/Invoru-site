// Run from repository root with Node 18+. No install or network needed.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const read = path => fs.readFileSync(path, 'utf8');
const exists = path => assert(fs.existsSync(path), 'Missing ' + path);
for (const page of ['index', 'studio']) {
  const html = read(page + '.html');
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(scripts.slice(-3), ['invoice-demo.js', 'cities.js', page + '.js']);
  new vm.Script(scripts.map(read).join('\n'));
  for (const css of [page + '.css','cities.css','sample.css']) {
    assert(html.includes('href="'+css+'"'));
    let depth = 0;
    for (const ch of read(css)) {
      if (ch === '{') depth++;
      if (ch === '}') assert(--depth >= 0, css);
    }
    assert.equal(depth, 0, css);
  }
}
const demo = read('invoice-demo.js');
const cities = read('cities.js');
const studio = read('studio.js');
function between(source, start, end) {
  const i = source.indexOf(start), j = source.indexOf(end,i);
  assert(i >= 0 && j > i, start);
  return source.slice(i,j);
}
// Exercise pure calculations without opening the invoice dialog.
const calc = new vm.Script(between(demo,'const gross =','const btn =')+'calc()');
const row = {q:2,p:1500,d:0,unit:'%',tax:'18%'};
const bill = (rows,discount=0,tax=false) => calc.runInNewContext({state:{rows,discount,tax}});
assert.equal(bill([row]).total,300000);
assert.equal(bill([row],10,true).total,318600);
assert.equal(bill([{...row,d:100,unit:'Rs'}]).off,10000);
assert.equal(bill([{...row,tax:'Exempt'}],0,true).vat,0);
assert.equal(bill(Array(3).fill({...row,q:1,p:0.01}),50).off,2);
const places = vm.runInNewContext(between(cities,'const places = ','],')+']; places');
const orders = vm.runInNewContext(between(demo,'const orders = ','];')+']; orders');
assert.equal(places.length,15);
assert.equal(orders.length,places.length);
exists('wash.png');
const fallback = new vm.Script(between(cities,'const slugFor =','const requestedCity')+between(cities,'const artURL =','img.decoding')+'artURL');
places.forEach((city,n)=>{
  const slug = city.toLowerCase().replaceAll(' ','-');
  exists(fallback.runInNewContext({city,n}));
  exists('footers/'+slug+'-sale.webp');
  if(n>=2) exists('footers/'+slug+'-small.webp');
});
const deck = new vm.Script(between(studio,'const situations =','const money =')+
  '({cards:draw.map(imageKey),reserved:[...reservedImages],all:ids.map(photo),unique:slots.size})');
let memory = '{broken';
const localStorage = {getItem:()=>memory,setItem:(_,value)=>{memory=value}};
const document = {baseURI:'https://example.org/',addEventListener(){}};
let previous = [];
for(let i=0;i<100;i++){
  const {cards,reserved,all,unique} = deck.runInNewContext({URL,localStorage,document,isPhonePreview:false});
  assert.equal(unique,all.length);
  assert.equal(cards.length,6);
  assert.equal(new Set(cards).size,6);
  assert(!cards.some(path=>reserved.includes(path)||previous.includes(path)));
  previous = cards;
  if(!i) for(const path of [...all,...reserved.map(x=>x.slice(1))]) if(/^photos\//.test(path))exists(path);
}
console.log('Both entry points, invoice arithmetic, 15 cities and 100 photo draws passed.');
