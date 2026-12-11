/* Xdars typography system.

   The Latin wordmark is a custom geometric monoline: 14-unit stroke, 100-unit
   ascender, 60-unit x-height, 45°-cut ascender caps. The letters are painted
   through one mask, so the violet→pink ramp runs continuously across the whole
   word instead of restarting inside every glyph. Each letter is a group
   (`.gl` > `.gl-in`) whose paths carry pathLength="100", so concepts can draw
   them, dash them or move them without touching glyph geometry.

   «درس» is set in Estedad (SIL OFL, self-hosted). The three letters of درس do
   not join, so they can be split into separate nodes without breaking shaping. */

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

const stops = (flip) =>
  (flip ? [...RAMP].reverse() : RAMP).map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('');

/** Custom Latin wordmark, painted through a mask. Returns { html, width }. */
export function latin(uid, {
  x = 214, baseline = 132, size = 0.95, tracking = 5, letters = 'dars',
  stroke = 14, fill = null, cls = '', id = 'wt', light = false,
} = {}) {
  const chars = [...letters];
  let cx = 0;
  const groups = [];
  const wires = [];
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
    wires.push(
      `<g class="wl g-${ch}" style="--i:${i}" transform="translate(${at} 0)">${[
        ...g.paths,
        ...(g.bowl ? [g.bowl] : []),
      ].map((d) => `<path d="${d}" pathLength="100"/>`).join('')}</g>`
    );
  });
  const gw = cx - tracking;
  const W = gw * size;
  const top = baseline - 100 * size;
  const H = 107 * size;
  const place = `transform="translate(${x} ${top}) scale(${size})"`;

  return {
    width: W,
    html: `<defs>
      <linearGradient id="${uid}-${id}g" gradientUnits="userSpaceOnUse" x1="${x}" y1="${baseline}" x2="${x + W}" y2="${top}">
        ${stops(false)}
      </linearGradient>
      <mask id="${uid}-${id}m" maskUnits="userSpaceOnUse" x="${x - 30}" y="${top - 30}" width="${W + 60}" height="${H + 60}">
        <g class="latin ${cls}" ${place}
          fill="none" stroke="#fff" stroke-width="${stroke}" stroke-linecap="butt" stroke-linejoin="miter">
          ${groups.join('')}
        </g>
      </mask>
    </defs>
    <rect class="wordfill" x="${x - 6}" y="${top - 6}" width="${W + 12}" height="${H + 12}"
      fill="${fill || `url(#${uid}-${id}g)`}" mask="url(#${uid}-${id}m)"/>
    ${light ? `<g class="wlight" ${place} fill="none" stroke="#FFFFFF" stroke-width="${stroke * 0.36}" stroke-linecap="round">${wires.join('')}</g>` : ''}`,
  };
}

/** «درس» set in Estedad. `align` is expressed in reading terms (RTL aware). */
export function persian(uid, {
  x = 300, y = 170, size = 34, weight = 800, align = 'right', fill = null,
  cls = '', split = false, tracking = 0, rotate = 0, id = 'pf',
} = {}) {
  const anchor = align === 'right' ? 'start' : align === 'left' ? 'end' : 'middle';
  const html = `<g class="fa-wrap ${cls}" ${rotate ? `transform="rotate(${rotate} ${x} ${y})"` : ''}>
    <linearGradient id="${uid}-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#A21CAF"/><stop offset=".55" stop-color="#C026D3"/><stop offset="1" stop-color="#EC4899"/>
    </linearGradient>
    <text class="fa" x="${x}" y="${y}" font-family="Estedad, Vazirmatn, sans-serif"
      font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"
      letter-spacing="${tracking}" fill="${fill || `url(#${uid}-${id})`}"
      ${split ? 'data-split="1"' : ''} xml:lang="fa">درس</text>
  </g>`;
  return { html, size };
}

/** Hairline that can be drawn on. */
export function rule(uid, { x1, x2, y, cls = '', vertical = false, op = 0.3 } = {}) {
  const d = vertical ? `M${x1} ${y}V${x2}` : `M${x1} ${y}H${x2}`;
  return `<path class="rule ${cls}" d="${d}" stroke="currentColor" stroke-width="1" opacity="${op}" fill="none" pathLength="100"/>`;
}

/* ---------------------------------------------------------------- lockups */

/**
 * The wordmark block beside the mark.
 * variant: row | above | beside | counter | spine | tag | wide
 */
export function wordBlock(uid, {
  variant = 'row', x = 214, baseline = 132, size = 0.95, tracking = 5,
  faSize = 34, split = false, cls = '', letters = 'dars', faCls = '', wipe = false, id = 'wt', light = false,
} = {}) {
  const w = latin(uid, { x, baseline, size, tracking, cls, letters, id, light });
  const end = x + w.width;
  let fa = '';
  let deco = '';
  let box = null;

  switch (variant) {
    case 'spine':
      fa = persian(uid, { x: 436, y: 100, size: faSize, align: 'center', split, cls: faCls, rotate: -90 }).html;
      break;

    case 'tag': {
      const tw = faSize * 2.9;
      const tx = x + 6;
      const ty = baseline + 26;
      deco = `<rect class="tagbox" x="${tx}" y="${ty}" width="${tw}" height="${faSize * 1.6}" rx="${faSize * 0.8}"
        fill="none" stroke="currentColor" stroke-width="1" opacity=".32"/>`;
      fa = persian(uid, {
        x: tx + tw / 2, y: ty + faSize * 1.14, size: faSize * 0.8, align: 'center', split, cls: faCls,
      }).html;
      break;
    }

    case 'wide':
      fa = persian(uid, { x: end, y: baseline + 52, size: faSize, align: 'right', split, cls: faCls }).html;
      deco = rule(uid, { x1: x, x2: end, y: baseline + 10, cls: 'r-wide' });
      box = { x: end - faSize * 3.4, y: baseline + 52 - faSize * 1.3, w: faSize * 3.7, h: faSize * 2.1 };
      break;

    case 'none':
      break;

    default: // row
      fa = persian(uid, { x: end, y: baseline + 48, size: faSize, align: 'right', split, cls: faCls }).html;
      deco = rule(uid, { x1: x, x2: end, y: baseline + 10, cls: 'r-row' });
      box = { x: end - faSize * 3.4, y: baseline + 48 - faSize * 1.3, w: faSize * 3.7, h: faSize * 2.1 };
  }

  if (wipe && box) fa = faMask(uid, box) + `<g class="fa-clip" mask="url(#${uid}-fam)">${fa}</g>`;

  return { html: w.html + deco + fa, width: w.width, end };
}

/** Mask with a wipe rect for the Persian word (reveal from the right). */
export function faMask(uid, { x, y, w, h, cls = 'fa-wipe' }) {
  return `<mask id="${uid}-fam" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}">
    <rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"
      style="transform-origin:${x + w}px ${y}px"/>
  </mask>`;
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

/** Ring loader around the mark. Base state = full ring. */
export function progressRing(uid, { cx = 100, cy = 100, r = 92, cls = '' } = {}) {
  return `<g class="prog-ring ${cls}" transform="rotate(-90 ${cx} ${cy})">
    <circle class="ring-track" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".14"/>
    <circle class="ring-fill" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#${uid}-ah)" stroke-width="2.4"
      stroke-linecap="round" pathLength="100"/>
  </g>`;
}

/** Four-cell loader. Base state = all filled. */
export function progressCells(uid, { x = 196, y = 184, gap = 10, s = 6, cls = '' } = {}) {
  return `<g class="prog-cells ${cls}">
    ${Array.from({ length: 4 }, (_, i) =>
      `<rect class="cell" style="--i:${i}" x="${x + i * (s + gap)}" y="${y}" width="${s}" height="${s}" rx="1.4" fill="url(#${uid}-ah)"/>`
    ).join('')}
  </g>`;
}

/* ---------------------------------------------------------------- motion css */

/** Staggered draw-on for the custom letters. Base style = fully drawn (reduced motion). */
export function letterReveal(uid, {
  dur, letters = 'dars', from = 34, step = 4, span = 22, hold = 92,
  ease = 'cubic-bezier(.62,0,.24,1)', rise = 0, riseDur = 0,
} = {}) {
  const css = [`& .gl-in path{stroke-dasharray:100;stroke-dashoffset:0}`];
  [...letters].forEach((ch, i) => {
    const a = from + i * step;
    const b = Math.min(a + span, hold - 2);
    const d = riseDur || dur;
    const name = rise ? `${uid}-lup${i}` : `${uid}-lop${i}`;
    css.push(`
      & .g-${ch} .gl-in{animation:${name} ${d}s ${ease} infinite;animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 100%}
      & .g-${ch} .gl-in path{animation:${uid}-ldr${i} ${dur}s ${ease} infinite;animation-fill-mode:backwards}
      @keyframes ${uid}-lop${i}{0%,${a}%{opacity:0}${a + 0.8}%,${hold}%{opacity:1}100%{opacity:0}}
      @keyframes ${uid}-lup${i}{0%,${a}%{opacity:0;transform:translateY(${rise}px)}${a + 6}%,${hold}%{opacity:1;transform:none}100%{opacity:0;transform:translateY(${rise}px)}}
      @keyframes ${uid}-ldr${i}{0%,${a}%{stroke-dashoffset:100}${b}%,${hold}%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}`);
  });
  return css.join('');
}

/** Staggered reveal for the three split Persian letters (RTL order). */
export function faReveal(uid, { dur, from = 62, step = 5, span = 12, hold = 92, rise = 6 } = {}) {
  const css = [];
  [0, 1, 2].forEach((i) => {
    const a = from + i * step;
    const b = Math.min(a + span, hold - 2);
    css.push(`
      & .fg{animation:${uid}-fop${i} ${dur}s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards;
        transform-box:fill-box;transform-origin:50% 100%}
      @keyframes ${uid}-fop${i}{0%,${a}%{opacity:0;transform:translateY(${rise}px)}${b}%,${hold}%{opacity:1;transform:none}100%{opacity:0;transform:translateY(${rise}px)}}`);
  });
  return css.join('');
}

/* ---------------------------------------------------------------- runtime */

/** Split «درس» into per-letter nodes, keeping measured positions and the gradient ramp. */
export function splitPersian(svg) {
  svg.querySelectorAll('text.fa[data-split]').forEach((t) => {
    try {
      const n = t.getNumberOfChars();
      if (n !== 3) return;
      const frag = document.createDocumentFragment();
      const attrs = ['y', 'font-size', 'font-weight', 'font-family', 'fill', 'text-anchor'];
      const text = t.textContent;
      const boxes = [];
      for (let i = 0; i < n; i++) {
        const s = t.getStartPositionOfChar(i);
        const e = t.getEndPositionOfChar(i);
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        el.setAttribute('x', ((s.x + e.x) / 2).toFixed(2));
        attrs.forEach((a) => el.setAttribute(a, t.getAttribute(a)));
        el.setAttribute('class', 'fg');
        el.setAttribute('style', `--i:${i}`);
        el.setAttribute('xml:lang', 'fa');
        el.textContent = text[i];
        frag.appendChild(el);
        const b = el.getBBox?.();
        if (b) boxes.push(b);
      }
      t.replaceWith(frag);
      if (boxes.length === 3) {
        const minX = Math.min(...boxes.map((b) => b.x));
        const maxX = Math.max(...boxes.map((b) => b.x + b.width));
        const minY = Math.min(...boxes.map((b) => b.y));
        const maxY = Math.max(...boxes.map((b) => b.y + b.height));
        const grad = svg.querySelector('linearGradient[id$="-pf"]');
        if (grad) {
          grad.setAttribute('gradientUnits', 'userSpaceOnUse');
          grad.setAttribute('x1', minX);
          grad.setAttribute('y1', minY);
          grad.setAttribute('x2', maxX);
          grad.setAttribute('y2', maxY);
        }
      }
    } catch (err) {
      /* keep the whole word if metrics are unavailable */
    }
  });
}
