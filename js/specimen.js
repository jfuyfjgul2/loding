/* Brand specimen: the wordmark, «درس», the lockup and every mark construction.
   This is the typographic proof sheet of the identity, shown inside the gallery. */
import { defs, ribbonMark, foldMark, chiselMark, moduleMark, wireMark, stackMark, discMark, dotsMark } from './core.js';
import { latin, persian } from './type.js';
import { staticLockup } from './brand.js';

const svg = (uid, inner, vb) =>
  `<svg class="stage-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${defs(uid)}${inner}</svg>`;

const MARKS = [
  ['روبان', ribbonMark],
  ['تا', foldMark],
  ['برش', chiselMark],
  ['قطعه', moduleMark],
  ['سیم', wireMark],
  ['لایه', stackMark],
  ['مهر', discMark],
  ['نقطه', dotsMark],
];

function spec(cls, label, sub, html, uid) {
  return `<figure class="spec ${cls}">
    <div class="stage size-m ${uid}">${html}</div>
    <figcaption><b>${label}</b><span>${sub}</span></figcaption>
  </figure>`;
}

export function renderSpecimen() {
  const root = document.getElementById('specimenRow');
  if (!root) return;

  const lock = spec('wide', 'قفل اصلی', 'نشان + واژه‌نشان + «درس»', staticLockup(), 'sp-lock');

  const word = svg('spw', latin('spw', { x: 0, baseline: 100, size: 1, tracking: 5, letters: 'xdars', id: 'w' }).html, '0 0 284 108');
  const wordCard = spec('wide', 'واژه‌نشان لاتین', 'مسیرهای اختصاصی، ضخامت ۱۴', word, 'sp-word');

  const fa = svg('spf', persian('spf', { x: 260, y: 150, size: 150, align: 'center', id: 'f' }).html, '0 0 520 230');
  const faCard = spec('', 'واژهٔ فارسی', 'استداد ۸۰۰ · «درس»', fa, 'sp-fa');

  const markCards = MARKS.map(([name, fn], i) =>
    spec('', `مارک ${name}`, `ساختار ${i + 1}`, svg('spm' + i, fn('spm' + i), '0 0 200 200'), 'sp-m' + i)
  ).join('');

  root.innerHTML = lock + wordCard + faCard + markCards;
}
