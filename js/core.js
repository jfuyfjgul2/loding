/* Shared geometry + SVG helpers for every Xdars motion concept.
   The mark is authored in a 200×200 box; the word sits at x≈190…400. */

export const BARS = [
  { x1: 34, y1: 34, x2: 166, y2: 166 },
  { x1: 166, y1: 34, x2: 34, y2: 166 },
];

export const BAR_W = 27;
export const BAR_LEN = 186.68;

/** Replace the scope token `&` with the instance class so each mount is isolated. */
export const scoped = (uid, css) => css.replace(/&/g, '.' + uid);

export function defs(uid) {
  return `<defs>
    <linearGradient id="${uid}-g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7C3AED"/>
      <stop offset=".45" stop-color="#A855F7"/>
      <stop offset="1" stop-color="#EC4899"/>
    </linearGradient>
    <linearGradient id="${uid}-g2" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EC4899"/>
      <stop offset=".55" stop-color="#A855F7"/>
      <stop offset="1" stop-color="#7C3AED"/>
    </linearGradient>
    <linearGradient id="${uid}-gu" gradientUnits="userSpaceOnUse" x1="26" y1="26" x2="174" y2="174">
      <stop offset="0" stop-color="#7C3AED"/>
      <stop offset=".45" stop-color="#A855F7"/>
      <stop offset="1" stop-color="#EC4899"/>
    </linearGradient>
    <linearGradient id="${uid}-gsoft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/>
      <stop offset=".55" stop-color="#E9D5FF" stop-opacity=".35"/>
      <stop offset="1" stop-color="#A855F7" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${uid}-halo">
      <stop offset="0" stop-color="#A855F7" stop-opacity=".5"/>
      <stop offset=".5" stop-color="#7C3AED" stop-opacity=".16"/>
      <stop offset="1" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <filter id="${uid}-blur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="${uid}-blur2" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
  </defs>`;
}

export function bars(uid, { cls = 'bar', width = BAR_W, stroke = null, extra = '' } = {}) {
  const s = stroke || `url(#${uid}-g)`;
  return BARS.map(
    (b, i) =>
      `<line class="${cls} b${i + 1}" x1="${b.x1}" y1="${b.y1}" x2="${b.x2}" y2="${b.y2}" ` +
      `stroke="${s}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`
  ).join('');
}

export function word(uid, { size = 98, x = 288, y = 113, cls = '', fill = null, weight = 800 } = {}) {
  return `<text class="w-word ${cls}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" ` +
    `font-weight="${weight}" fill="${fill || `url(#${uid}-g)`}">درس</text>`;
}

/** Wrap mark + word into one SVG stage. `mode: 'mark'` drops the word and crops to the mark. */
export function compose(uid, { mark = '', w = '', mode = 'lockup', css = '', cls = '', extraDefs = '' }) {
  const isMark = mode === 'mark';
  const vb = isMark ? '0 0 200 200' : '0 0 400 200';
  const html = `<svg class="stage-svg ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}${extraDefs}
    <g class="scene">${mark}${isMark ? '' : w}</g>
  </svg>`;
  return { html, css: scoped(uid, css) };
}

/* ---------- geometry helpers ---------- */

/** Split a bar into n overlapping quads so pieces read as one solid when joined. */
export function barQuads(b, n, halfW = BAR_W / 2, pad = 0.055) {
  const dx = b.x2 - b.x1;
  const dy = b.y2 - b.y1;
  const L = Math.hypot(dx, dy);
  const ux = dx / L;
  const uy = dy / L;
  const px = -uy * halfW;
  const py = ux * halfW;
  const out = [];
  for (let i = 0; i < n; i++) {
    const t0 = Math.max(0, i / n - pad);
    const t1 = Math.min(1, (i + 1) / n + pad);
    const ax = b.x1 + dx * t0;
    const ay = b.y1 + dy * t0;
    const bx = b.x1 + dx * t1;
    const by = b.y1 + dy * t1;
    out.push(
      `M${(ax + px).toFixed(1)} ${(ay + py).toFixed(1)}` +
      `L${(bx + px).toFixed(1)} ${(by + py).toFixed(1)}` +
      `L${(bx - px).toFixed(1)} ${(by - py).toFixed(1)}` +
      `L${(ax - px).toFixed(1)} ${(ay - py).toFixed(1)}Z`
    );
  }
  return out;
}

/** Filled ribbon/band around a polyline. Same command structure for any point count → SMIL-morphable. */
export function band(points, halfW) {
  const left = [];
  const right = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    let dx = next[0] - prev[0];
    let dy = next[1] - prev[1];
    const L = Math.hypot(dx, dy) || 1;
    dx /= L;
    dy /= L;
    const w = typeof halfW === 'function' ? halfW(i / (points.length - 1)) : halfW;
    left.push([p[0] - dy * w, p[1] + dx * w]);
    right.push([p[0] + dy * w, p[1] - dx * w]);
  }
  const f = (arr) => arr.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
  return `M${f(left)}L${f(right.reverse())}Z`;
}

export const linePoints = (a, b, n) =>
  Array.from({ length: n }, (_, i) => [
    a[0] + ((b[0] - a[0]) * i) / (n - 1),
    a[1] + ((b[1] - a[1]) * i) / (n - 1),
  ]);

export function wavePoints(n, phase, yBase, amp, x0 = 4, x1 = 196) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return [x0 + (x1 - x0) * t, yBase + Math.sin(t * Math.PI * 2 + phase) * amp];
  });
}

/* ---------- runtime helpers ---------- */

/** Split the Persian word into per-glyph <text> nodes so each letter can animate on its own.
    «درس» = د | ر | س — none of them join forward, so splitting keeps the exact letterforms. */
export function explodeWord(svg) {
  svg.querySelectorAll('text.w-word').forEach((t) => {
    try {
      const n = t.getNumberOfChars();
      if (!n || n > 8) return;
      const frag = document.createDocumentFragment();
      const y = t.getAttribute('y');
      const size = t.getAttribute('font-size');
      const weight = t.getAttribute('font-weight');
      const fill = t.getAttribute('fill');
      const text = t.textContent;
      for (let i = 0; i < n; i++) {
        const s = t.getStartPositionOfChar(i);
        const e = t.getEndPositionOfChar(i);
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        el.setAttribute('x', ((s.x + e.x) / 2).toFixed(2));
        el.setAttribute('y', y);
        el.setAttribute('text-anchor', 'middle');
        el.setAttribute('font-size', size);
        el.setAttribute('font-weight', weight);
        el.setAttribute('fill', fill);
        el.setAttribute('class', 'glyph');
        el.setAttribute('style', `--i:${i}`);
        el.textContent = text[i];
        frag.appendChild(el);
      }
      t.replaceWith(frag);
    } catch (err) {
      /* keep the whole word if metrics are unavailable */
    }
  });
}

/** Freeze SMIL-driven concepts at their final attribute state. */
export function stripSMIL(svg) {
  svg.querySelectorAll('animate, animateTransform, animateMotion').forEach((n) => n.remove());
}

export function staticLockup() {
  const uid = 'brand';
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}
    <circle cx="100" cy="100" r="92" fill="url(#${uid}-halo)" opacity=".55"/>
    ${bars(uid)}
    ${word(uid)}
  </svg>`;
}
