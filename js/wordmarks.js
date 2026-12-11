/* Six typographic treatments of the word "dars".
   Variant ۰۱ is the custom monoline that sits in the brand lockup; the rest are
   studies on the same word, all self-hosted, all in one 340 × 140 stage. */

import { latin, latinWidth, stops } from './type.js';

const BOX = { w: 340, h: 140, baseline: 118 };

/** Custom monoline at a given weight, spacing and slant, centred in the box. */
function mono(uid, { stroke, tracking, size = 0.95, skew = 0, id }) {
  const w = latinWidth('dars', tracking, size);
  /* The slant pivots on the baseline, so the drawn word drifts right; pull it back. */
  const shift = skew ? Math.tan((skew * Math.PI) / 180) * 50 * size : 0;
  const x = (BOX.w - w) / 2 + shift;
  return latin(uid, { x, baseline: BOX.baseline, size, tracking, stroke, skew, id }).html;
}

/** Real font, set as SVG text so it keeps its own letterforms. */
function text(uid, { family, weight, size, tracking, letters, id }) {
  return `<defs>
      <linearGradient id="${uid}-${id}g" x1="0" y1="0" x2="1" y2="1">${stops(false)}</linearGradient>
    </defs>
    <text class="ty-text" x="${BOX.w / 2}" y="${BOX.baseline}" text-anchor="middle"
      font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="${tracking}"
      fill="url(#${uid}-${id}g)">${letters}</text>`;
}

export const WORDMARKS = [
  {
    id: 'mono14',
    label: 'مونولاین ۱۴',
    sub: 'ضخامت پایه · فاصلهٔ ۵',
    build: (uid) => mono(uid, { stroke: 14, tracking: 5, id: 'a' }),
  },
  {
    id: 'mono9',
    label: 'مونولاین نازک',
    sub: 'ضخامت ۹ · فاصلهٔ ۱۲',
    build: (uid) => mono(uid, { stroke: 9, tracking: 12, id: 'b' }),
  },
  {
    id: 'mono20',
    label: 'مونولاین ضخیم',
    sub: 'ضخامت ۲۰ · فاصلهٔ ۱',
    build: (uid) => mono(uid, { stroke: 20, tracking: 1, id: 'c' }),
  },
  {
    id: 'oblique',
    label: 'مونولاین مورب',
    sub: 'همان قلم، شیب ۱۲ درجه',
    build: (uid) => mono(uid, { stroke: 14, tracking: 5, skew: -12, id: 'd' }),
  },
  {
    id: 'estedad',
    label: 'استداد ۸۰۰',
    sub: 'انتخاب‌شده برای قفل برند · حروف کوچک',
    pick: true,
    build: (uid) => text(uid, { family: 'Estedad, sans-serif', weight: 800, size: 98, tracking: -1, letters: 'dars', id: 'e' }),
  },
  {
    id: 'caps',
    label: 'DARS سرهم',
    sub: 'وزیرمتن ۸۰۰ · فاصلهٔ ۱۰',
    build: (uid) => text(uid, { family: 'Vazirmatn, sans-serif', weight: 800, size: 84, tracking: 10, letters: 'DARS', id: 'f' }),
  },
];
