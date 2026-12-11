/* Xdars typography system.

   The Latin wordmark is a custom geometric monoline: 14-unit stroke, 100-unit
   ascender, 60-unit x-height, 45°-cut ascender caps. The letters are painted
   through one mask, so the violet→pink ramp runs continuously across the whole
   word instead of restarting inside every glyph. Each letter is a group
   (`.gl` > `.gl-in`) whose paths carry pathLength="100", so concepts can draw
   them, dash them or move them without touching glyph geometry. */

const GLYPH = {
  d: {
    w: 58,
    paths: ['M51 14V100'],
    caps: ['M44 14L58 0L58 14Z'],
    bowl: 'M51 71a22 22 0 1 0-44 0a22 22 0 1 0 44 0',
  },
  a: {
    w: 54,
    paths: ['M47 54V100'],
    caps: ['M40 54L54 40L54 54Z'],
    bowl: 'M47 72a20 20 0 1 0-40 0a20 20 0 1 0 40 0',
  },
  r: { w: 46, paths: ['M7 40V100', 'M7 40H22a17 17 0 0 1 17 17'], caps: [], bowl: null },
  s: { w: 46, paths: ['M36.9 44a16 16 0 1 0-13.9 24a16 16 0 1 1-13.9 24'], caps: [], bowl: null },
  x: { w: 60, paths: ['M7 40L53 100', 'M7 100L53 40'], caps: [], bowl: null },
};

const RAMP = [
  ['0', '#6D28D9'],
  ['0.26', '#8B5CF6'],
  ['0.54', '#C026D3'],
  ['0.8', '#EC4899'],
  ['1', '#F472B6'],
];

export const stops = (flip) =>
  (flip ? [...RAMP].reverse() : RAMP).map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('');

/** Rendered width of a monoline wordmark, in stage units. */
export function latinWidth(letters = 'dars', tracking = 5, size = 0.95) {
  const chars = [...letters].filter((ch) => GLYPH[ch]);
  const gw = chars.reduce((sum, ch) => sum + GLYPH[ch].w, 0) + tracking * (chars.length - 1);
  return gw * size;
}

/** Custom Latin wordmark, painted through a mask. Returns { html, width, height }. */
export function latin(uid, {
  x = 214, baseline = 132, size = 0.95, tracking = 5, letters = 'dars',
  stroke = 14, fill = null, cls = '', id = 'wt', skew = 0,
} = {}) {
  const chars = [...letters];
  let cx = 0;
  const groups = [];
  chars.forEach((ch, i) => {
    const g = GLYPH[ch];
    if (!g) return;
    const at = cx;
    cx += g.w + tracking;
    const inner = [
      ...g.paths.map((d) => `<path d="${d}" pathLength="100"/>`),
      ...g.caps.map((d) => `<path class="cap" d="${d}" fill="#fff" stroke="none"/>`),
      ...(g.bowl ? [`<path d="${g.bowl}" pathLength="100"/>`] : []),
    ].join('');
    groups.push(`<g class="gl g-${ch}" style="--i:${i}" transform="translate(${at} 0)"><g class="gl-in">${inner}</g></g>`);
  });
  const gw = cx - tracking;
  const W = gw * size;
  const top = baseline - 100 * size;
  const H = 107 * size;
  const place = `transform="translate(${x} ${top}) scale(${size})"`;
  /* Skew around the baseline so the slant pivots where the letters stand. */
  const open = skew ? `<g transform="translate(0 100) skewX(${skew}) translate(0 -100)">` : '';
  const close = skew ? '</g>' : '';

  return {
    width: W,
    height: H,
    html: `<defs>
      <linearGradient id="${uid}-${id}g" gradientUnits="userSpaceOnUse" x1="${x}" y1="${baseline}" x2="${x + W}" y2="${top}">
        ${stops(false)}
      </linearGradient>
      <mask id="${uid}-${id}m" maskUnits="userSpaceOnUse" x="${x - 40}" y="${top - 40}" width="${W + 80}" height="${H + 80}">
        <g class="latin ${cls}" ${place}
          fill="none" stroke="#fff" stroke-width="${stroke}" stroke-linecap="butt" stroke-linejoin="miter">
          ${open}${groups.join('')}${close}
        </g>
      </mask>
    </defs>
    <rect class="wordfill" x="${x - 6}" y="${top - 6}" width="${W + 12}" height="${H + 12}"
      fill="${fill || `url(#${uid}-${id}g)`}" mask="url(#${uid}-${id}m)"/>`,
  };
}

/** Estedad 800 wordmark used in the lockup: real letterforms, one gradient across the word. */
export function wordText(uid, {
  x = 214, baseline = 134, size = 104, tracking = -2, letters = 'dars',
  cls = '', id = 'wt',
} = {}) {
  const w = 250;
  const h = 130;
  return `<defs>
      <linearGradient id="${uid}-${id}t" x1="0" y1="1" x2="1" y2="0">
        ${stops(false)}
      </linearGradient>
      <mask id="${uid}-${id}w" maskUnits="userSpaceOnUse" x="${x - 10}" y="${baseline - h}" width="${w + 20}" height="${h + 20}">
        <rect class="wipe" x="${x - 10}" y="${baseline - h}" width="${w + 20}" height="${h + 20}" fill="#fff"/>
      </mask>
    </defs>
    <g class="wordtext ${cls}" mask="url(#${uid}-${id}w)">
      <text class="wt-text" x="${x}" y="${baseline}" text-anchor="start" direction="ltr"
        font-family="Estedad, Vazirmatn, sans-serif" font-size="${size}" font-weight="800"
        letter-spacing="${tracking}" fill="url(#${uid}-${id}t)">${letters}</text>
    </g>`;
}

/* ---------------------------------------------------------------- loaders */

/** Hairline progress bar that fills from the right (RTL). Base state = full. */
export function progressBar(uid, { x = 190, y = 186, w = 80, h = 2, cls = '' } = {}) {
  return `<g class="prog ${cls}">
    <rect class="prog-track" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="currentColor" opacity=".16"/>
    <rect class="prog-fill" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#${uid}-ah)"/>
    <circle class="prog-dot" cx="${x + w}" cy="${y + h / 2}" r="2.6" fill="url(#${uid}-ah)"/>
  </g>`;
}

