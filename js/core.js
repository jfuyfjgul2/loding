/* Shared geometry + SVG helpers for every Xdars motion concept.
   The mark is authored in a 200×200 box; the wordmark sits at x≈208…392.
   Visual language follows the Xdars logo: two glossy 3D ribbons crossing,
   violet → magenta → pink, with a light-catching top edge and a cast shadow. */

export const BARS = [
  { x1: 34, y1: 34, x2: 166, y2: 166 },
  { x1: 166, y1: 34, x2: 34, y2: 166 },
];

export const BAR_W = 27;
export const BAR_LEN = 186.68;

/** The wordmark. Latin, tracked wide, exactly like the logo lockup. */
export const WORD = 'Xdars';

/** Replace the scope token `&` with the instance class so each mount is isolated. */
export const scoped = (uid, css) => css.replace(/&/g, '.' + uid);

export function defs(uid) {
  return `<defs>
    <linearGradient id="${uid}-g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6D28D9"/>
      <stop offset=".34" stop-color="#9333EA"/>
      <stop offset=".62" stop-color="#C026D3"/>
      <stop offset="1" stop-color="#F472B6"/>
    </linearGradient>
    <linearGradient id="${uid}-g2" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F472B6"/>
      <stop offset=".38" stop-color="#C026D3"/>
      <stop offset=".68" stop-color="#9333EA"/>
      <stop offset="1" stop-color="#5B21B6"/>
    </linearGradient>
    <linearGradient id="${uid}-gu" gradientUnits="userSpaceOnUse" x1="28" y1="22" x2="174" y2="180">
      <stop offset="0" stop-color="#7C3AED"/>
      <stop offset=".3" stop-color="#A855F7"/>
      <stop offset=".58" stop-color="#D946EF"/>
      <stop offset=".82" stop-color="#EC4899"/>
      <stop offset="1" stop-color="#FB7185"/>
    </linearGradient>
    <linearGradient id="${uid}-gu2" gradientUnits="userSpaceOnUse" x1="172" y1="22" x2="26" y2="180">
      <stop offset="0" stop-color="#F472B6"/>
      <stop offset=".26" stop-color="#E0399B"/>
      <stop offset=".56" stop-color="#C026D3"/>
      <stop offset=".82" stop-color="#9333EA"/>
      <stop offset="1" stop-color="#6D28D9"/>
    </linearGradient>
    <linearGradient id="${uid}-gsoft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/>
      <stop offset=".55" stop-color="#E9D5FF" stop-opacity=".35"/>
      <stop offset="1" stop-color="#A855F7" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${uid}-halo">
      <stop offset="0" stop-color="#C084FC" stop-opacity=".5"/>
      <stop offset=".48" stop-color="#7C3AED" stop-opacity=".17"/>
      <stop offset="1" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-spark">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset=".55" stop-color="#F0ABFC"/>
      <stop offset="1" stop-color="#C026D3"/>
    </radialGradient>
    <filter id="${uid}-blur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="${uid}-blur2" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
  </defs>`;
}

/* ---------- the X mark ----------
   Each arm is built from four stacked strokes so it reads as a real ribbon:
   a cast shadow underneath, the gradient body, a soft gloss band and a thin
   specular line along the lit top edge. Every layer carries the `.bar b{n}`
   classes, so all of a concept's stroke animations move them in lockstep. */

export function bars(uid, { cls = 'bar', width = BAR_W, stroke = null, extra = '', gloss = true } = {}) {
  const arm = (b, i) => {
    const n = i + 1;
    const s = stroke || `url(#${uid}-gu${i ? '2' : ''})`;
    const main = `<line class="${cls} b${n}" x1="${b.x1}" y1="${b.y1}" x2="${b.x2}" y2="${b.y2}" ` +
      `stroke="${s}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
    if (!gloss) return main;

    return `<line class="${cls} b${n} cast" x1="${b.x1}" y1="${b.y1 + 8}" x2="${b.x2}" y2="${b.y2 + 8}" ` +
        `style="stroke:var(--xd-cast,#190A2C)" stroke-width="${(width * 1.02).toFixed(1)}" stroke-linecap="round"/>` +
      main +
      `<line class="${cls} b${n} gloss" x1="${b.x1}" y1="${b.y1 - 6}" x2="${b.x2}" y2="${b.y2 - 6}" ` +
        `style="stroke:var(--xd-gloss,rgba(255,255,255,.42))" stroke-width="${(width * 0.34).toFixed(1)}" stroke-linecap="round"/>` +
      `<line class="${cls} b${n} spec" x1="${b.x1 + 5}" y1="${b.y1 - 8.5}" x2="${b.x2 - 5}" y2="${b.y2 - 8.5}" ` +
        `stroke="#FFFFFF" stroke-width="${(width * 0.11).toFixed(1)}" stroke-linecap="round" opacity=".85"/>`;
  };

  return BARS.map(arm).join('');
}

export function word(uid, { size = 58, x = 300, y = 118, cls = '', fill = null, weight = 800, track = 184 } = {}) {
  return `<text class="w-word ${cls}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" ` +
    `font-weight="${weight}" fill="${fill || `url(#${uid}-g)`}" ` +
    `textLength="${track}" lengthAdjust="spacing">${WORD}</text>`;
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

/** Split the wordmark into per-glyph <text> nodes so each letter can animate on its own.
    Positions are measured, so the exact letterforms and the wide tracking survive. */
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

/** The static brand lockup used in the header — same mark, plus the logo's sparkle. */
export function staticLockup() {
  const uid = 'brand';
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}
    <circle cx="100" cy="100" r="94" fill="url(#${uid}-halo)" opacity=".6"/>
    ${bars(uid)}
    <path d="M170 18C171.4 28.6 175.4 32.6 186 34 175.4 35.4 171.4 39.4 170 50 168.6 39.4 164.6 35.4 154 34 164.6 32.6 168.6 28.6 170 18Z"
      fill="url(#${uid}-spark)"/>
    ${word(uid)}
  </svg>`;
}
