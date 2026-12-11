/* Brand specimen: the official icon, the lockup, the wordmark and «درس».
   This is the typographic proof sheet of the identity, shown inside the gallery. */
import { defs } from './core.js';
import { latin, persian } from './type.js';
import { staticLockup } from './brand.js';
import { art, ink, halo, silhouette, officialDefs } from './official.js';

const svg = (uid, inner, vb) =>
  `<svg class="stage-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${defs(uid)}${officialDefs(uid)}${silhouette(uid)}${inner}</svg>`;

function spec(cls, label, sub, html, uid) {
  return `<figure class="spec ${cls}">
    <div class="stage size-m ${uid}">${html}</div>
    <figcaption><b>${label}</b><span>${sub}</span></figcaption>
  </figure>`;
}

export function renderSpecimen() {
  const root = document.getElementById('specimenRow');
  if (!root) return;

  const lock = spec('wide', 'قفل اصلی', 'نشان رسمی + واژه‌نشان + «درس»', staticLockup(), 'sp-lock');

  const word = svg('spw', latin('spw', { x: 0, baseline: 100, size: 1, tracking: 5, letters: 'xdars', id: 'w' }).html, '0 0 284 108');
  const wordCard = spec('wide', 'واژه‌نشان لاتین', 'Xdars — مسیرهای اختصاصی، ضخامت ۱۴', word, 'sp-word');

  const mark = svg('spm', `${halo('spm')}${art('spm')}${ink('spm')}`, '0 0 200 200');
  const markCard = spec('', 'نشان رسمی', 'همان تصویر پیوست، بدون بازطراحی', mark, 'sp-mark');

  const fa = svg('spf', persian('spf', { x: 260, y: 150, size: 150, align: 'center', id: 'f' }).html, '0 0 520 230');
  const faCard = spec('', 'واژهٔ فارسی', 'استداد ۸۰۰ · «درس»', fa, 'sp-fa');

  const tile = `<img class="tile" src="./assets/brand/xdars-official-512.png" alt="آیکون رسمی Xdars" />`;
  const tileCard = spec('', 'فایل اصلی', 'PNG رسمی، دست‌نخورده', tile, 'sp-tile');

  root.innerHTML = lock + wordCard + markCard + faCard + tileCard;
}
