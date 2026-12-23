/* ===== Settings and resources ===== */

const W = 20,
  H = 13,
  $ = (s) => document.querySelector(s),
  KEY = 'humble_v1';

const RI = {
  sticks: '🥢',
  wheat: '🌾',
  bread: '🍞',
  stone: '🪨',
  planks: '🪵',
  coins: '🪙',
  gold: '🥇',
  science: '🔬',
};

const ERAS = [
  { n: 'Stone Age' },
  { n: 'Village', c: { sticks: 60, bread: 12 } },
  { n: 'Town', c: { planks: 25, stone: 25, coins: 15 } },
  { n: 'City', c: { planks: 80, stone: 80, coins: 120, gold: 5 } },
  { n: 'Metropolis', c: { planks: 200, stone: 200, coins: 400, gold: 30 } },
  { n: 'Space Age', c: { planks: 500, stone: 500, coins: 1500, gold: 120, science: 80 } },
];

/* ===== Buildings, jobs and notes ===== */

const BD = {
  campfire: {
    n: 'Campfire',
    i: '🔥',
    e: 0,
    c: { sticks: 6 },
    in: { wheat: 0.3 },
    out: { bread: 0.3 },
    d: 'wheat→bread',
    f: 1,
    job: 'Cook',
  },
  farm: {
    n: 'Wheat Farm',
    i: '🚜',
    e: 0,
    c: { sticks: 10 },
    out: { wheat: 0.4 },
    job: 'Farmer',
  },
  camp: {
    n: 'Gatherer Hut',
    i: '🛖',
    e: 0,
    c: { sticks: 12, bread: 2 },
    out: { sticks: 0.5 },
    job: 'Forager',
  },
  house: { n: 'House', i: '🏠', e: 0, c: { sticks: 25, bread: 5 }, pop: 3 },
  quarry: {
    n: 'Quarry',
    i: '⛏️',
    e: 1,
    c: { sticks: 20, bread: 5 },
    out: { stone: 0.3 },
    job: 'Miner',
  },
  sawmill: {
    n: 'Sawmill',
    i: '🪚',
    e: 1,
    c: { sticks: 30, stone: 5 },
    in: { sticks: 0.4 },
    out: { planks: 0.25 },
    job: 'Sawyer',
  },
  well: { n: 'Well', i: '🚰', e: 1, c: { stone: 10 }, hp: 3 },
  market: {
    n: 'Market',
    i: '🏪',
    e: 2,
    c: { planks: 15, stone: 10 },
    out: { coins: 0.5 },
    job: 'Merchant',
  },
  bakery: {
    n: 'Bakery',
    i: '🥖',
    e: 2,
    c: { planks: 10, stone: 8 },
    in: { wheat: 0.5 },
    out: { bread: 1 },
    job: 'Baker',
  },
  school: {
    n: 'School',
    i: '🏫',
    e: 2,
    c: { planks: 20, stone: 20, coins: 10 },
    bonus: 0.1,
    d: '+10% output',
    job: 'Teacher',
    out: { science: 0.08 },
  },
  park: { n: 'Park', i: '⛲', e: 2, c: { planks: 10, stone: 5 }, hp: 4 },
  hospital: {
    n: 'Hospital',
    i: '🏥',
    e: 3,
    c: { planks: 40, stone: 40, coins: 60, gold: 3 },
    hp: 20,
    pop: 5,
    job: 'Doctor',
    sl: 2,
  },
  apartment: {
    n: 'Apartments',
    i: '🏢',
    e: 3,
    c: { planks: 30, stone: 30, coins: 40 },
    pop: 12,
  },
  tower: {
    n: 'Skyscraper',
    i: '🏙️',
    e: 3,
    c: { planks: 60, stone: 60, coins: 150, gold: 8 },
    pop: 30,
    out: { coins: 2 },
    job: 'Banker',
  },
  goldmine: {
    n: 'Gold Mine',
    i: '💰',
    e: 2,
    c: { planks: 20, stone: 30, coins: 20 },
    out: { gold: 0.06 },
    job: 'Miner',
  },
  port: {
    n: 'Trade Port',
    i: '🚢',
    e: 3,
    c: { planks: 50, stone: 40, coins: 80, gold: 5 },
    job: 'Trader',
    d: 'unlocks trade',
  },
  windmill: {
    n: 'Windmill',
    i: '🌬️',
    e: 1,
    c: { sticks: 30, stone: 6 },
    out: { wheat: 0.7 },
    job: 'Miller',
  },
  tavern: {
    n: 'Tavern',
    i: '🍺',
    e: 1,
    c: { sticks: 30, bread: 8, stone: 4 },
    out: { coins: 0.35 },
    job: 'Barkeep',
  },
  library: {
    n: 'Library',
    i: '📚',
    e: 2,
    c: { planks: 25, stone: 15, coins: 15 },
    out: { science: 0.12 },
    job: 'Librarian',
  },
  factory: {
    n: 'Factory',
    i: '🏭',
    e: 4,
    c: { planks: 120, stone: 120, coins: 200, gold: 10 },
    in: { stone: 0.5 },
    out: { planks: 1.5 },
    job: 'Engineer',
  },
  powerplant: {
    n: 'Power Plant',
    i: '⚡',
    e: 4,
    c: { planks: 100, stone: 100, coins: 250, gold: 15 },
    bonus: 0.2,
    job: 'Technician',
    d: '+20% output',
  },
  bank: {
    n: 'Bank',
    i: '🏦',
    e: 4,
    c: { planks: 80, stone: 80, coins: 300, gold: 10 },
    out: { coins: 3, gold: 0.15 },
    job: 'Banker',
  },
  university: {
    n: 'University',
    i: '🎓',
    e: 4,
    c: { planks: 100, stone: 100, coins: 250, gold: 12 },
    out: { science: 0.5 },
    job: 'Professor',
    sl: 2,
  },
  stadium: {
    n: 'Stadium',
    i: '🏟️',
    e: 4,
    c: { planks: 150, stone: 150, coins: 300, gold: 10 },
    hp: 12,
    out: { coins: 2 },
  },
  lab: {
    n: 'Research Lab',
    i: '🧪',
    e: 5,
    c: { planks: 200, stone: 200, coins: 600, gold: 40 },
    out: { science: 1.5 },
    job: 'Scientist',
    sl: 2,
  },
  arcology: {
    n: 'Arcology',
    i: '🌆',
    e: 5,
    c: { planks: 300, stone: 300, coins: 800, gold: 50 },
    pop: 80,
    hp: 10,
  },
  spaceport: {
    n: 'Space Port',
    i: '🚀',
    e: 5,
    c: { planks: 400, stone: 400, coins: 2000, gold: 100, science: 100 },
    out: { gold: 1.5, coins: 8 },
    job: 'Astronaut',
    d: 'launch your civilization',
  },
};

const KI = { grass: '', tree: '🌲', wheat: '🌾', rock: '🪨', water: '', stump: '🌱' };

const JE = {
  Cook: '🧑‍🍳',
  Baker: '🧑‍🍳',
  Farmer: '🧑‍🌾',
  Forager: '🧑‍🦰',
  Miner: '👷',
  Sawyer: '🧑‍🏭',
  Merchant: '🧑‍💼',
  Teacher: '🧑‍🏫',
  Doctor: '🧑‍⚕️',
  Banker: '🤵',
  Trader: '🧑‍✈️',
  Miller: '🧑‍🌾',
  Barkeep: '🧔',
  Librarian: '🤓',
  Engineer: '👷',
  Technician: '🧑‍🔧',
  Professor: '🧑‍🏫',
  Scientist: '🧑‍🔬',
  Astronaut: '🧑‍🚀',
};

const NOTE = {
  campfire: 'Cooks wheat into bread so your people can eat.',
  house: 'Homes let your population grow, as long as there is bread.',
  well: 'Clean water improves health.',
  school: 'Teachers boost everything you produce.',
  goldmine: 'Digs up gold for trade and late-game buildings.',
  port: 'Opens trade with other civilizations. Staff it with Traders for better prices.',
  hospital: 'Doctors keep people healthy, which speeds up growth.',
  park: 'A pleasant place that improves health.',
  tower: 'Houses lots of people and earns coins.',
};

/* ===== Research, trade and goals data ===== */

const CIV = [
  { n: 'Marisol Isles', i: '🏝️', buy: 'bread', sell: 'planks' },
  { n: 'Karak Hold', i: '🏔️', buy: 'planks', sell: 'stone' },
  { n: 'Sunreach', i: '🏜️', buy: 'stone', sell: 'wheat' },
];

const BV = {
  sticks: 0.1,
  wheat: 0.15,
  bread: 0.3,
  stone: 0.25,
  planks: 0.35,
  coins: 0.05,
};

const TI = {
  gather: [
    '✋ Gather',
    'Tap trees, wheat and (from Village) rocks to collect resources. They regrow after a while.',
  ],
  up: [
    '⬆ Upgrade',
    'Tap a building to upgrade it up to level 3. Each level adds +50% output, housing and job slots.',
  ],
  bulldoze: [
    '🧨 Clear',
    'Clear trees and rocks, or demolish a building for a 50% refund.',
  ],
  trade: ['🚢 Trade', 'Open or close the trading panel.'],
  research: ['🔬 Research', 'Spend science on permanent bonuses.'],
};

const STEPS = [
  {
    u: 1,
    t: 'Tap the trees 🌲 to collect 🥢 sticks. You need 6.',
    c: () => S.res.sticks >= 6 || hasB('campfire'),
  },
  {
    u: 1,
    t: 'Pick Campfire 🔥 in the bottom menu, then tap a grass tile to light it.',
    c: () => hasB('campfire'),
  },
  {
    u: 1,
    t: 'Tap wild wheat 🌾 to gather it. The campfire cooks it into bread 🍞 (wait for 2).',
    c: () => S.res.bread >= 2,
  },
  {
    u: 1,
    t: 'Build a House 🏠 so people can move in. They eat bread, so keep it coming.',
    c: () => hasB('house'),
  },
  {
    u: 1,
    t: 'Build a Wheat Farm 🚜 and a Gatherer Hut 🛖 so food and sticks arrive on their own.',
    c: () => hasB('farm') && hasB('camp'),
  },
  {
    u: 1,
    t: 'When someone moves in, hover a workplace and press ＋ Assign person. Staffed buildings work faster.',
    c: () => S.people.some((p) => p.w != null),
  },
  {
    u: 1,
    t: 'Hover a building and press ⬆ Upgrade to make it stronger.',
    c: () => S.tiles.some((t) => t.l > 1),
  },
  {
    u: 1,
    t: 'Save up and press the Advance button to reach the Village era. It unlocks stone and more.',
    c: () => S.era >= 1,
  },
  {
    u: 1,
    t: 'Build a Quarry ⛏️ and a Sawmill 🪚, then advance to the Town era.',
    c: () => S.era >= 2,
  },
  {
    u: 1,
    t: 'Build a School 🏫 or Library 📚, then open Research and buy a technology.',
    c: () => nT() >= 1,
  },
  { t: 'Reach 20 people.', c: () => S.pop >= 20, r: { coins: 40, planks: 20 } },
  {
    t: 'Build a Gold Mine 💰 and collect 5 🥇.',
    c: () => hasB('goldmine') && S.res.gold >= 5,
    r: { coins: 60 },
  },
  { t: 'Reach the City era.', c: () => S.era >= 3, r: { gold: 10, coins: 100 } },
  { t: 'Build a Hospital 🏥.', c: () => hasB('hospital'), r: { coins: 150 } },
  { t: 'Build a Trade Port 🚢.', c: () => hasB('port'), r: { gold: 10 } },
  {
    t: 'Reach 80 people.',
    c: () => S.pop >= 80,
    r: { gold: 15, planks: 100, stone: 100 },
  },
  { t: 'Research 5 technologies.', c: () => nT() >= 5, r: { science: 30, gold: 10 } },
  { t: 'Reach the Metropolis era.', c: () => S.era >= 4, r: { gold: 25, coins: 300 } },
  { t: 'Reach 200 people.', c: () => S.pop >= 200, r: { gold: 30, coins: 500 } },
  { t: 'Reach the Space Age.', c: () => S.era >= 5, r: { gold: 50, coins: 800 } },
  {
    t: 'Build a Space Port 🚀 and launch your civilization.',
    c: () => hasB('spaceport'),
    r: { gold: 100 },
  },
];

const TUTN = STEPS.filter((x) => x.u).length;

const TECH = [
  {
    id: 'farming',
    n: 'Crop Rotation',
    i: '🌾',
    e: 2,
    c: { science: 6 },
    d: '+25% wheat',
  },
  {
    id: 'masonry',
    n: 'Masonry',
    i: '🧱',
    e: 2,
    c: { science: 8 },
    d: '+25% stone and planks',
  },
  {
    id: 'education',
    n: 'Literacy',
    i: '📖',
    e: 2,
    c: { science: 15 },
    d: '+25% science',
  },
  { id: 'medicine', n: 'Medicine', i: '💊', e: 2, c: { science: 20 }, d: '+15 health' },
  { id: 'banking', n: 'Banking', i: '💱', e: 2, c: { science: 25 }, d: '+25% coins' },
  {
    id: 'trade',
    n: 'Trade Routes',
    i: '🧭',
    e: 3,
    c: { science: 40 },
    d: '+15% trade prices',
  },
  {
    id: 'urban',
    n: 'Urban Planning',
    i: '🏙️',
    e: 3,
    c: { science: 50 },
    d: '+20% housing',
  },
  {
    id: 'industry',
    n: 'Industrialization',
    i: '⚙️',
    e: 4,
    c: { science: 90 },
    d: '+20% all production',
  },
];

/* ===== Game state and saving ===== */

let S,
  tool = 'gather',
  els = [],
  won = false,
  showTrade = false,
  lastTrade = '',
  showTech = false,
  lastTech = '',
  lastGoal = '',
  lastTools = '',
  lastPal = '',
  pe = [];

function rng(a) {
  return () => (a = (a * 1664525 + 1013904223) >>> 0) / 4294967296;
}

function fresh() {
  const r = rng(7 + Math.floor(Math.random() * 999)),
    t = [];
  for (let i = 0; i < W * H; i++) {
    const x = i % W,
      y = (i / W) | 0,
      v = r();
    let k = 'grass';
    if (v < 0.17) k = 'tree';
    else if (v < 0.25) k = 'wheat';
    else if (v < 0.29) k = 'rock';
    t.push({ k, o: k, b: null, l: 1, r: 0 });
  }
  for (let p = 0; p < 3; p++) {
    const cx = (r() * W) | 0,
      cy = (r() * H) | 0,
      rad = 1 + r() * 1.6;
    for (let i = 0; i < W * H; i++) {
      const x = i % W,
        y = (i / W) | 0;
      if (Math.hypot(x - cx, y - cy) < rad) {
        t[i].k = t[i].o = 'water';
      }
    }
  }
  for (let i = 0; i < W * H; i++) {
    const x = i % W,
      y = (i / W) | 0;
    if (Math.abs(x - W / 2) < 3 && Math.abs(y - H / 2) < 2) {
      t[i].k = t[i].o = r() < 0.12 ? 'tree' : 'grass';
    }
  }
  return {
    res: {
      sticks: 0,
      wheat: 0,
      bread: 0,
      stone: 0,
      planks: 0,
      coins: 0,
      gold: 0,
      science: 0,
    },
    era: 0,
    pop: 0,
    people: [],
    pf: [1, 1, 1],
    tech: {},
    step: 0,
    tiles: t,
  };
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.tiles && s.tiles.length === W * H) return s;
  } catch (e) {}
  return fresh();
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}

S = load();

S.res.gold = S.res.gold || 0;

S.people = S.people || [];

S.pf = S.pf || [1, 1, 1];

S.res.science = S.res.science || 0;

S.tech = S.tech || {};

S.step = S.step || 0;

/* ===== Shared helpers ===== */

const msg = (t) => {
  $('#msg').textContent = t;
};

const can = (c) => Object.keys(c).every((k) => S.res[k] >= c[k]);

const pay = (c) => Object.keys(c).forEach((k) => (S.res[k] -= c[k]));

const fmt = (c) =>
  Object.keys(c)
    .map((k) => c[k] + RI[k])
    .join(' ');

const hasPort = () => S.tiles.some((t) => t.b === 'port');

const T = (k) => (S.tech && S.tech[k] ? 1 : 0);

const row = (a, b) => `<div class="r"><span>${a}</span><b>${b}</b></div>`;

const rates = (o) =>
  Object.keys(o)
    .map((k) => o[k] + RI[k] + '/s')
    .join(' ');

const upCost = (t) => {
  const c = {},
    b = BD[t.b].c;
  Object.keys(b).forEach((k) => (c[k] = Math.ceil(b[k] * t.l * 1.2)));
  return c;
};

const hasB = (k) => S.tiles.some((t) => t.b === k),
  nT = () => Object.keys(S.tech).length;

/* ===== Map ===== */

function draw(i) {
  const t = S.tiles[i],
    e = els[i],
    b = t.b ? BD[t.b] : null;
  e.className =
    't' +
    (b ? ' b' : '') +
    (t.k === 'water' ? ' water' : '') +
    (t.k === 'stump' ? ' stump' : '') +
    (b && b.f ? ' fire' : '');
  e.innerHTML = '<span>' + (b ? b.i : KI[t.k]) + '</span>';
  if (b && t.l > 1) e.dataset.l = t.l;
  else e.removeAttribute('data-l');
  if (!(b && b.job)) e.removeAttribute('data-w');
}

function pop(i) {
  const e = els[i];
  e.classList.add('pop');
  setTimeout(() => e.classList.remove('pop'), 260);
}

function buildMap() {
  const m = $('#map');
  m.innerHTML = '';
  els = [];
  for (let i = 0; i < W * H; i++) {
    const e = document.createElement('div');
    e.dataset.i = i;
    m.appendChild(e);
    els.push(e);
    draw(i);
  }
}

/* ===== People and jobs ===== */

function spawn() {
  const h = [];
  S.tiles.forEach((t, i) => {
    if (t.b === 'house') h.push(i);
  });
  const i = h.length ? h[(Math.random() * h.length) | 0] : (H >> 1) * W + (W >> 1);
  return {
    x: (i % W) + Math.random() * 0.5,
    y: ((i / W) | 0) + Math.random() * 0.5,
    w: null,
    nt: 0,
  };
}

function syncPeople() {
  const n = Math.floor(S.pop);
  while (S.people.length < n) S.people.push(spawn());
  while (S.people.length > n) {
    let j = S.people.findIndex((p) => p.w == null);
    if (j < 0) j = S.people.length - 1;
    S.people.splice(j, 1);
  }
  while (pe.length < S.people.length) {
    const e = document.createElement('div');
    e.className = 'p';
    $('#ppl').appendChild(e);
    pe.push(e);
  }
  while (pe.length > S.people.length) pe.pop().remove();
}

function staff() {
  const c = {};
  S.tr = 0;
  S.people.forEach((p) => {
    if (p.w != null) {
      const t = S.tiles[p.w];
      if (!t || !t.b || !BD[t.b].job) p.w = null;
      else {
        c[p.w] = (c[p.w] || 0) + 1;
        if (t.b === 'port') S.tr++;
      }
    }
  });
  return c;
}

const eff = (t, i, c) => {
  const b = BD[t.b];
  return b.job ? 0.6 + 0.4 * Math.min(1, (c[i] || 0) / ((b.sl || 1) * t.l)) : 1;
};

function movePeople() {
  const now = Date.now();
  S.people.forEach((p, k) => {
    if (now > p.nt) {
      const wk = p.w != null,
        cx = wk ? p.w % W : p.x,
        cy = wk ? (p.w / W) | 0 : p.y,
        r = wk ? 1 : 3;
      for (let n = 0; n < 8; n++) {
        const nx = Math.max(
            0,
            Math.min(W - 1, Math.round(cx + (Math.random() * 2 - 1) * r)),
          ),
          ny = Math.max(0, Math.min(H - 1, Math.round(cy + (Math.random() * 2 - 1) * r)));
        if (S.tiles[ny * W + nx].k !== 'water') {
          p.x = nx + Math.random() * 0.4;
          p.y = ny + Math.random() * 0.4;
          break;
        }
      }
      p.nt = now + 1400 + Math.random() * 2200;
    }
    const e = pe[k];
    if (!e) return;
    e.style.left = (p.x / W) * 100 + '%';
    e.style.top = (p.y / H) * 100 + '%';
    const j = p.w != null && S.tiles[p.w].b ? BD[S.tiles[p.w].b].job : null;
    if (e._j !== j) {
      e._j = j;
      e.textContent = j ? JE[j] : '🧍';
      e.title = j || 'Idle';
    }
  });
}

/* ===== Economy, research, trade and goals ===== */

function doTrade(s) {
  const c = CIV[s[1]],
    R = S.res,
    tb = (1 + 0.1 * (S.tr || 0)) * (1 + 0.15 * T('trade')),
    pf = (S.pf || [1, 1, 1])[s[1]];
  if (s[0] === 's') {
    if (R[c.buy] < 10) {
      msg('Not enough ' + RI[c.buy]);
      return;
    }
    R[c.buy] -= 10;
    const g = +(BV[c.buy] * 10 * pf * tb).toFixed(1);
    R.gold += g;
    msg('Sold 10 ' + RI[c.buy] + ' for ' + g + ' 🥇');
  } else {
    const g = +((BV[c.sell] * 13 * pf) / tb).toFixed(1);
    if (R.gold < g) {
      msg('Need ' + g + ' 🥇');
      return;
    }
    R.gold -= g;
    R[c.sell] += 10;
    msg('Bought 10 ' + RI[c.sell] + ' for ' + g + ' 🥇');
  }
  hud();
}

const tm = (k) =>
  1 +
  0.2 * T('industry') +
  (k === 'wheat' ? 0.25 * T('farming') : 0) +
  (k === 'stone' || k === 'planks' ? 0.25 * T('masonry') : 0) +
  (k === 'coins' ? 0.25 * T('banking') : 0) +
  (k === 'science' ? 0.25 * T('education') : 0);

function tick(dt) {
  let cap = 0,
    hp = 0,
    mult = 1,
    nb = 0;
  const R = S.res,
    now = Date.now();
  syncPeople();
  const cnt = staff();
  if (now > (S.pt || 0)) {
    S.pf = CIV.map(() => 0.8 + Math.random() * 0.45);
    S.pt = now + 20000;
  }
  S.tiles.forEach((t, i) => {
    if (t.r && now > t.r) {
      t.k = t.o === 'water' ? 'grass' : t.o;
      t.r = 0;
      draw(i);
    }
    if (!t.b) return;
    const b = BD[t.b],
      m = 1 + 0.5 * (t.l - 1);
    nb++;
    const ef = eff(t, i, cnt);
    if (b.job) els[i].dataset.w = (cnt[i] || 0) + '/' + (b.sl || 1) * t.l;
    cap += (b.pop || 0) * m;
    hp += (b.hp || 0) * m * ef;
    mult += (b.bonus || 0) * t.l * ef;
  });
  cap *= 1 + 0.2 * T('urban');
  S.cap = cap;
  S.hp = Math.min(100, Math.round(20 + hp * 2.5 + 15 * T('medicine')));
  S.tiles.forEach((t, i) => {
    if (!t.b) return;
    const b = BD[t.b];
    if (!b.out) return;
    const m = 1 + 0.5 * (t.l - 1),
      ef = eff(t, i, cnt);
    if (b.in) {
      for (const k in b.in) if (R[k] < b.in[k] * m * dt) return;
      for (const k in b.in) R[k] -= b.in[k] * m * dt;
    }
    for (const k in b.out) R[k] += b.out[k] * m * mult * ef * tm(k) * dt;
  });
  const eat = S.pop * 0.02 * dt;
  if (R.bread >= eat) {
    R.bread -= eat;
    if (S.pop < cap) S.pop += 0.08 * dt * (0.5 + S.hp / 200);
  } else {
    R.bread = 0;
    S.pop = Math.max(0, S.pop - 0.1 * dt);
  }
  if (S.pop > cap) S.pop = Math.max(cap, S.pop - 0.05 * dt);
  if (S.era >= 1) R.coins += S.pop * 0.04 * dt * mult;
  S.nb = nb;
  movePeople();
  chk();
  if (!won && S.era >= 3 && S.pop >= 50 && S.tiles.some((t) => t.b === 'hospital')) {
    won = true;
    msg('🎉 You built a thriving city with a hospital! Keep going, it is a sandbox.');
  }
}

function chk() {
  const st = STEPS[S.step];
  if (!st || !st.c()) return;
  if (st.r) {
    Object.keys(st.r).forEach((k) => (S.res[k] += st.r[k]));
    msg('✅ Goal complete! +' + fmt(st.r));
  } else
    msg(
      S.step === TUTN - 1
        ? '✅ Tutorial complete! Goals with rewards come next.'
        : '✅ Nice!',
    );
  S.step++;
  if (S.step === STEPS.length)
    msg('🚀 You launched your civilization to the stars. Keep building!');
}

function buyTech(id) {
  const t = TECH.find((x) => x.id === id);
  if (!t || S.tech[id] || S.era < t.e) return;
  if (!can(t.c)) {
    msg('Need ' + fmt(t.c));
    return;
  }
  pay(t.c);
  S.tech[id] = 1;
  msg(t.i + ' ' + t.n + ' researched: ' + t.d);
  hud();
}

/* ===== Tooltips ===== */

const tip = $('#tip');

let tipTile = null,
  tipT = 0,
  lastTip = '';

function placeTip(el) {
  const r = el.getBoundingClientRect(),
    w = tip.offsetWidth,
    h = tip.offsetHeight;
  const x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
  let y = r.bottom + 4;
  if (y + h > innerHeight - 8) y = Math.max(8, r.top - h - 4);
  tip.style.left = x + 'px';
  tip.style.top = y + 'px';
}

function showInfo(el, h) {
  tipTile = null;
  lastTip = '';
  tip.className = 'info';
  tip.innerHTML = h;
  tip.style.display = 'block';
  placeTip(el);
}

function hideTip() {
  clearTimeout(tipT);
  tipTile = null;
  lastTip = '';
  tip.style.display = 'none';
}

const schedHide = () => {
  clearTimeout(tipT);
  tipT = setTimeout(hideTip, 250);
};

function openTip(i) {
  tipTile = i;
  tip.className = '';
  lastTip = '';
  refreshTip(true);
}

function tipHTML(i) {
  const t = S.tiles[i];
  if (!t || !t.b) return null;
  const b = BD[t.b],
    m = 1 + 0.5 * (t.l - 1);
  const sl = b.job ? (b.sl || 1) * t.l : 0,
    w = S.people.filter((p) => p.w === i).length,
    idle = S.people.filter((p) => p.w == null).length,
    ef = b.job ? 0.6 + 0.4 * Math.min(1, w / sl) : 1;
  let h = `<div class="th"><span>${b.i} ${b.n}</span><span>Level ${t.l}/3</span></div>`;
  if (b.job)
    h +=
      row('Jobs (' + b.job + ')', w + ' / ' + sl) +
      row('Efficiency', Math.round(ef * 100) + '%');
  if (b.out)
    h += row(
      'Producing',
      Object.keys(b.out)
        .map((k) => +(b.out[k] * m * ef).toFixed(2) + RI[k] + '/s')
        .join(' '),
    );
  if (b.in)
    h += row(
      'Consuming',
      Object.keys(b.in)
        .map((k) => +(b.in[k] * m).toFixed(2) + RI[k] + '/s')
        .join(' '),
    );
  if (b.pop) h += row('Housing', '+' + Math.floor(b.pop * m) + ' 👥');
  if (b.hp) h += row('Health', '+' + Math.round(b.hp * m * ef) + ' ❤️');
  if (b.bonus) h += row('All output', '+' + Math.round(b.bonus * t.l * ef * 100) + '%');
  h += row('Idle people', idle);
  let bt = '';
  if (b.job)
    bt += `<button data-ac="add" class="${w < sl && idle ? '' : 'no'}">＋ Assign person</button><button data-ac="rel" class="${w ? '' : 'no'}">− Release person</button>`;
  if (t.l < 3) {
    const c = upCost(t);
    bt += `<button data-ac="up" class="${can(c) ? '' : 'no'}">⬆ Upgrade · ${fmt(c)}</button>`;
  } else bt += '<span style="color:var(--mut)">Max level</span>';
  return h + `<div class="bt">${bt}</div>`;
}

function refreshTip(force) {
  if (tipTile == null) return;
  const h = tipHTML(tipTile);
  if (!h) {
    hideTip();
    return;
  }
  if (h !== lastTip || force) {
    lastTip = h;
    tip.innerHTML = h;
    tip.style.display = 'block';
    placeTip(els[tipTile]);
  }
}

function tipAct(a) {
  const i = tipTile;
  if (i == null) return;
  const t = S.tiles[i];
  if (!t || !t.b) return;
  if (a === 'add') {
    const sl = (BD[t.b].sl || 1) * t.l,
      w = S.people.filter((p) => p.w === i).length,
      p = S.people.find((q) => q.w == null);
    if (p && w < sl) {
      p.w = i;
      p.nt = 0;
    } else msg(p ? 'No open job slots here.' : 'No idle people. Build more houses!');
  } else if (a === 'rel') {
    const ws = S.people.filter((p) => p.w === i);
    if (ws.length) {
      const p = ws[ws.length - 1];
      p.w = null;
      p.nt = 0;
    }
  } else if (a === 'up') {
    if (t.l >= 3) return;
    const c = upCost(t);
    if (!can(c)) {
      msg('Upgrade costs ' + fmt(c));
      return;
    }
    pay(c);
    t.l++;
    msg(BD[t.b].n + ' upgraded to level ' + t.l + '!');
    draw(i);
    pop(i);
  }
  hud();
}

function bInfo(k) {
  const b = BD[k];
  let h = `<div class="th"><span>${b.i} ${b.n}</span><span>${ERAS[b.e].n}</span></div>`;
  if (b.out) h += row('Produces', rates(b.out));
  if (b.in) h += row('Consumes', rates(b.in));
  if (b.pop) h += row('Housing', '+' + b.pop + ' 👥');
  if (b.hp) h += row('Health', '+' + b.hp + ' ❤️');
  if (b.bonus) h += row('All output', '+' + Math.round(b.bonus * 100) + '%');
  if (b.job) h += row('Jobs', (b.sl || 1) + ' × ' + b.job + ' per level');
  h += row('Cost', fmt(b.c));
  return h + (NOTE[k] ? `<div class="n">${NOTE[k]}</div>` : '');
}

function eraInfo() {
  const nx = ERAS[S.era + 1];
  if (!nx) return '';
  const u = Object.keys(BD)
    .filter((k) => BD[k].e === S.era + 1)
    .map((k) => BD[k].i + ' ' + BD[k].n)
    .join(', ');
  return (
    `<div class="th"><span>Advance to ${nx.n}</span></div>` +
    row('Cost', fmt(nx.c)) +
    `<div class="n">Unlocks: ${u}.</div>`
  );
}

/* ===== Interface panels ===== */

function renderTrade() {
  let h = '';
  if (showTrade && hasPort()) {
    const tb = (1 + 0.1 * (S.tr || 0)) * (1 + 0.15 * T('trade'));
    h =
      '<div style="color:var(--mut)">Prices shift every 20s. Staff the port with Traders for better deals.</div>' +
      CIV.map((c, i) => {
        const pf = S.pf[i];
        return `<h4>${c.i} ${c.n}</h4><div class="row"><button data-tr="s${i}">Sell 10 ${RI[c.buy]} → ${(BV[c.buy] * 10 * pf * tb).toFixed(1)} 🥇</button><button data-tr="b${i}">Buy 10 ${RI[c.sell]} ← ${((BV[c.sell] * 13 * pf) / tb).toFixed(1)} 🥇</button></div>`;
      }).join('');
  }
  if (h !== lastTrade) {
    lastTrade = h;
    $('#trade').innerHTML = h;
  }
}

function hud() {
  $('#res').innerHTML = Object.keys(RI)
    .map((k) => `<span class="chip">${RI[k]} <b>${Math.floor(S.res[k])}</b></span>`)
    .join('');
  $('#stats').innerHTML =
    `<span class="chip"><b>${ERAS[S.era].n}</b></span><span class="chip">pop <b>${Math.floor(S.pop)}</b> / ${Math.floor(S.cap || 0)}</span><span class="chip">health <b>${S.hp || 20}%</b></span><span class="chip"><b>${S.nb || 0}</b> buildings</span><span class="chip"><b>${S.people.filter((p) => p.w == null).length}</b> idle</span>`;
  const T = [
    ['gather', 'Gather'],
    ['up', 'Upgrade'],
    ['bulldoze', 'Clear'],
  ];
  if (hasPort()) T.push(['trade', showTrade ? 'Hide trade' : 'Trade']);
  if (S.era >= 2) T.push(['research', showTech ? 'Hide research' : 'Research']);
  let h = T.map(
    ([k, n]) =>
      `<button data-t="${k}" data-tt="t:${k}" class="${tool === k ? 'sel' : ''}">${n}</button>`,
  ).join('');
  const nx = ERAS[S.era + 1];
  h += nx
    ? `<button id="era" data-tt="era" ${can(nx.c) ? '' : 'class="no"'}>Advance to ${nx.n}: ${fmt(nx.c)}</button>`
    : '<button id="era" disabled>Max era reached</button>';
  if (h !== lastTools) {
    lastTools = h;
    $('#tools').innerHTML = h;
  }
  renderTrade();
  renderTech();
  refreshTip();
  const gs = STEPS[S.step],
    g = $('#goal');
  const gh = gs
    ? `<b>${gs.u ? 'Tutorial ' + (S.step + 1) + '/' + TUTN : 'Goal'}</b> &nbsp;${gs.t}${gs.r ? ' <span style="color:var(--mut)">Reward: ' + fmt(gs.r) + '</span>' : ''}${gs.u ? ' &nbsp;<button data-sk="1" style="color:var(--mut)">skip tutorial</button>' : ''}`
    : '';
  if (gh !== lastGoal) {
    lastGoal = gh;
    g.innerHTML = gh;
    g.style.display = gh ? 'block' : 'none';
  }
  const ph = Object.keys(BD)
    .map((k) => {
      const b = BD[k],
        lock = S.era < b.e;
      const cls = (tool === k ? 'sel ' : '') + (lock ? 'lock' : can(b.c) ? '' : 'no');
      return `<button data-t="${k}" data-tt="b:${k}" class="${cls}"><i>${b.i}</i><b>${b.n}</b><small>${lock ? '🔒 ' + ERAS[b.e].n : fmt(b.c)}</small><small>${
        b.d ||
        (b.out
          ? '+' +
            Object.keys(b.out)
              .map((r) => b.out[r] + RI[r])
              .join('') +
            '/s'
          : b.pop
            ? '+' + b.pop + ' 👥'
            : '+' + b.hp + ' ❤️')
      }</small></button>`;
    })
    .join('');
  if (ph !== lastPal) {
    lastPal = ph;
    $('#pal').innerHTML = ph;
  }
}

function renderTech() {
  let h = '';
  if (showTech && S.era >= 2)
    h =
      '<div style="color:var(--mut)">Schools, libraries, universities and labs produce 🔬 science. Technologies give permanent bonuses.</div><div class="row">' +
      TECH.map((t) =>
        S.tech[t.id]
          ? `<span class="done">✓ ${t.i} ${t.n} <span style="color:var(--mut)">${t.d}</span></span>`
          : S.era < t.e
            ? `<span style="opacity:.3">🔒 ${t.n} (${ERAS[t.e].n})</span>`
            : `<button data-rs="${t.id}" class="${can(t.c) ? '' : 'no'}">${t.i} ${t.n} · ${t.d} · ${fmt(t.c)}</button>`,
      ).join('') +
      '</div>';
  if (h !== lastTech) {
    lastTech = h;
    $('#tech').innerHTML = h;
  }
}

/* ===== Input events ===== */

$('#map').addEventListener('click', (ev) => {
  const el = ev.target.closest('.t');
  if (!el) return;
  const i = +el.dataset.i,
    t = S.tiles[i],
    R = S.res;
  if (!t.b) hideTip();
  if (tool === 'gather') {
    if (t.b) {
      openTip(i);
      return;
    }
    if (t.k === 'tree') {
      R.sticks += 2;
      msg('+2 🥢 sticks');
      t.k = 'stump';
      t.r = Date.now() + 25000;
    } else if (t.k === 'wheat') {
      R.wheat += 2;
      msg('+2 🌾 wheat');
      t.k = 'stump';
      t.r = Date.now() + 20000;
    } else if (t.k === 'rock') {
      if (S.era < 1) {
        msg('🪨 Too hard for bare hands. Reach the Village era.');
        return;
      }
      R.stone += 2;
      msg('+2 🪨 stone');
      t.k = 'stump';
      t.r = Date.now() + 40000;
    } else if (t.k === 'grass') {
      if (Math.random() < 0.35) {
        R.sticks++;
        msg('Found a 🥢 stick on the ground!');
      } else msg('Nothing here. Try trees and wheat.');
    } else {
      msg(t.k === 'water' ? 'Water. Nothing to gather yet.' : 'Still regrowing…');
      return;
    }
    pop(i);
    draw(i);
    hud();
    return;
  }
  if (tool === 'bulldoze') {
    if (t.b) {
      const c = BD[t.b].c;
      Object.keys(c).forEach((k) => (R[k] += Math.floor((c[k] * t.l) / 2)));
      t.b = null;
      t.l = 1;
      msg('Demolished (50% refunded).');
    } else if (t.k === 'tree' || t.k === 'wheat' || t.k === 'rock' || t.k === 'stump') {
      t.k = t.o = t.r = 0 || 'grass';
      t.r = 0;
      msg('Cleared the land.');
    } else return;
    draw(i);
    hud();
    return;
  }
  if (tool === 'up') {
    if (!t.b) {
      msg('Nothing to upgrade here.');
      return;
    }
    if (t.l >= 3) {
      msg('Already max level.');
      return;
    }
    const c = {},
      b = BD[t.b].c;
    Object.keys(b).forEach((k) => (c[k] = Math.ceil(b[k] * t.l * 1.2)));
    if (!can(c)) {
      msg('Upgrade costs ' + fmt(c));
      return;
    }
    pay(c);
    t.l++;
    msg(BD[t.b].n + ' upgraded to level ' + t.l + '!');
    pop(i);
    draw(i);
    hud();
    return;
  }
  const b = BD[tool];
  if (!b) return;
  if (t.b) {
    msg('That tile is taken.');
    return;
  }
  if (t.k !== 'grass' && t.k !== 'stump') {
    msg('Clear this tile first with 🧨.');
    return;
  }
  if (S.era < b.e) {
    msg('Locked until ' + ERAS[b.e].n + '.');
    return;
  }
  if (!can(b.c)) {
    msg('Need ' + fmt(b.c));
    return;
  }
  pay(b.c);
  t.b = tool;
  t.l = 1;
  t.k = 'grass';
  t.r = 0;
  msg(b.n + ' built.');
  pop(i);
  draw(i);
  hud();
});

document.addEventListener('click', (ev) => {
  if (tip.className === 'info' && !ev.target.closest('[data-tt]')) hideTip();
  const b = ev.target.closest('button');
  if (!b) return;
  if (b.dataset.ac) {
    tipAct(b.dataset.ac);
    return;
  }
  if (b.dataset.sk) {
    S.step = Math.max(S.step, TUTN);
    hud();
    return;
  }
  if (b.dataset.rs) {
    buyTech(b.dataset.rs);
    return;
  }
  if (b.dataset.t === 'research') {
    showTech = !showTech;
    hud();
    return;
  }
  if (b.id === 'era') {
    const nx = ERAS[S.era + 1];
    if (nx && can(nx.c)) {
      pay(nx.c);
      S.era++;
      msg('🎉 Welcome to the ' + nx.n + '! New buildings unlocked.');
      hud();
    }
    return;
  }
  if (b.dataset.tr) {
    doTrade(b.dataset.tr);
    return;
  }
  if (b.dataset.t === 'trade') {
    showTrade = !showTrade;
    hud();
    return;
  }
  if (b.dataset.t) {
    const k = b.dataset.t;
    if (BD[k] && S.era < BD[k].e) {
      msg('Locked until ' + ERAS[BD[k].e].n + '.');
      return;
    }
    tool = k;
    msg(
      BD[k]
        ? BD[k].d || BD[k].n + ': tap a grass tile to place.'
        : k === 'gather'
          ? 'Tap trees 🌲 and wheat 🌾 to collect.'
          : k === 'up'
            ? 'Tap a building to upgrade it.'
            : 'Tap trees, rocks or buildings to clear them.',
    );
    hud();
  }
});

const rs = $('#reset').parentNode,
  RB = '<span id="reset" style="cursor:pointer;text-decoration:underline">reset</span>',
  U = 'style="cursor:pointer;text-decoration:underline"';

rs.addEventListener('click', (ev) => {
  const a = ev.target.id;
  if (a === 'reset')
    rs.innerHTML =
      'reset save? <span id="ry" ' +
      U +
      '>yes</span> / <span id="rn" ' +
      U +
      '>no</span>';
  else if (a === 'rn') rs.innerHTML = RB;
  else if (a === 'ry') {
    S = fresh();
    won = false;
    hideTip();
    buildMap();
    rs.innerHTML = RB;
    msg('A fresh world awaits.');
    hud();
  }
});

$('#map').addEventListener('mouseover', (ev) => {
  const el = ev.target.closest('.t');
  if (!el) return;
  const i = +el.dataset.i;
  if (S.tiles[i].b) {
    clearTimeout(tipT);
    if (tipTile !== i) openTip(i);
  } else if (tipTile != null) schedHide();
});

$('#map').addEventListener('mouseleave', () => {
  if (tipTile != null) schedHide();
});

tip.addEventListener('mouseenter', () => clearTimeout(tipT));

tip.addEventListener('mouseleave', () => {
  if (tipTile != null) schedHide();
});

document.addEventListener('mouseover', (ev) => {
  const b = ev.target.closest('[data-tt]');
  if (!b) return;
  const [k, v] = b.dataset.tt.split(':');
  const h =
    k === 'b'
      ? bInfo(v)
      : k === 't'
        ? TI[v]
          ? `<div class="th"><span>${TI[v][0]}</span></div><div class="n" style="margin:0">${TI[v][1]}</div>`
          : ''
        : eraInfo();
  if (h) showInfo(b, h);
});

document.addEventListener('mouseout', (ev) => {
  const b = ev.target.closest('[data-tt]');
  if (b && !b.contains(ev.relatedTarget) && tipTile == null) hideTip();
});

/* ===== Start the game ===== */

buildMap();

hud();

if (!S.nb && S.era === 0 && !S.res.sticks)
  msg(
    'Tap trees 🌲 for sticks and wheat 🌾 for food. 6 🥢 lets you light a Campfire 🔥.',
  );

let last = performance.now();

setInterval(() => {
  const n = performance.now(),
    dt = Math.min(1, (n - last) / 1000);
  last = n;
  tick(dt);
}, 250);

setInterval(hud, 500);

setInterval(save, 5000);