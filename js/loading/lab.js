/* The loading lab: three concepts, one comparison page.

   Nothing here is wired into the product. The lab only mounts a concept with a
   fresh uid (so every mount restarts its cycle), and switches the preview
   settings — background, lockup or mark only, device width, motion. */

import { CONCEPTS, ORDER } from './index.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const fa = (n) => String(n).replace('.', '٫').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const prefersRM = window.matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  view: 'living',
  bg: 'light',
  mode: 'lockup',
  device: 'desktop',
  motion: !prefersRM.matches,
};

const DEVICE_CAP = {
  desktop: 'دسکتاپ · ۱۲۰۰ پیکسل',
  tablet: 'تبلت · ۸۳۴ پیکسل',
  mobile: 'موبایل · ۳۹۰ پیکسل',
};

let seq = 0;

const status = () => `<p class="lab-status"><span>در حال آماده‌سازی</span>
  <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span></p>`;

/** Mount one concept into a host element. A new uid restarts the animation. */
function mount(host, id, { mode = 'lockup', big = false, extra = '' } = {}) {
  if (!host) return;
  const uid = 'L' + ++seq;
  const { html, css } = CONCEPTS[id].build(uid, { mode });
  host.className = ['lab-stage', extra, uid].filter(Boolean).join(' ');
  host.dataset.mode = mode;
  host.innerHTML = `<div class="lab-scope">${html}</div>${big ? status() : ''}<style>${css}</style>`;
}

function panel(id) {
  const c = CONCEPTS[id];
  return `<article class="lab-panel">
    <header class="panel-head">
      <span class="panel-letter">${c.letter}</span>
      <div class="panel-name"><b>${c.fa}</b><span>${c.name}</span></div>
      <span class="panel-cycle">${fa(c.cycle)} ثانیه</span>
    </header>
    <div data-stage="${id}"></div>
    <footer class="panel-foot">
      <p>${c.desc}</p>
      <ul class="panel-tags">${c.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
    </footer>
  </article>`;
}

function renderSizes(ids) {
  const box = $('#labSizes');
  box.innerHTML = ids.map((id) => {
    const c = CONCEPTS[id];
    return `<div class="size-row">
      <div class="size-label"><b>${c.fa}</b><span>${c.name}</span></div>
      <div class="size-sample"><div class="lab-stage sm" data-stage="${id}-sm"></div><span>درون صفحه · ۶۴</span></div>
      <div class="size-sample"><div class="lab-stage xs" data-stage="${id}-xs"></div><span>کوچک · ۲۶</span></div>
    </div>`;
  }).join('');

  ids.forEach((id) => {
    mount(box.querySelector(`[data-stage="${id}-sm"]`), id, { mode: 'mark', extra: 'sm' });
    mount(box.querySelector(`[data-stage="${id}-xs"]`), id, { mode: 'mark', extra: 'xs' });
  });
}

function render() {
  const ids = state.view === 'all' ? ORDER : [state.view];
  const grid = $('#labGrid');
  grid.dataset.cols = String(ids.length);
  grid.innerHTML = ids.map(panel).join('');
  ids.forEach((id) => mount(grid.querySelector(`[data-stage="${id}"]`), id, { mode: state.mode, big: true }));
  renderSizes(ids);
}

/* ---------------- controls ---------------- */

function press(sel, key, val) {
  $$(`${sel} button`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === val)));
}

function setBg(bg) {
  state.bg = bg;
  document.body.dataset.bg = bg;
  press('#bgSeg', 'bg', bg);
}

function setMode(mode) {
  state.mode = mode;
  press('#modeSeg', 'mode', mode);
  render();
}

function setDevice(device) {
  state.device = device;
  press('#deviceSeg', 'device', device);
  $('#device').dataset.device = device;
  $('#deviceCap').textContent = DEVICE_CAP[device];
}

function setMotion(on) {
  state.motion = on;
  document.documentElement.classList.toggle('lab-rm', !on);
  press('#motionSeg', 'motion', on ? 'on' : 'off');
}

function wire() {
  $('#viewSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-view]');
    if (!b) return;
    state.view = b.dataset.view;
    press('#viewSeg', 'view', state.view);
    render();
  });

  $('#bgSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bg]');
    if (b) setBg(b.dataset.bg);
  });

  $('#modeSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-mode]');
    if (b) setMode(b.dataset.mode);
  });

  $('#deviceSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-device]');
    if (b) setDevice(b.dataset.device);
  });

  $('#motionSeg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-motion]');
    if (b) setMotion(b.dataset.motion === 'on');
  });

  $('#replayBtn').addEventListener('click', render);
}

setBg(state.bg);
setDevice(state.device);
setMotion(state.motion);
wire();
render();
