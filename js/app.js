import { CONCEPTS } from './concepts/index.js';
import { stripSMIL } from './core.js';
import { splitPersian } from './type.js';
import { staticLockup } from './brand.js';
import { renderSpecimen } from './specimen.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]);

const LS = 'xdars.motion.v2';
const prefersRM = window.matchMedia('(prefers-reduced-motion: reduce)');

function read(key, fallback) {
  try {
    const v = localStorage.getItem(LS + '.' + key);
    return v === null ? fallback : JSON.parse(v);
  } catch (e) {
    return fallback;
  }
}
function write(key, value) {
  try { localStorage.setItem(LS + '.' + key, JSON.stringify(value)); } catch (e) {}
}

const state = {
  bg: read('bg', 'light'),
  filter: 'all',
  motion: read('motion', !prefersRM.matches),
  mono: read('mono', false),
  fav: new Set(read('fav', [])),
  compare: [],
  active: 0,
  mSize: 'l',
  pick: read('pick', null),
};

const isRM = () => !state.motion;
const byId = (id) => CONCEPTS.find((c) => c.id === id);

/* ---------------- mounting ---------------- */
let seq = 0;

function mountInto(el, concept, mode = 'lockup', size = 'm') {
  const uid = 'u' + ++seq;
  const { html, css } = concept.build(uid, mode);
  const extra = [...el.classList].filter(
    (c) => c !== 'stage' && !/^size-/.test(c) && !/^u\d+$/.test(c)
  );
  el.className = ['stage', ...extra, 'size-' + size, uid].join(' ');
  el.innerHTML = `<div class="scope">${html}</div><style>${css}</style>`;
  const svg = el.querySelector('svg');
  if (svg) {
    if (isRM()) stripSMIL(svg);
    else splitPersian(svg);
  }
  return el;
}

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const el = en.target;
        const svg = el.querySelector('svg');
        if (en.isIntersecting) {
          el.classList.remove('is-paused');
          if (svg && svg.unpauseAnimations) svg.unpauseAnimations();
        } else {
          el.classList.add('is-paused');
          if (svg && svg.pauseAnimations) svg.pauseAnimations();
        }
      });
    }, { rootMargin: '160px' })
  : null;

const observe = (el) => io && io.observe(el);

/* ---------------- grid ---------------- */
function card(c, i) {
  const isFav = state.fav.has(c.id);
  const isCmp = state.compare.includes(c.id);
  const isPick = state.pick === c.id;
  const el = document.createElement('article');
  el.className = 'card' + (isFav ? ' is-fav' : '') + (isCmp ? ' is-cmp' : '') + (isPick ? ' is-pick' : '');
  el.dataset.id = c.id;
  el.innerHTML = `
    <div class="card-top">
      <span class="num">${c.n}</span>
      <div class="ttl"><h3>${c.name}</h3><span class="en">${c.en}</span></div>
      ${isPick ? '<span class="picktag">انتخابی</span>' : ''}
      <div class="grow"></div>
      <button type="button" class="iconbtn fav${isFav ? ' on' : ''}" data-act="fav"
        aria-pressed="${isFav}" title="علاقه‌مندی" aria-label="افزودن ${c.name} به علاقه‌مندی‌ها">★</button>
      <button type="button" class="iconbtn cmp${isCmp ? ' on' : ''}" data-act="cmp"
        aria-pressed="${isCmp}" title="افزودن به مقایسه" aria-label="افزودن ${c.name} به مقایسه">⇄</button>
    </div>
    <div class="stage card-stage size-m" data-stage></div>
    <div class="card-foot">
      <div class="foot-txt">
        <p>${c.desc}</p>
        <ul class="tags">${(c.tags || []).map((t) => `<li>${t}</li>`).join('')}</ul>
      </div>
      <button type="button" class="btn ghost small" data-act="open">نمایش بزرگ</button>
    </div>`;

  el.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'fav') toggleFav(c.id);
    else if (act === 'cmp') toggleCompare(c.id);
    else if (act === 'open' || e.target.closest('.card-stage')) openModal(i);
  });
  return el;
}

function renderGrid() {
  const grid = $('#grid');
  grid.innerHTML = '';
  CONCEPTS.forEach((c, i) => {
    if (state.filter === 'fav' && !state.fav.has(c.id)) return;
    const el = card(c, i);
    grid.appendChild(el);
    const stage = el.querySelector('[data-stage]');
    mountInto(stage, c, 'lockup', 'm');
    observe(stage);
  });
  if (!grid.children.length) {
    grid.innerHTML = '<p class="empty">هنوز هیچ طرحی را علامت نزده‌اید. روی ستارهٔ هر کارت بزنید تا اینجا جمع شوند.</p>';
  }
}

/* ---------------- favourites ---------------- */
function toggleFav(id) {
  if (state.fav.has(id)) state.fav.delete(id);
  else state.fav.add(id);
  write('fav', [...state.fav]);
  syncCard(id);
  updateCounts();
  if (!$('#modal').hidden && CONCEPTS[state.active].id === id) {
    $('#mFav').classList.toggle('on', state.fav.has(id));
    $('#mFav').setAttribute('aria-pressed', state.fav.has(id));
  }
  if (state.filter === 'fav') renderGrid();
}

function syncCard(id) {
  const el = $(`.card[data-id="${id}"]`);
  if (!el) return;
  const on = state.fav.has(id);
  el.classList.toggle('is-fav', on);
  const btn = el.querySelector('[data-act="fav"]');
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', on);
}

/* ---------------- compare ---------------- */
function toggleCompare(id) {
  const i = state.compare.indexOf(id);
  if (i >= 0) state.compare.splice(i, 1);
  else if (state.compare.length >= 4) return toast('حداکثر ۴ طرح را می‌توان کنار هم گذاشت');
  else state.compare.push(id);

  const el = $(`.card[data-id="${id}"]`);
  if (el) {
    const on = state.compare.includes(id);
    el.classList.toggle('is-cmp', on);
    const btn = el.querySelector('[data-act="cmp"]');
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on);
  }
  renderCompareBar();
}

function renderCompareBar() {
  const bar = $('#cmpbar');
  bar.hidden = state.compare.length === 0;
  $('#cmpCount').textContent = fa(state.compare.length);
  $('#compareBtn').disabled = state.compare.length < 2;
  $('#cmpChips').innerHTML = state.compare
    .map((id) => {
      const c = byId(id);
      return `<span class="chip">${c.n} ${c.name}<button type="button" data-rm="${id}" aria-label="حذف ${c.name}">✕</button></span>`;
    })
    .join('');
}

function openCompare() {
  if (state.compare.length < 2) return;
  const grid = $('#cmpGrid');
  grid.innerHTML = '';
  state.compare.forEach((id) => {
    const c = byId(id);
    const cell = document.createElement('div');
    cell.className = 'cmp-cell';
    cell.innerHTML = `<div class="stage size-m"></div><div class="cap"><b>${c.n} · ${c.name}</b> — ${c.en}</div>`;
    grid.appendChild(cell);
    const st = cell.querySelector('.stage');
    mountInto(st, c, 'lockup', 'm');
    observe(st);
  });
  $('#cmpModal').hidden = false;
  document.body.classList.add('locked');
}

/* ---------------- selection ---------------- */
function pick(id) {
  state.pick = state.pick === id ? null : id;
  write('pick', state.pick);
  renderPickBar();
  renderGrid();
  if (!$('#modal').hidden) syncPickButton();
  toast(state.pick ? 'طرح انتخابی ذخیره شد؛ هیچ لودینگی فعال نشد' : 'انتخاب برداشته شد');
}

function renderPickBar() {
  const bar = $('#pickBar');
  const c = state.pick ? byId(state.pick) : null;
  bar.hidden = !c;
  if (c) {
    $('#pickTxt').innerHTML = `طرح انتخابی: <b>${c.n} · ${c.name}</b> — این انتخاب فقط ثبت می‌شود و تا زمان تصمیم نهایی هیچ کانسپتی در اپ فعال نمی‌شود.`;
  }
}

function syncPickButton() {
  const c = CONCEPTS[state.active];
  const on = state.pick === c.id;
  const b = $('#mPick');
  b.classList.toggle('on', on);
  b.setAttribute('aria-pressed', on);
  b.textContent = on ? 'طرح انتخابی ✓' : 'انتخاب این طرح';
}

/* ---------------- modal ---------------- */
function openModal(i) {
  state.active = i;
  const c = CONCEPTS[i];
  $('#mNum').textContent = c.n;
  $('#mName').textContent = c.name;
  $('#mEn').textContent = c.en;
  $('#mDesc').textContent = c.desc;
  $('#mTags').innerHTML = (c.tags || []).map((t) => `<li>${t}</li>`).join('');
  $('#mFav').classList.toggle('on', state.fav.has(c.id));
  $('#mFav').setAttribute('aria-pressed', state.fav.has(c.id));
  syncPickButton();
  $('#modal').hidden = false;
  document.body.classList.add('locked');
  renderModalStage();
  renderScale(c);
}

function renderModalStage() {
  const c = CONCEPTS[state.active];
  const stage = $('#mStage');
  mountInto(stage, c, state.mSize === 'mark' ? 'mark' : 'lockup', state.mSize);
  observe(stage);
}

function step(dir) {
  state.active = (state.active + dir + CONCEPTS.length) % CONCEPTS.length;
  openModal(state.active);
}

function closeModals() {
  $('#modal').hidden = true;
  $('#cmpModal').hidden = true;
  $('#mStage').innerHTML = '';
  $('#cmpGrid').innerHTML = '';
  document.body.classList.remove('locked');
}

/* ---------------- scale strip ---------------- */
function renderScale(c) {
  const row = $('#scaleRow');
  row.innerHTML = '';
  const items = [
    ['l', 'لودینگ اولیه', 'بزرگ · مرکز صفحه'],
    ['m', 'بین بخش‌ها', 'متوسط'],
    ['s', 'درون صفحه', 'کوچک'],
    ['mark', 'نماد مستقل', 'بدون نوشته'],
  ];
  items.forEach(([size, cap, sub]) => {
    const item = document.createElement('div');
    item.className = 'scale-item';
    const st = document.createElement('div');
    const cp = document.createElement('div');
    cp.className = 'cap';
    cp.innerHTML = `<b>${cap}</b><span>${sub}</span>`;
    item.append(st, cp);
    row.appendChild(item);
    mountInto(st, c, size === 'mark' ? 'mark' : 'lockup', size);
    observe(st);
  });
}

/* ---------------- chrome ---------------- */
function updateCounts() {
  $('#favCount').textContent = fa(state.fav.size);
  $('#cmpCount').textContent = fa(state.compare.length);
}

function setBg(bg) {
  state.bg = bg;
  document.body.dataset.bg = bg;
  write('bg', bg);
  $$('#bgSeg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.bg === bg));
}

function setFilter(f) {
  state.filter = f;
  $$('#filterSeg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === f));
  renderGrid();
}

function setMono(on) {
  state.mono = on;
  write('mono', on);
  document.body.classList.toggle('mono', on);
  const b = $('#monoBtn');
  b.setAttribute('aria-pressed', on);
  b.textContent = on ? 'تک‌رنگ: روشن' : 'تک‌رنگ';
}

function setMotion(on) {
  state.motion = on;
  write('motion', on);
  document.documentElement.classList.toggle('rm', !on);
  const btn = $('#motionBtn');
  btn.textContent = on ? 'حرکت: روشن' : 'حرکت: کاهش‌یافته';
  btn.setAttribute('aria-pressed', on);
  $('#rmChip').hidden = on;
  renderGrid();
  renderScale(CONCEPTS[state.active]);
  if (!$('#modal').hidden) renderModalStage();
}

let toastTimer = 0;
function toast(msg) {
  let el = $('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ---------------- wiring ---------------- */
function wire() {
  $('#bgSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bg]');
    if (b) setBg(b.dataset.bg);
  });
  $('#filterSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-filter]');
    if (b) setFilter(b.dataset.filter);
  });
  $('#motionBtn').addEventListener('click', () => setMotion(!state.motion));
  $('#monoBtn').addEventListener('click', () => setMono(!state.mono));

  $('#compareBtn').addEventListener('click', openCompare);
  $('#cmpOpen').addEventListener('click', openCompare);
  $('#cmpClear').addEventListener('click', () => {
    state.compare = [];
    renderCompareBar();
    renderGrid();
  });
  $('#cmpChips').addEventListener('click', (e) => {
    const id = e.target.closest('[data-rm]')?.dataset.rm;
    if (id) toggleCompare(id);
  });

  $('#mSizeSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-size]');
    if (!b) return;
    state.mSize = b.dataset.size;
    $$('#mSizeSeg button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.size === state.mSize));
    renderModalStage();
  });
  $('#mFull').addEventListener('click', async () => {
    const panel = $('#modal .modal-panel');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await panel.requestFullscreen();
    } catch (e) { /* fullscreen unavailable */ }
  });
  $('#mFav').addEventListener('click', () => toggleFav(CONCEPTS[state.active].id));
  $('#mPick').addEventListener('click', () => pick(CONCEPTS[state.active].id));
  $('#pickClear').addEventListener('click', () => {
    state.pick = null;
    write('pick', null);
    renderPickBar();
    renderGrid();
    if (!$('#modal').hidden) syncPickButton();
  });
  $('#mPrev').addEventListener('click', () => step(-1));
  $('#mNext').addEventListener('click', () => step(1));

  $$('[data-close]').forEach((b) => b.addEventListener('click', closeModals));

  document.addEventListener('keydown', (e) => {
    const open = !$('#modal').hidden || !$('#cmpModal').hidden;
    if (e.key === 'Escape' && open) closeModals();
    if ($('#modal').hidden) return;
    if (e.key === 'ArrowLeft') step(1);
    if (e.key === 'ArrowRight') step(-1);
  });

  const onRM = (e) => {
    if (read('motion', null) === null) setMotion(!e.matches);
  };
  if (prefersRM.addEventListener) prefersRM.addEventListener('change', onRM);
}

async function boot() {
  try {
    await Promise.all([
      document.fonts.load('800 40px Estedad'),
      document.fonts.load('900 40px Estedad'),
      document.fonts.load('800 112px Vazirmatn'),
      document.fonts.load('400 14px Vazirmatn'),
    ]);
    await document.fonts.ready;
  } catch (e) { /* system fallback */ }

  $('#brandMark').innerHTML = staticLockup();
  document.documentElement.classList.toggle('rm', isRM());
  $('#rmChip').hidden = state.motion;

  wire();
  renderSpecimen();
  setBg(state.bg);
  setMono(state.mono);
  updateCounts();
  renderCompareBar();
  renderPickBar();
  setMotion(state.motion);
}

boot();
