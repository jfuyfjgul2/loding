import { CONCEPTS } from './concepts/index.js';
import { stripSMIL } from './core.js';
import { staticLockup } from './brand.js';
import { renderTypography } from './typography.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const LS = 'xdars.motion.v3';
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

/* One concept only: ۰۱ ساخت. */
const concept = CONCEPTS[0];

const state = {
  bg: read('bg', 'light'),
  motion: read('motion', !prefersRM.matches),
  mono: read('mono', false),
  mSize: 'l',
};

const isRM = () => !state.motion;

/* ---------------- mounting ---------------- */
let seq = 0;

function mountInto(el, mode = 'lockup', size = 'm') {
  const uid = 'u' + ++seq;
  const { html, css } = concept.build(uid, mode);
  const extra = [...el.classList].filter(
    (c) => c !== 'stage' && !/^size-/.test(c) && !/^u\d+$/.test(c)
  );
  el.className = ['stage', ...extra, 'size-' + size, uid].join(' ');
  el.innerHTML = `<div class="scope">${html}</div><style>${css}</style>`;
  const svg = el.querySelector('svg');
  if (svg && isRM()) stripSMIL(svg);
  observe(el);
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

/* ---------------- showcase ---------------- */
function renderShowcase() {
  $('#shNum').textContent = concept.n;
  $('#shName').textContent = concept.name;
  $('#shEn').textContent = concept.en;
  $('#shDesc').textContent = concept.desc;
  $('#shTags').innerHTML = (concept.tags || []).map((t) => `<li>${t}</li>`).join('');
  mountInto($('#mainStage'), 'lockup', 'l');
}

/* ---------------- modal ---------------- */
function openModal() {
  $('#mNum').textContent = concept.n;
  $('#mName').textContent = concept.name;
  $('#mEn').textContent = concept.en;
  $('#mDesc').textContent = concept.desc;
  $('#mTags').innerHTML = (concept.tags || []).map((t) => `<li>${t}</li>`).join('');
  $('#modal').hidden = false;
  document.body.classList.add('locked');
  renderModalStage();
}

function renderModalStage() {
  mountInto($('#mStage'), state.mSize === 'mark' ? 'mark' : 'lockup', state.mSize);
}

function closeModal() {
  $('#modal').hidden = true;
  $('#mStage').innerHTML = '';
  document.body.classList.remove('locked');
}

/* ---------------- scale strip ---------------- */
function renderScale() {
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
    mountInto(st, size === 'mark' ? 'mark' : 'lockup', size);
  });
}

/* ---------------- chrome ---------------- */
function setBg(bg) {
  state.bg = bg;
  document.body.dataset.bg = bg;
  write('bg', bg);
  $$('#bgSeg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.bg === bg));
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
  renderShowcase();
  renderScale();
  if (!$('#modal').hidden) renderModalStage();
}

/* ---------------- wiring ---------------- */
function wire() {
  $('#bgSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bg]');
    if (b) setBg(b.dataset.bg);
  });
  $('#motionBtn').addEventListener('click', () => setMotion(!state.motion));
  $('#monoBtn').addEventListener('click', () => setMono(!state.mono));

  $('#shOpen').addEventListener('click', openModal);
  $('#mainStage').addEventListener('click', openModal);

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

  $$('[data-close]').forEach((b) => b.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#modal').hidden) closeModal();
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
  renderTypography();
  setBg(state.bg);
  setMono(state.mono);
  setMotion(state.motion);
}

boot();
